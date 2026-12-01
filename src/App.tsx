import { useEffect, useState, useCallback } from 'react';
import { StarfieldBackground } from '@/components/StarfieldBackground';
import { MainMenu } from '@/components/MainMenu';
import { ShooterScreen } from '@/components/ShooterScreen';
import { ShooterResults } from '@/components/ShooterResults';
import { SimpleTyping } from '@/components/SimpleTyping';
import { SimpleResults } from '@/components/SimpleResults';
import { SettingsPanel, HowToPlay } from '@/components/SettingsPanel';
import { LearnCenter } from '@/components/LearnCenter';
import { LearnArticlePage } from '@/components/LearnArticlePage';
import { ArticleBody } from '@/components/ArticleBody';
import { InfoPage } from '@/components/InfoPage';
import { ContactDetails } from '@/components/ContactDetails';
import { SiteFooter } from '@/components/SiteFooter';
import { ABOUT_BLOCKS } from '@/legal/aboutContent';
import { PRIVACY_BLOCKS, PRIVACY_LAST_UPDATED } from '@/legal/privacyContent';
import { TERMS_BLOCKS, TERMS_LAST_UPDATED } from '@/legal/termsContent';
import { audio } from '@/game/audio';
import { haptics } from '@/game/haptics';
import { applyPageMeta, homePageMeta, sitePageMeta } from '@/learn/seo';
import { pageFromPath, pathForPage, type SitePage } from '@/routes';
import {
  loadSettings,
  saveSettings,
  loadShooterRecords,
  loadSimpleRecords,
  updateShooterRecords,
  updateSimpleRecords,
} from '@/game/storage';
import type {
  Screen,
  Settings,
  ShooterStats,
  SimpleStats,
  ShooterRecords,
  SimpleRecords,
} from '@/game/types';

type View =
  | SitePage
  | { name: 'menu' }
  | { name: 'shooter' }
  | { name: 'shooter-results'; stats: ShooterStats; isRecord: boolean; records: ShooterRecords }
  | { name: 'simple' }
  | { name: 'simple-results'; stats: SimpleStats; isRecord: boolean; records: SimpleRecords }
  | { name: 'settings' }
  | { name: 'howto' };

function toSitePage(view: View): SitePage | null {
  switch (view.name) {
    case 'learn':
    case 'learn-article':
    case 'about':
    case 'contact':
    case 'privacy-policy':
    case 'terms':
      return view;
    default:
      return null;
  }
}

