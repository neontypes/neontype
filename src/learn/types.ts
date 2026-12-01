export type LearnCategoryId = 'speed' | 'touch' | 'accuracy' | 'practice';

export interface LearnCategory {
  id: LearnCategoryId;
  label: string;
  description: string;
}

// Inline links use "[text](learn:slug)", "[text](game:simple)" or "[text](game:shooter)".
export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

export interface ArticleCta {
  heading: string;
  text: string;
  screen: 'simple' | 'shooter';
}

export interface LearnArticle {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  category: LearnCategoryId;
  featured?: boolean;
  body: ArticleBlock[];
  cta: ArticleCta;
}
