import React from 'react';
import { ArrowRight, CheckCircle2, HeartHandshake, Info, Scale, Users } from 'lucide-react';
import { Language, PageId } from '../types';
import { UI_TEXT } from '../data/translations';
import { ResilientImage } from './Logo';

interface AwarenessPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const AwarenessPage: React.FC<AwarenessPageProps> = ({ language, onNavigate }) => {
  const t = UI_TEXT[language];

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.awareness.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.awareness.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Core Explanations Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <article className="rounded-xl border border-slate-200 p-6 bg-white">
              <div className="w-10 h-10 rounded-lg bg-[#F2F7FC] text-[#2878C8] flex items-center justify-center mb-4">
                <Info className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#123B68] mb-2.5">
                {t.awareness.whatIsTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.awareness.whatIsBody}
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-6 bg-white">
              <div className="w-10 h-10 rounded-lg bg-[#20A89A]/10 text-[#20A89A] flex items-center justify-center mb-4">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#123B68] mb-2.5">
                {t.awareness.whyImportantTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.awareness.whyImportantBody}
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-6 bg-white">
              <div className="w-10 h-10 rounded-lg bg-[#E65B64]/10 text-[#E65B64] flex items-center justify-center mb-4">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#123B68] mb-2.5">
                {t.awareness.howHelpsTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.awareness.howHelpsBody}
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 p-6 bg-white">
              <div className="w-10 h-10 rounded-lg bg-[#123B68]/10 text-[#123B68] flex items-center justify-center mb-4">
                <Scale className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#123B68] mb-2.5">
                {t.awareness.shortageTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.awareness.shortageBody}
              </p>
            </article>
          </div>

          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
              <ResilientImage
                src={`${import.meta.env.BASE_URL}src/assets/images/medical_ethics_team_1796322607327.jpg`}
                alt="Doctors consulting collaboratively on organ donation care and ethical evaluation"
                fallbackTitle="Medical Ethics & Transplant Care"
                className="w-full h-full object-cover min-h-[280px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Organ vs Tissue Comparison Table */}
      <section className="py-12 lg:py-16 bg-[#F2F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight mb-2.5">
              {t.awareness.comparisonTitle}
            </h2>
            <p className="text-base text-slate-600">
              {t.awareness.comparisonSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#123B68] text-white text-sm">
                  <th className="py-3.5 px-5 font-semibold w-1/5"></th>
                  <th className="py-3.5 px-5 font-semibold w-2/5">{t.awareness.organCol}</th>
                  <th className="py-3.5 px-5 font-semibold w-2/5">{t.awareness.tissueCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                {t.awareness.comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 1 ? 'bg-[#F8FBFE]' : 'bg-white'}>
                    <td className="py-4 px-5 font-semibold text-[#123B68] align-top">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-5 leading-relaxed align-top">{row.organ}</td>
                    <td className="py-4 px-5 leading-relaxed align-top">{row.tissue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Role of Families & Conversation Guide */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex items-stretch order-2 lg:order-1">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
              <ResilientImage
                src={`${import.meta.env.BASE_URL}src/assets/images/awareness_family_talk_1796322608203.jpg`}
                alt="Multi-generational Indian family having a calm, supportive conversation at home"
                fallbackTitle="Family Discussion & Support"
                className="w-full h-full object-cover min-h-[280px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight mb-4">
              {t.awareness.familyRoleTitle}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed mb-8">
              {t.awareness.familyRoleBody}
            </p>

            <h3 className="font-display text-lg font-semibold text-[#20A89A] mb-4">
              {t.awareness.familyConversationTipsTitle}
            </h3>
            <ul className="space-y-3 mb-8">
              {t.awareness.familyTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#20A89A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('process')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.nav.process}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('organs')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F2F7FC] hover:bg-[#E2EEF9] text-[#123B68] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.nav.organs}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
