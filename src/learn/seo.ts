import { getArticle, getCategoryLabel } from './catalog';
import type { LearnArticle } from './types';
import { pathForPage, type SitePage } from '../routes';

export const HOME_TITLE = 'NEONTYPE – Futuristic Online Typing Game';
export const HOME_DESCRIPTION =
  'NEONTYPE is a futuristic online typing game designed to improve your typing speed, accuracy, and skills through immersive typing challenges and interactive gameplay.';

export type LearnRoute = Extract<SitePage, { name: 'learn' | 'learn-article' }>;

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  type: 'website' | 'article';
  jsonLd: Record<string, unknown>[];
}

type StaticPage = Exclude<SitePage, LearnRoute>;

const STATIC_PAGE_INFO: Record<StaticPage['name'], { label: string; title: string; description: string }> = {
  about: {
    label: 'About Us',
    title: 'About Us | NEONTYPE',
    description:
      'NEONTYPE is an independently developed, browser-based typing game that makes typing practice more engaging, interactive, and enjoyable.',
  },
  contact: {
    label: 'Contact Us',
    title: 'Contact Us | NEONTYPE',
    description:
      'Contact NEONTYPE with general questions, bug reports, feature suggestions, or privacy concerns.',
  },
  'privacy-policy': {
    label: 'Privacy Policy',
    title: 'Privacy Policy | NEONTYPE',
    description:
      'How NEONTYPE handles your information. Gameplay records and settings are stored in your browser, and no accounts are required.',
  },
  terms: {
    label: 'Terms & Conditions',
    title: 'Terms & Conditions | NEONTYPE',
    description: 'The terms and conditions for using the NEONTYPE typing game and website.',
  },
};

export function staticPageMeta(origin: string, page: StaticPage): PageMeta {
  const info = STATIC_PAGE_INFO[page.name];
  const path = pathForPage(page);
  return {
    title: info.title,
    description: info.description,
    path,
    type: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbList(origin, [
            { name: 'Home', path: '/' },
            { name: info.label, path },
          ]),
        ],
      },
    ],
  };
}

function breadcrumbList(origin: string, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

export function homePageMeta(origin: string): PageMeta {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: '/',
    type: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'NEONTYPE',
        url: `${origin}/`,
        description: HOME_DESCRIPTION,
        inLanguage: 'en',
      },
    ],
  };
}

function articleMeta(origin: string, article: LearnArticle): PageMeta {
  const path = `/learn/${article.slug}`;
  const url = `${origin}${path}`;
  const title = `${article.title} | NEONTYPE Learn`;
  return {
    title,
    description: article.description,
    path,
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.description,
            url,
            mainEntityOfPage: url,
            keywords: article.keywords.join(', '),
            articleSection: getCategoryLabel(article.category),
            inLanguage: 'en',
            publisher: { '@type': 'Organization', name: 'NEONTYPE' },
          },
          breadcrumbList(origin, [
            { name: 'Home', path: '/' },
            { name: 'Learn', path: '/learn' },
            { name: article.title, path },
          ]),
        ],
      },
    ],
  };
}

export function learnRouteMeta(origin: string, route: LearnRoute): PageMeta {
  if (route.name === 'learn') {
    return {
      title: 'Learn to Type | Typing Guides for Speed and Accuracy | NEONTYPE',
      description:
        'Free typing guides on typing speed, touch typing, accuracy, and daily practice. Learn to type faster and more accurately with NEONTYPE.',
      path: '/learn',
      type: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@graph': [breadcrumbList(origin, [
            { name: 'Home', path: '/' },
            { name: 'Learn', path: '/learn' },
          ])],
        },
      ],
    };
  }
  const article = getArticle(route.slug);
  if (!article) {
    return { ...learnRouteMeta(origin, { name: 'learn' }), path: '/learn' };
  }
  return articleMeta(origin, article);
}

export function sitePageMeta(origin: string, page: SitePage): PageMeta {
  return page.name === 'learn' || page.name === 'learn-article'
    ? learnRouteMeta(origin, page)
    : staticPageMeta(origin, page);
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function applyPageMeta(origin: string, meta: PageMeta) {
  const url = `${origin}${meta.path}`;
  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', url);
  upsertMeta('property', 'og:type', meta.type);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  let script = document.getElementById('page-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'page-jsonld';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
}
