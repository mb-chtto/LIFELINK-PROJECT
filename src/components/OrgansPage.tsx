import React, { useState } from 'react';
import { AlertTriangle, HeartHandshake, ShieldAlert, ShieldCheck, Stethoscope } from 'lucide-react';
import { Language, OrganCategory } from '../types';
import { ORGANS_DATA } from '../data/organsData';
import { UI_TEXT } from '../data/translations';
import { InteractiveBodyMap } from './InteractiveBodyMap';
import { OrganIllustration } from './OrganIcons';

interface OrgansPageProps {
  language: Language;
}

export const OrgansPage: React.FC<OrgansPageProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [filter, setFilter] = useState<'all' | OrganCategory>('all');
  const [selectedBodyOrganId, setSelectedBodyOrganId] = useState<string>('heart');

  const filteredOrgans =
    filter === 'all'
      ? ORGANS_DATA
      : ORGANS_DATA.filter((item) => item.category === filter);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.organs.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.organs.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Human Body Explorer */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InteractiveBodyMap
            language={language}
            selectedId={selectedBodyOrganId}
            onSelect={setSelectedBodyOrganId}
          />
        </div>
      </section>

      {/* 10 Interactive Organ & Tissue Cards */}
      <section className="pb-14 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-1 p-1 bg-[#F2F7FC] rounded-lg border border-slate-200 self-start">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === 'all'
                    ? 'bg-white text-[#123B68] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#123B68]'
                }`}
              >
                {t.organs.filterAll}
              </button>
              <button
                type="button"
                onClick={() => setFilter('organ')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === 'organ'
                    ? 'bg-white text-[#123B68] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#123B68]'
                }`}
              >
                {t.organs.filterOrgans}
              </button>
              <button
                type="button"
                onClick={() => setFilter('tissue')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === 'tissue'
                    ? 'bg-white text-[#123B68] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#123B68]'
                }`}
              >
                {t.organs.filterTissues}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredOrgans.map((organ) => {
              const isSelected = selectedBodyOrganId === organ.id;
              return (
                <article
                  key={organ.id}
                  onClick={() => setSelectedBodyOrganId(organ.id)}
                  className={`rounded-xl border p-6 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#2878C8] bg-[#F8FBFE] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-[#2878C8]/50'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-[#F2F7FC] border border-slate-200/70 flex items-center justify-center shrink-0">
                      <OrganIllustration organId={organ.id} className="w-10 h-10" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#20A89A] mb-1">
                        {organ.donationType[language]}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#123B68]">
                        {organ.name[language]}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    <p>
                      <strong className="text-[#123B68] font-semibold">
                        {t.organs.functionLabel}:{' '}
                      </strong>
                      {organ.basicFunction[language]}
                    </p>
                    <p>
                      <strong className="text-[#123B68] font-semibold">
                        {t.organs.helpsLabel}:{' '}
                      </strong>
                      {organ.howDonationHelps[language]}
                    </p>
                    <p className="text-slate-600 pt-2 border-t border-slate-100">
                      <strong className="text-[#123B68] font-semibold">
                        {t.organs.donationInfoLabel}:{' '}
                      </strong>
                      {organ.relevantInfo[language]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clinical & Ethical Subsections A–E */}
      <section className="py-14 lg:py-20 bg-[#F2F7FC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68]">
            {t.organs.subsectionsTitle}
          </h2>

          {/* A. Types of Organ Donation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#123B68] mb-5">
              {t.organs.typesTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.organs.typesList.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#F8FBFE] border border-slate-200/80">
                  <h4 className="font-display text-base font-semibold text-[#2878C8] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* B. Eligibility & D. Risks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <div className="w-10 h-10 rounded-lg bg-[#F2F7FC] text-[#20A89A] flex items-center justify-center mb-4">
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#123B68] mb-3">
                {t.organs.eligibilityTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.organs.eligibilityBody}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <div className="w-10 h-10 rounded-lg bg-[#E65B64]/10 text-[#E65B64] flex items-center justify-center mb-4">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#123B68] mb-3">
                {t.organs.risksTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.organs.risksBody}
              </p>
            </div>
          </div>

          {/* C. Precautions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <ShieldCheck className="w-6 h-6 text-[#20A89A]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#123B68]">
                {t.organs.precautionsTitle}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.organs.precautionsList.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#F8FBFE] border border-slate-200/80">
                  <h4 className="font-semibold text-sm text-[#123B68] mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* E. After-Effects and Recovery */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <HeartHandshake className="w-6 h-6 text-[#2878C8]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#123B68]">
                {t.organs.recoveryTitle}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[#F8FBFE] border border-slate-200/80">
                <h4 className="font-display font-semibold text-base text-[#20A89A] mb-2">
                  {t.organs.recoveryLivingLabel}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {t.organs.recoveryLivingBody}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#F8FBFE] border border-slate-200/80">
                <h4 className="font-display font-semibold text-base text-[#2878C8] mb-2">
                  {t.organs.recoveryRecipientLabel}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {t.organs.recoveryRecipientBody}
                </p>
              </div>
            </div>
          </div>

          {/* Educational Medical Disclaimer */}
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3.5 text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed">{t.organs.medicalDisclaimer}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
