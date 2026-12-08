/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Language, PageId } from './types';
import { UI_TEXT } from './data/translations';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { AwarenessPage } from './components/AwarenessPage';
import { OrgansPage } from './components/OrgansPage';
import { MythsPage } from './components/MythsPage';
import { ProcessPage } from './components/ProcessPage';
import { FaqPage } from './components/FaqPage';
import { ResourcesPage } from './components/ResourcesPage';
import { QuizPage } from './components/QuizPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';

const VALID_PAGES: PageId[] = [
  'home',
  'awareness',
  'organs',
  'myths',
  'process',
  'faqs',
  'resources',
  'quiz',
  'contact',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${page}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const t = UI_TEXT[language];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102A43]">
      <Navbar
        language={language}
        onToggleLanguage={toggleLanguage}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage language={language} onNavigate={handleNavigate} />
        )}
        {activePage === 'awareness' && (
          <AwarenessPage language={language} onNavigate={handleNavigate} />
        )}
        {activePage === 'organs' && <OrgansPage language={language} />}
        {activePage === 'myths' && <MythsPage language={language} />}
        {activePage === 'process' && (
          <ProcessPage language={language} onNavigate={handleNavigate} />
        )}
        {activePage === 'faqs' && <FaqPage language={language} />}
        {activePage === 'resources' && (
          <ResourcesPage language={language} onNavigate={handleNavigate} />
        )}
        {activePage === 'quiz' && <QuizPage language={language} />}
        {activePage === 'contact' && <ContactPage language={language} />}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />

      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.backToTop}
          title={t.backToTop}
          className="no-print fixed bottom-6 right-6 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#123B68] hover:bg-[#2878C8] text-white shadow-lg border border-white/20 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B68]"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
