import React, { useState } from 'react';
import { ExternalLink, Globe, Menu, X } from 'lucide-react';
import { Language, PageId } from '../types';
import { NOTTO_INFO_URL, NOTTO_PLEDGE_URL, UI_TEXT } from '../data/translations';
import { LifeLinkLogo } from './Logo';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onToggleLanguage,
  activePage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TEXT[language];

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'awareness', label: t.nav.awareness },
    { id: 'organs', label: t.nav.organs },
    { id: 'myths', label: t.nav.myths },
    { id: 'faqs', label: t.nav.faqs },
    { id: 'process', label: t.nav.process },
    { id: 'resources', label: t.nav.resources },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Non-sticky top institutional bar with Official NOTTO info link & Language Switcher */}
      <div className="no-print bg-[#123B68] text-white text-xs py-2 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="hidden sm:block text-slate-200 truncate">
            {t.tagline}
          </p>
          <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
            <a
              href={NOTTO_INFO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#5EEAD4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
            >
              <span>{t.officialInfoLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={language === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Globe className="w-3.5 h-3.5 text-[#5EEAD4]" aria-hidden="true" />
              <span>{t.languageSwitchLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar (3-zone layout) */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2878C8] rounded shrink-0"
            aria-label="LIFE LINK Home"
          >
            <LifeLinkLogo size={34} />
          </button>

          {/* Zone 2: Single-line Navigation Links */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2878C8] rounded ${
                    isActive
                      ? 'text-[#123B68] font-semibold'
                      : 'text-slate-600 hover:text-[#2878C8]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#20A89A] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={NOTTO_PLEDGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#123B68] hover:bg-[#2878C8] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B68]"
            >
              <span>{t.nav.becomeDonor}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#123B68] hover:bg-[#F2F7FC] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile & Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 shadow-lg">
            <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#F2F7FC] text-[#123B68] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="my-2 border-t border-slate-100 pt-2 flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleNavClick('quiz')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    activePage === 'quiz'
                      ? 'bg-[#F2F7FC] text-[#123B68] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {t.nav.quiz}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    activePage === 'contact'
                      ? 'bg-[#F2F7FC] text-[#123B68] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {t.nav.contact}
                </button>
              </div>

              <a
                href={NOTTO_PLEDGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#123B68] hover:bg-[#2878C8] rounded-lg transition-colors"
              >
                <span>{t.nav.becomeDonor}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
