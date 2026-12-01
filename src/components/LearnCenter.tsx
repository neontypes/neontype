import { useMemo, useState } from 'react';
import { ArrowLeft, Search, Keyboard, Zap, Target, Play } from 'lucide-react';
import { LEARN_CATEGORIES } from '@/learn/categories';
import { LEARN_ARTICLES, getFeaturedArticles, searchArticles } from '@/learn/catalog';
import type { LearnCategoryId } from '@/learn/types';
import { LearnArticleCard } from '@/components/LearnArticleCard';
import { InternalLink } from '@/components/InternalLink';

type CategoryFilter = LearnCategoryId | 'all';

interface LearnCenterProps {
  onBack: () => void;
  onOpenArticle: (slug: string) => void;
  onPlayGame: (screen: 'simple' | 'shooter') => void;
}

const pillBase =
  'rounded-full border px-4 py-2 text-sm transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60';

export function LearnCenter({ onBack, onOpenArticle, onPlayGame }: LearnCenterProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const isFiltering = query.trim() !== '' || category !== 'all';
  const results = useMemo(() => searchArticles(query, category), [query, category]);
  const featured = getFeaturedArticles();

  const scrollToGuides = () => {
    document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen w-full px-4 pb-20 pt-6 sm:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <InternalLink
            href="/"
            onNavigate={onBack}
            className="flex items-center gap-2 rounded-lg border border-primary-500/20 bg-space-800/50 px-4 py-2 text-sm text-primary-200/80 transition hover:text-white"
          >
            <ArrowLeft size={16} /> Back to Menu
          </InternalLink>
          <span className="hidden text-xs uppercase tracking-[0.3em] text-cyan-300 sm:block">Learning Center</span>
        </div>

        <section className="grid items-center gap-10 pb-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/5 px-3 py-1 text-xs uppercase tracking-widest text-cyan-300">
              <Keyboard size={14} /> Learn to Type
            </p>
            <h1 className="mb-5 font-display text-4xl font-900 leading-[1.15] text-white sm:text-5xl">
              Master the Keyboard. <span className="text-glow-cyan">Improve Your Speed.</span> Become a Better Typist.
            </h1>
            <p className="mb-8 max-w-xl text-base leading-[1.6] text-primary-200/80 sm:text-lg">
              Clear, practical guides on typing speed, touch typing, accuracy, and daily practice. Read a guide, then
              test what you learned in NEONTYPE.
            </p>

            <label htmlFor="learn-search" className="sr-only">
              Search typing guides
            </label>
            <div className="relative max-w-xl">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300/70" />
              <input
                id="learn-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search typing guides, techniques, keyboard tips..."
                className="w-full rounded-xl border border-primary-500/30 bg-space-800/70 py-4 pl-12 pr-4 text-white placeholder:text-primary-200/50 transition focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-300/20"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToGuides}
                className="rounded-lg bg-cyan-300 px-5 py-3 text-sm font-semibold text-space-900 transition hover:bg-white"
              >
                Explore Guides
              </button>
              <button
                type="button"
                onClick={() => onPlayGame('simple')}
                className="flex items-center gap-2 rounded-lg border border-primary-500/40 px-5 py-3 text-sm font-semibold text-primary-100 transition hover:border-cyan-300/60 hover:text-white"
              >
                <Play size={16} /> Start a Typing Test
              </button>
            </div>
          </div>

          <div aria-hidden="true" className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-primary-500/20 bg-space-800/60 p-5 shadow-glow-cyan">
              {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, r) => (
                <div key={row} className="mb-2 flex justify-center gap-2" style={{ paddingLeft: r * 16 }}>
                  {row.split('').map((key) => {
                    const highlight = key === 'F' || key === 'J';
                    return (
                      <span
                        key={key}
                        className={`flex h-9 w-9 items-center justify-center rounded-md border text-xs font-semibold sm:h-10 sm:w-10 ${
                          highlight
                            ? 'border-cyan-300/70 bg-cyan-300/20 text-white'
                            : 'border-primary-500/20 bg-space-900/80 text-primary-200/70'
                        }`}
                      >
                        {key}
                      </span>
                    );
                  })}
                </div>
              ))}
              <div className="mt-5 flex items-center justify-around border-t border-primary-500/20 pt-4 text-xs text-primary-200/70">
                <span className="flex items-center gap-2"><Zap size={14} className="text-cyan-300" /> Speed</span>
                <span className="flex items-center gap-2"><Target size={14} className="text-cyan-300" /> Accuracy</span>
              </div>
            </div>
          </div>
        </section>

        <section id="guides" className="scroll-mt-24 space-y-12">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {[{ id: 'all' as const, label: 'All Guides' }, ...LEARN_CATEGORIES].map((c) => {
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c.id)}
                  className={`${pillBase} ${
                    active
                      ? 'border-cyan-300 bg-cyan-300 text-space-900'
                      : 'border-primary-500/30 bg-space-800/50 text-primary-100 hover:border-cyan-300/50'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {isFiltering ? (
            <div>
              <p className="mb-6 text-sm text-primary-200/80" aria-live="polite">
                {results.length} {results.length === 1 ? 'guide' : 'guides'} found
              </p>
              {results.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((a) => (
                    <LearnArticleCard key={a.slug} article={a} onOpen={onOpenArticle} />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-primary-500/20 bg-space-800/50 p-8 text-center">
                  <p className="text-white">No guides match your search.</p>
                  <p className="mt-2 text-sm text-primary-200/70">Try a different word, such as "accuracy" or "home row".</p>
                </div>
              )}
            </div>
          ) : (
            <>
              <div>
                <h2 className="mb-6 font-display text-2xl text-white sm:text-3xl">Featured Guides</h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {featured.map((a) => (
                    <LearnArticleCard key={a.slug} article={a} onOpen={onOpenArticle} />
                  ))}
                </div>
              </div>

              {LEARN_CATEGORIES.map((cat) => {
                const items = LEARN_ARTICLES.filter((a) => a.category === cat.id);
                return (
                  <div key={cat.id}>
                    <div className="mb-6">
                      <h2 className="font-display text-2xl text-white sm:text-3xl">{cat.label}</h2>
                      <p className="mt-2 text-sm text-primary-200/75">{cat.description}</p>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((a) => (
                        <LearnArticleCard key={a.slug} article={a} onOpen={onOpenArticle} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
