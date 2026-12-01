import type { ArticleBlock, LearnArticle, LearnCategoryId } from './types';
import { LEARN_CATEGORIES } from './categories';
import { SPEED_ARTICLES } from './articles/speed';
import { TOUCH_ARTICLES } from './articles/touch';
import { ACCURACY_PRACTICE_ARTICLES } from './articles/accuracy-practice';

export const LEARN_ARTICLES: LearnArticle[] = [
  ...SPEED_ARTICLES,
  ...TOUCH_ARTICLES,
  ...ACCURACY_PRACTICE_ARTICLES,
];

export function getArticle(slug: string): LearnArticle | undefined {
  return LEARN_ARTICLES.find((a) => a.slug === slug);
}

export function getCategoryLabel(id: LearnCategoryId): string {
  return LEARN_CATEGORIES.find((c) => c.id === id)?.label ?? '';
}

export function getFeaturedArticles(): LearnArticle[] {
  return LEARN_ARTICLES.filter((a) => a.featured);
}

export function searchArticles(query: string, category: LearnCategoryId | 'all'): LearnArticle[] {
  const q = query.trim().toLowerCase();
  return LEARN_ARTICLES.filter((a) => {
    if (category !== 'all' && a.category !== category) return false;
    if (!q) return true;
    const haystack = [a.title, a.description, getCategoryLabel(a.category), ...a.keywords]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function relatedArticles(article: LearnArticle, count = 3): LearnArticle[] {
  const sameCategory = LEARN_ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug);
  const others = LEARN_ARTICLES.filter((a) => a.category !== article.category);
  return [...sameCategory, ...others].slice(0, count);
}

export function blockPlainText(block: ArticleBlock): string {
  if (block.type === 'ul' || block.type === 'ol') return block.items.join(' ');
  return block.text;
}

export function readingMinutes(article: LearnArticle): number {
  const words = article.body.map(blockPlainText).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
