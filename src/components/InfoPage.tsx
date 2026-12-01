import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { InternalLink } from '@/components/InternalLink';

interface InfoPageProps {
  title: string;
  lastUpdated?: string;
  onHome: () => void;
  children: ReactNode;
}

export function InfoPage({ title, lastUpdated, onHome, children }: InfoPageProps) {
  return (
    <div className="relative w-full px-4 pb-16 pt-6 sm:px-8">
      <div className="relative z-10 mx-auto max-w-3xl">
        <InternalLink
          href="/"
          onNavigate={onHome}
          className="mb-8 inline-flex items-center gap-2 text-sm text-primary-200/80 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to NEONTYPE
        </InternalLink>

        <header className="mb-10 border-b border-primary-500/20 pb-8">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-cyan-300">NEONTYPE</p>
          <h1 className="font-display text-4xl font-900 leading-[1.15] text-white sm:text-5xl">{title}</h1>
          {lastUpdated && <p className="mt-4 text-sm text-primary-200/60">Last Updated: {lastUpdated}</p>}
        </header>

        <div className="rounded-2xl border border-primary-500/20 bg-space-800/50 p-6 backdrop-blur-sm sm:p-10">
          {children}
        </div>
      </div>
    </div>
  );
}
