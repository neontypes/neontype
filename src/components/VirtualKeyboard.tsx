import { useCallback, useEffect, useState } from 'react';
import { haptics } from '@/game/haptics';

export interface VirtualKeyboardProps {
  onKey: (letter: string) => void;
  onBackspace?: () => void;
  onSpace?: () => void;
  /** When true, tapping the spacebar triggers onSpace (Simple Typing). */
  spaceEnabled?: boolean;
  /** Shows the backspace key right of M (Simple Typing only). */
  showBackspace?: boolean;
}

const ROW1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
const ROW2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
const ROW3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

const KEY_BASE =
  'flex flex-1 min-w-0 items-center justify-center rounded-lg border font-mono font-bold uppercase select-none transition-all duration-100 active:scale-95';

function keyStyle(isPressed: boolean) {
  return isPressed
    ? 'h-12 border-cyan-glow bg-cyan-glow/25 text-white shadow-glow-cyan scale-95 sm:h-[54px] sm:text-lg'
    : 'h-12 border-cyan-glow/25 bg-gradient-to-b from-space-700 to-space-800 text-cyan-100 shadow-key sm:h-[54px] sm:text-lg';
}

export function VirtualKeyboard({
  onKey,
  onBackspace,
  onSpace,
  spaceEnabled = false,
  showBackspace = false,
}: VirtualKeyboardProps) {
  const [pressed, setPressed] = useState<string | null>(null);

  useEffect(() => {
    if (!pressed) return;
    const t = setTimeout(() => setPressed(null), 130);
    return () => clearTimeout(t);
  }, [pressed]);

  const tap = useCallback(
    (id: string, action: () => void) => (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      haptics.fire('keyTap');
      setPressed(id);
      action();
    },
    [],
  );

  const keyBtn = (letter: string) => {
    const isPressed = pressed === letter;
    return (
      <button
        key={letter}
        type="button"
        aria-label={letter}
        onPointerDown={tap(letter, () => onKey(letter))}
        className={`${KEY_BASE} ${keyStyle(isPressed)}`}
        style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
      >
        {letter}
      </button>
    );
  };

  return (
    <div
      className="w-full select-none border-t border-primary-500/30 bg-space-900/97 px-1.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-lg sm:px-3"
      style={{ touchAction: 'manipulation' }}
    >
      <div className="mx-auto flex w-full max-w-md flex-col gap-2">
        {/* Row 1: QWERTYUIOP — full width */}
        <div className="flex gap-1.5">{ROW1.map((l) => keyBtn(l))}</div>

        {/* Row 2: ASDFGHJKL — inset so keys match row 1 width */}
        <div className="flex gap-1.5 px-[5%]">{ROW2.map((l) => keyBtn(l))}</div>

        {/* Row 3: ZXCVBNM — slightly wider keys via tighter inset + gaps; backspace (if shown) is a regular key right of M */}
        <div className={`flex ${showBackspace ? 'gap-1 px-[4.5%]' : 'gap-1 px-[10%]'}`}>
          {ROW3.map((l) => keyBtn(l))}
          {showBackspace && onBackspace ? (
            <button
              type="button"
              aria-label="Backspace"
              onPointerDown={tap('bksp', onBackspace)}
              className={`${KEY_BASE} ${
                pressed === 'bksp'
                  ? 'h-12 border-cyan-glow bg-cyan-glow/25 text-white shadow-glow-cyan scale-95 sm:h-[54px]'
                  : 'h-12 border-cyan-glow/25 bg-gradient-to-b from-space-700 to-space-800 text-cyan-100 shadow-key sm:h-[54px]'
              }`}
              style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
            >
              <span className="text-lg leading-none">⌫</span>
            </button>
          ) : null}
        </div>

        {/* Long centered spacebar — both modes; only functional when spaceEnabled */}
        <button
          type="button"
          aria-label="Space"
          onPointerDown={spaceEnabled && onSpace ? tap('space', onSpace) : undefined}
          className={`mx-auto flex h-11 w-[86%] items-center justify-center rounded-lg border select-none transition-all duration-100 ${
            pressed === 'space'
              ? 'border-cyan-glow bg-cyan-glow/25 shadow-glow-cyan'
              : 'border-cyan-glow/25 bg-gradient-to-b from-space-700 to-space-800 shadow-key'
          }`}
          style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
        >
          <span className="h-[3px] w-24 rounded-full bg-cyan-glow/40" />
        </button>
      </div>
    </div>
  );
}
