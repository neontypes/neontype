import { ArrowLeft, ArrowRight, Clock, Play } from 'lucide-react';
import { ArticleBody } from '@/components/ArticleBody';
import { LearnArticleCard } from '@/components/LearnArticleCard';
import { InternalLink } from '@/components/InternalLink';
import {
  getArticle,
  getCategoryLabel,
  readingMinutes,
  relatedArticles,
  slugifyHeading,
} from '@/learn/catalog';

const TOC_MIN_SECTIONS = 3;

interface LearnArticlePageProps {
  slug: string;
  onHome: () => void;
  onLearnCenter: () => void;
  onOpenArticle: (slug: string) => void;
  onPlayGame: (screen: 'simple' | 'shooter') => void;
}

export function LearnArticlePage({ slug, onHome, onLearnCenter, onOpenArticle, onPlayGame }: LearnArticlePageProps) {
  const article = getArticle(slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="mb-4 font-display text-3xl text-white">Guide not found</h1>
        <p className="mb-8 text-primary-200/75">This guide may have moved. Browse the Learning Center for other guides.</p>
        <button
          type="button"
          onClick={onLearnCenter}
          className="rounded-lg bg-cyan-300 px-5 py-3 text-sm font-semibold text-space-900 transition hover:bg-white"
        >
          Back to Learning Center
        </button>
      </div>
    );
  }

  const sections = article.body.filter((b) => b.type === 'h2');
  const showToc = sections.length >= TOC_MIN_SECTIONS;
  const related = relatedArticles(article);
  const ctaLabel = article.cta.screen === 'simple' ? 'Start a Simple Typing Test' : 'Play Space Shooter';

  return (
    <div className="relative min-h-screen w-full px-4 pb-20 pt-6 sm:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-primary-200/70">
            <li>
              <InternalLink href="/" onNavigate={onHome} className="transition hover:text-white">Home</InternalLink>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <InternalLink href="/learn" onNavigate={onLearnCenter} className="transition hover:text-white">
                Learn
              </InternalLink>
            </li>
            <li aria-hidden="true">›</li>
            <li className="max-w-[60vw] truncate text-cyan-300" aria-current="page">{article.title}</li>
          </ol>
        </nav>

        <div className={`grid gap-12 ${showToc ? 'lg:grid-cols-[minmax(0,1fr)_240px]' : ''}`}>
          <article className="min-w-0">
            <header className="mb-10 border-b border-primary-500/20 pb-8">
              <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest">
                <span className="text-cyan-300">{getCategoryLabel(article.category)}</span>
                <span className="flex items-center gap-1 normal-case tracking-normal text-primary-200/70">
                  <Clock size={14} /> {readingMinutes(article)} min read
                </span>
              </div>
              <h1 className="mb-5 font-display text-3xl font-900 leading-[1.15] text-white sm:text-5xl">{article.title}</h1>
              <p className="text-base leading-[1.6] text-primary-200/85 sm:text-lg">{article.description}</p>
            </header>

            {showToc && (
              <nav aria-label="On this page" className="mb-10 rounded-xl border border-primary-500/20 bg-space-800/60 p-5 lg:hidden">
                <p className="mb-3 text-xs uppercase tracking-widest text-cyan-300">On this page</p>
                <ul className="space-y-2 text-sm">
                  {sections.map((s) => (
                    <li key={s.text}>
                      <a href={`#${slugifyHeading(s.text)}`} className="text-primary-100/80 transition hover:text-white">
                        {s.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <ArticleBody blocks={article.body} onOpenArticle={onOpenArticle} onPlayGame={onPlayGame} />

            <section className="mt-14 overflow-hidden rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-space-800 to-space-900 p-8 shadow-glow-cyan">
              <h2 className="mb-3 font-display text-2xl text-white">{article.cta.heading}</h2>
              <p className="mb-6 text-primary-200/80">{article.cta.text}</p>
              <button
                type="button"
                onClick={() => onPlayGame(article.cta.screen)}
                className="flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-semibold text-space-900 transition hover:bg-white"
              >
                <Play size={16} /> {ctaLabel}
              </button>
            </section>

            <div className="mt-10">
              <InternalLink
                href="/learn"
                onNavigate={onLearnCenter}
                className="flex items-center gap-2 text-sm text-primary-200/80 transition hover:text-white"
              >
                <ArrowLeft size={16} /> Back to Learning Center
              </InternalLink>
            </div>

            {related.length > 0 && (
              <section className="mt-16">
                <h2 className="mb-6 flex items-center gap-2 font-display text-2xl text-white">
                  Related Guides <ArrowRight size={20} className="text-cyan-300" />
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((a) => (
                    <LearnArticleCard key={a.slug} article={a} onOpen={onOpenArticle} />
                  ))}
                </div>
              </section>
            )}
          </article>

          {showToc && (
            <aside className="hidden lg:block">
              <nav aria-label="On this page" className="sticky top-24 rounded-xl border border-primary-500/20 bg-space-800/60 p-5">
                <p className="mb-3 text-xs uppercase tracking-widest text-cyan-300">On this page</p>
                <ul className="space-y-2 text-sm">
                  {sections.map((s) => (
                    <li key={s.text}>
                      <a href={`#${slugifyHeading(s.text)}`} className="text-primary-100/80 transition hover:text-white">
                        {s.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
