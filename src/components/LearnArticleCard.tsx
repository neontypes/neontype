import { Clock, ArrowRight } from 'lucide-react';
import type { LearnArticle } from '@/learn/types';
import { getCategoryLabel, readingMinutes } from '@/learn/catalog';
import { InternalLink } from '@/components/InternalLink';

interface LearnArticleCardProps {
  article: LearnArticle;
  onOpen: (slug: string) => void;
}

export function LearnArticleCard({ article, onOpen }: LearnArticleCardProps) {
  return (
    <article className="group relative flex flex-col rounded-xl border border-primary-500/20 bg-space-800/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:shadow-glow-cyan focus-within:border-cyan-300/50">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs uppercase tracking-widest text-cyan-300">
        <span>{getCategoryLabel(article.category)}</span>
        <span className="flex items-center gap-1 text-primary-200/70 normal-case tracking-normal">
          <Clock size={14} />
          {readingMinutes(article)} min read
        </span>
      </div>
      <h3 className="mb-2 font-display text-lg leading-[1.2] text-white">
        <InternalLink
          href={`/learn/${article.slug}`}
          onNavigate={() => onOpen(article.slug)}
          className="text-left after:absolute after:inset-0 after:content-[''] focus:outline-none"
        >
          {article.title}
        </InternalLink>
      </h3>
      <p className="mb-5 flex-1 text-sm leading-[1.5] text-primary-200/75">{article.description}</p>
      <span className="flex items-center gap-2 text-sm font-medium text-cyan-300 transition group-hover:gap-3">
        Read Guide <ArrowRight size={16} />
      </span>
    </article>
  );
}
