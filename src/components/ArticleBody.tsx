import type { ReactNode } from 'react';
import type { ArticleBlock } from '@/learn/types';
import { getArticle, slugifyHeading } from '@/learn/catalog';
import { InternalLink } from '@/components/InternalLink';

const LINK_PATTERN = /\[([^\]]+)\]\((learn|game|mailto):([^)]+)\)/g;
const GAME_SCREENS = ['simple', 'shooter'] as const;

interface ArticleBodyProps {
  blocks: ArticleBlock[];
  onOpenArticle?: (slug: string) => void;
  onPlayGame?: (screen: (typeof GAME_SCREENS)[number]) => void;
}

const linkClass =
  'font-medium text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 transition hover:text-white hover:decoration-white';

export function ArticleBody({ blocks, onOpenArticle, onPlayGame }: ArticleBodyProps) {
  const renderInline = (text: string): ReactNode[] => {
    const nodes: ReactNode[] = [];
    let last = 0;
    for (const match of text.matchAll(LINK_PATTERN)) {
      const [full, label, kind, target] = match;
      const index = match.index ?? 0;
      if (index > last) nodes.push(text.slice(last, index));
      const key = `${index}-${target}`;
      if (kind === 'mailto') {
        nodes.push(
          <a key={key} href={`mailto:${target}`} className={linkClass}>
            {label}
          </a>,
        );
      } else if (kind === 'learn' && getArticle(target) && onOpenArticle) {
        nodes.push(
          <InternalLink key={key} href={`/learn/${target}`} onNavigate={() => onOpenArticle(target)} className={linkClass}>
            {label}
          </InternalLink>,
        );
      } else if (kind === 'game' && onPlayGame && (GAME_SCREENS as readonly string[]).includes(target)) {
        nodes.push(
          <button
            key={key}
            type="button"
            className={linkClass}
            onClick={() => onPlayGame(target as (typeof GAME_SCREENS)[number])}
          >
            {label}
          </button>,
        );
      } else {
        nodes.push(label);
      }
      last = index + full.length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
  };

  return (
    <div className="space-y-5 text-base leading-[1.7] text-primary-100/85 sm:text-lg">
      {blocks.map((block, i) => {
        if (block.type === 'h2') {
          return (
            <h2
              key={i}
              id={slugifyHeading(block.text)}
              className="scroll-mt-24 pt-4 font-display text-2xl leading-[1.2] text-white sm:text-3xl"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === 'h3') {
          return (
            <h3
              key={i}
              id={slugifyHeading(block.text)}
              className="scroll-mt-24 pt-2 font-display text-xl leading-[1.2] text-primary-100"
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === 'ul' || block.type === 'ol') {
          const ListTag = block.type;
          return (
            <ListTag
              key={i}
              className={`space-y-2 pl-6 ${block.type === 'ul' ? 'list-disc marker:text-cyan-300' : 'list-decimal marker:text-cyan-300'}`}
            >
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ListTag>
          );
        }
        return <p key={i}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}
