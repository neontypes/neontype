import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StarfieldBackground } from '@/components/StarfieldBackground';
import { MainMenu } from '@/components/MainMenu';
import { LearnCenter } from '@/components/LearnCenter';
import { LearnArticlePage } from '@/components/LearnArticlePage';
import { InfoPage } from '@/components/InfoPage';
import { ArticleBody } from '@/components/ArticleBody';
import { ContactDetails } from '@/components/ContactDetails';
import { SiteFooter } from '@/components/SiteFooter';
import { ABOUT_BLOCKS } from '@/legal/aboutContent';
import { PRIVACY_BLOCKS, PRIVACY_LAST_UPDATED } from '@/legal/privacyContent';
import { TERMS_BLOCKS, TERMS_LAST_UPDATED } from '@/legal/termsContent';
import { loadShooterRecords, loadSimpleRecords } from '@/game/storage';
import { homePageMeta, sitePageMeta } from '@/learn/seo';
import { pathForPage, type SitePage } from '@/routes';
import { LEARN_ARTICLES } from '@/learn/catalog';

export interface PrerenderedPage {
  path: string;
  title: string;
  description: string;
  type: 'website' | 'article';
  jsonLd: Record<string, unknown>[];
  html: string;
}

const noop = () => {};

const SITE_URL = (process.env.SITE_URL ?? 'https://neontype.app').replace(/\/+$/, '');

const STATIC_PAGES: SitePage[] = [
  { name: 'learn' },
  { name: 'about' },
  { name: 'contact' },
  { name: 'privacy-policy' },
  { name: 'terms' },
];

function pageContent(page: SitePage) {
  switch (page.name) {
    case 'learn':
      return <LearnCenter onBack={noop} onOpenArticle={noop} onPlayGame={noop} />;
    case 'learn-article':
      return (
        <LearnArticlePage slug={page.slug} onHome={noop} onLearnCenter={noop} onOpenArticle={noop} onPlayGame={noop} />
      );
    case 'about':
      return (
        <InfoPage title="About Us" onHome={noop}>
          <ArticleBody blocks={ABOUT_BLOCKS} />
        </InfoPage>
      );
    case 'contact':
      return (
        <InfoPage title="Contact Us" onHome={noop}>
          <ContactDetails />
        </InfoPage>
      );
    case 'privacy-policy':
      return (
        <InfoPage title="Privacy Policy" lastUpdated={PRIVACY_LAST_UPDATED} onHome={noop}>
          <ArticleBody blocks={PRIVACY_BLOCKS} />
        </InfoPage>
      );
    case 'terms':
      return (
        <InfoPage title="Terms & Conditions" lastUpdated={TERMS_LAST_UPDATED} onHome={noop}>
          <ArticleBody blocks={TERMS_BLOCKS} />
        </InfoPage>
      );
  }
}

function renderPage(page: SitePage | null): PrerenderedPage {
  const meta = page ? sitePageMeta(SITE_URL, page) : homePageMeta(SITE_URL);
  const content = page ? pageContent(page) : (
    <MainMenu onNavigate={noop} shooterRecords={loadShooterRecords()} simpleRecords={loadSimpleRecords()} />
  );
  const html = renderToStaticMarkup(
    <div className="relative flex min-h-screen w-full flex-col bg-space-900 text-primary-100">
      <StarfieldBackground />
      <div className="relative z-10 flex-1">{content}</div>
      <SiteFooter onNavigate={noop} onHome={noop} />
    </div>,
  );
  return { html, title: meta.title, description: meta.description, type: meta.type, jsonLd: meta.jsonLd, path: meta.path };
}

export function prerenderAll(): PrerenderedPage[] {
  const pages: (SitePage | null)[] = [null, ...STATIC_PAGES];
  for (const article of LEARN_ARTICLES) {
    pages.push({ name: 'learn-article', slug: article.slug });
  }
  return pages.map(renderPage);
}

export { pathForPage };
