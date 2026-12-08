import React from 'react';
import { ArrowRight, ClipboardCheck, ExternalLink, Info } from 'lucide-react';
import { Language, PageId } from '../types';
import { PROCESS_STEPS } from '../data/faqsAndQuizData';
import { NOTTO_INFO_URL, NOTTO_PLEDGE_URL, UI_TEXT } from '../data/translations';

interface ProcessPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({ language, onNavigate }) => {
  const t = UI_TEXT[language];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.process.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.process.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Important Pledge vs Authorisation Clarification */}
      <section className="pt-10 pb-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#123B68] text-white p-6 sm:p-8 flex items-start gap-4">
            <Info className="w-6 h-6 text-[#5EEAD4] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold mb-2">
                {t.process.pledgeClarificationTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {t.process.pledgeClarificationBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Step Timeline */}
      <section className="py-10 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <ol className="relative space-y-6">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#123B68] text-white font-display font-bold text-lg shrink-0 tabular-nums shadow-sm">
                  0{step.stepNumber}
                </div>
                <div className="flex-1 rounded-xl border border-slate-200 bg-white p-6 w-full">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#123B68] mb-2">
                    {step.title[language]}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                    {step.description[language]}
                  </p>
                  <p className="text-xs sm:text-sm text-[#20A89A] font-medium pt-3 border-t border-slate-100">
                    {t.process.keyTakeawayLabel}: {step.keyTakeaway[language]}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Official Action Links + Quiz CTA */}
          <div className="mt-12 rounded-2xl bg-[#F2F7FC] border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-3">
              <a
                href={NOTTO_PLEDGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.process.officialPortalCta}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={NOTTO_INFO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-50 text-[#123B68] border border-slate-300 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.process.officialInfoCta}</span>
                <ExternalLink className="w-4 h-4 text-[#20A89A]" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#20A89A] hover:bg-[#198e82] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t.home.quizBannerBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
