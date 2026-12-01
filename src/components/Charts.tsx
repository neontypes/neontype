import { useMemo } from 'react';

interface LineChartProps {
  data: { t: number; value: number }[];
  color: string;
  label: string;
  unit?: string;
  height?: number;
  maxValue?: number;
}

export function LineChart({ data, color, label, unit = '', height = 160, maxValue }: LineChartProps) {
  const { path, areaPath, maxV, minV, lastV, points } = useMemo(() => {
    if (data.length === 0) {
      return { path: '', areaPath: '', maxV: 0, minV: 0, lastV: 0, points: [] as { x: number; y: number; v: number }[] };
    }
    const w = 100;
    const h = 100;
    const values = data.map((d) => d.value);
    const maxRaw = maxValue ?? Math.max(...values, 1);
    const minRaw = Math.min(...values, 0);
    const range = maxRaw - minRaw || 1;
    const tMin = data[0].t;
    const tMax = data[data.length - 1].t || 1;
    const tRange = tMax - tMin || 1;

    const pts = data.map((d) => {
      const x = ((d.t - tMin) / tRange) * w;
      const y = h - ((d.value - minRaw) / range) * (h - 8) - 4;
      return { x, y, v: d.value };
    });

    const pathStr = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
    const areaStr = `${pathStr} L ${w} ${h} L 0 ${h} Z`;

    return { path: pathStr, areaPath: areaStr, maxV: maxRaw, minV: minRaw, lastV: values[values.length - 1], points: pts };
  }, [data, maxValue]);

  return (
    <div className="rounded-xl border border-primary-500/20 bg-space-800/60 p-4 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-display text-xs uppercase tracking-widest text-primary-200/70">{label}</span>
        <span className="font-mono text-sm text-white">
          {lastV}
          {unit}
        </span>
      </div>
      <div className="relative" style={{ height }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`area-${label.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.35" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 25, 50, 75].map((y) => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(124,47,224,0.1)" strokeWidth="0.3" />
          ))}
          {areaPath && <path d={areaPath} fill={`url(#area-${label.replace(/\s/g, '')})`} />}
          {path && <path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ filter: `drop-shadow(0 0 3px ${color})` }} />}
          {points.length > 0 && (
            <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="1.5" fill="#fff" vectorEffect="non-scaling-stroke" />
          )}
        </svg>
      </div>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-primary-200/40">
        <span>{Math.round(minV)}{unit}</span>
        <span>{Math.round(maxV)}{unit}</span>
      </div>
    </div>
  );
}

interface PieChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
}

export function PieChart({ data, size = 180 }: PieChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const radius = 40;
  const cx = 50;
  const cy = 50;
  let angle = -Math.PI / 2;

  const slices = data.map((d) => {
    const fraction = total > 0 ? d.value / total : 0;
    const sweep = fraction * Math.PI * 2;
    const start = angle;
    const end = angle + sweep;
    angle = end;
    const large = sweep > Math.PI ? 1 : 0;
    const x1 = cx + radius * Math.cos(start);
    const y1 = cy + radius * Math.sin(start);
    const x2 = cx + radius * Math.cos(end);
    const y2 = cy + radius * Math.sin(end);
    return { ...d, fraction, path: `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z` };
  });

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
      <svg viewBox="0 0 100 100" style={{ width: size, height: size }}>
        {total === 0 ? (
          <circle cx={50} cy={50} r={40} fill="rgba(124,47,224,0.15)" stroke="rgba(124,47,224,0.3)" strokeWidth="1" />
        ) : (
          slices.map((s, i) => (
            <path key={i} d={s.path} fill={s.color} stroke="#0a0420" strokeWidth="0.5" style={{ filter: `drop-shadow(0 0 2px ${s.color})` }} />
          ))
        )}
        <circle cx={50} cy={50} r={22} fill="#0a0420" />
        <text x={50} y={48} textAnchor="middle" fill="#e9defb" fontSize="10" fontFamily="Orbitron, sans-serif" fontWeight="700">
          {Math.round(total)}s
        </text>
        <text x={50} y={58} textAnchor="middle" fill="#a978f0" fontSize="5" fontFamily="Rajdhani, sans-serif">
          TOTAL
        </text>
      </svg>
      <div className="flex flex-col gap-1.5">
        {slices.map((s, i) => (
          <div key={i} className="flex items-center gap-2 font-mono text-xs">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
            <span className="text-primary-200/80">{s.label}</span>
            <span className="ml-auto text-white">{s.value}s</span>
            <span className="text-primary-200/40">({Math.round(s.fraction * 100)}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