function App() {
  const [view, setView] = useState<View>(() => pageFromPath(window.location.pathname) ?? { name: 'menu' });
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [shooterRecords, setShooterRecords] = useState<ShooterRecords>(() => loadShooterRecords());
  const [simpleRecords, setSimpleRecords] = useState<SimpleRecords>(() => loadSimpleRecords());

  useEffect(() => {
    audio.setMuted(!settings.sound);
    haptics.setEnabled(settings.haptics);
  }, [settings.sound, settings.haptics]);

  useEffect(() => {
    const onPopState = () => setView(pageFromPath(window.location.pathname) ?? { name: 'menu' });
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const origin = window.location.origin;
    const page = toSitePage(view);
    const path = page ? pathForPage(page) : '/';
    if (window.location.pathname !== path) window.history.pushState(null, '', path);
    applyPageMeta(origin, page ? sitePageMeta(origin, page) : homePageMeta(origin));
    window.scrollTo({ top: 0 });
  }, [view]);

  const goHome = () => setView({ name: 'menu' });

  const goTo = (page: SitePage) => {
    audio.button();
    setView(page);
  };

  const navigate = (screen: Screen) => {
    audio.button();
    switch (screen) {
      case 'menu':
        goHome();
        break;
      case 'shooter':
        setView({ name: 'shooter' });
        break;
      case 'simple':
        setView({ name: 'simple' });
        break;
      case 'settings':
        setView({ name: 'settings' });
        break;
      case 'learn':
        goTo({ name: 'learn' });
        break;
      case 'howto':
        setView({ name: 'howto' });
        break;
    }
  };

  const handleSaveSettings = (s: Settings) => {
    setSettings(s);
    saveSettings(s);
    audio.setMuted(!s.sound);
    haptics.setEnabled(s.haptics);
  };

  const handleShooterGameOver = useCallback((stats: ShooterStats) => {
    const prev = loadShooterRecords();
    const next = updateShooterRecords(stats);
    const isRecord =
      stats.avgWpm > prev.bestWpm ||
      stats.highestLevel > prev.highestLevel ||
      stats.survivalSeconds > prev.longestSurvival ||
      stats.accuracy > prev.bestAccuracy ||
      stats.score > prev.bestScore;
    setShooterRecords(next);
    setView({ name: 'shooter-results', stats, isRecord, records: next });
  }, []);

  const handleSimpleComplete = useCallback((stats: SimpleStats) => {
    const prev = loadSimpleRecords();
    const next = updateSimpleRecords(stats);
    const isRecord =
      stats.avgWpm > prev.bestWpm ||
      stats.accuracy > prev.bestAccuracy ||
      stats.correctWords > prev.bestCorrectWords;
    setSimpleRecords(next);
    setView({ name: 'simple-results', stats, isRecord, records: next });
  }, []);

  const isFullscreenGame = view.name === 'shooter' || view.name === 'simple';

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-space-900 text-primary-100">
      {!isFullscreenGame && <StarfieldBackground />}
      <div className="relative z-10 flex-1">
        {view.name === 'menu' && (
          <MainMenu
            onNavigate={navigate}
            shooterRecords={shooterRecords}
            simpleRecords={simpleRecords}
          />
        )}

        {view.name === 'shooter' && (
          <ShooterScreen
            settings={settings}
            onExit={goHome}
            onGameOver={handleShooterGameOver}
            onSimpleTyping={() => setView({ name: 'simple' })}
          />
        )}

        {view.name === 'shooter-results' && (
          <ShooterResults
            stats={view.stats}
            isRecord={view.isRecord}
            onPlayAgain={() => setView({ name: 'shooter' })}
            onMainMenu={goHome}
            onSimpleTyping={() => setView({ name: 'simple' })}
          />
        )}

        {view.name === 'simple' && (
          <SimpleTyping
            settings={settings}
            onExit={goHome}
            onComplete={handleSimpleComplete}
          />
        )}

        {view.name === 'simple-results' && (
          <SimpleResults
            stats={view.stats}
            isRecord={view.isRecord}
            onTryAgain={() => setView({ name: 'simple' })}
            onMainMenu={goHome}
            onShooter={() => setView({ name: 'shooter' })}
          />
        )}

        {view.name === 'settings' && (
          <SettingsPanel
            settings={settings}
            shooterRecords={shooterRecords}
            simpleRecords={simpleRecords}
            onSave={handleSaveSettings}
            onExit={goHome}
          />
        )}

        {view.name === 'learn' && (
          <LearnCenter
            onBack={goHome}
            onOpenArticle={(slug) => goTo({ name: 'learn-article', slug })}
            onPlayGame={navigate}
          />
        )}

        {view.name === 'learn-article' && (
          <LearnArticlePage
            slug={view.slug}
            onHome={goHome}
            onLearnCenter={() => setView({ name: 'learn' })}
            onOpenArticle={(slug) => goTo({ name: 'learn-article', slug })}
            onPlayGame={navigate}
          />
        )}

        {view.name === 'about' && (
          <InfoPage title="About Us" onHome={goHome}>
            <ArticleBody blocks={ABOUT_BLOCKS} />
          </InfoPage>
        )}

        {view.name === 'contact' && (
          <InfoPage title="Contact Us" onHome={goHome}>
            <ContactDetails />
          </InfoPage>
        )}

        {view.name === 'privacy-policy' && (
          <InfoPage title="Privacy Policy" lastUpdated={PRIVACY_LAST_UPDATED} onHome={goHome}>
            <ArticleBody blocks={PRIVACY_BLOCKS} />
          </InfoPage>
        )}

        {view.name === 'terms' && (
          <InfoPage title="Terms & Conditions" lastUpdated={TERMS_LAST_UPDATED} onHome={goHome}>
            <ArticleBody blocks={TERMS_BLOCKS} />
          </InfoPage>
        )}

        {view.name === 'howto' && <HowToPlay onExit={goHome} />}
      </div>

      {!isFullscreenGame && <SiteFooter onNavigate={goTo} onHome={goHome} />}
    </div>
  );
}

export default App;
