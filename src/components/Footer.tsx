import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Language, PageId } from '../types';
import { MOHFW_URL, NOTTO_INFO_URL, NOTTO_PLEDGE_URL, UI_TEXT } from '../data/translations';
import { LifeLinkLogo } from './Logo';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const t = UI_TEXT[language];

  const quickLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'awareness', label: t.nav.awareness },
    { id: 'organs', label: t.nav.organs },
    { id: 'myths', label: t.nav.myths },
    { id: 'process', label: t.nav.process },
    { id: 'faqs', label: t.nav.faqs },
    { id: 'quiz', label: t.nav.quiz },
    { id: 'resources', label: t.nav.resources },
  ];

  return (
    <footer className="no-print bg-[#123B68] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <LifeLinkLogo light size={36} className="mb-3" />
            <p className="text-sm font-medium text-[#5EEAD4] mb-3">{t.tagline}</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="grid grid-cols-2 gap-2 text-sm text-slate-300">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#5EEAD4] transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Resources & Contact */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              {t.footer.officialResourcesTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={NOTTO_PLEDGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#5EEAD4] transition-colors"
                >
                  <span>NOTTO Pledge (ABDM)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={NOTTO_INFO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#5EEAD4] transition-colors"
                >
                  <span>NOTTO Official Website</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={MOHFW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#5EEAD4] transition-colors"
                >
                  <span>MoHFW, Govt. of India</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#5EEAD4] hover:underline font-medium cursor-pointer"
                >
                  {t.footer.feedbackLinkLabel}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer & Copyright */}
        <div className="pt-8 space-y-4">
          <div className="rounded-lg bg-white/5 border border-white/10 p-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
            {t.footer.disclaimer}
          </div>
          <p className="text-xs text-slate-400">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
