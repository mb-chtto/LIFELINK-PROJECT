import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Scale,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Language, MythFactItem } from '../types';
import { MYTHS_DATA } from '../data/mythsData';
import { UI_TEXT } from '../data/translations';
import { ResilientImage } from './Logo';

interface MythsPageProps {
  language: Language;
}

export const MythsPage: React.FC<MythsPageProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [category, setCategory] = useState<'all' | MythFactItem['category']>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const filteredMyths =
    category === 'all'
      ? MYTHS_DATA
      : MYTHS_DATA.filter((item) => item.category === category);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    filteredMyths.forEach((m) => {
      next[m.id] = true;
    });
    setRevealedIds((prev) => ({ ...prev, ...next }));
  };

  const collapseAll = () => {
    setRevealedIds({});
  };

  const getCategoryIcon = (cat: MythFactItem['category']) => {
    switch (cat) {
      case 'medical':
        return Stethoscope;
      case 'legal':
        return Scale;
      case 'eligibility':
        return ShieldCheck;
      case 'social':
      default:
        return Users;
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.myths.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.myths.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Bulk Action Toolbar */}
      <section className="py-8 border-b border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F7FC] rounded-lg border border-slate-200 self-start">
            {(
              [
                ['all', t.myths.filterAll],
                ['medical', t.myths.filterMedical],
                ['legal', t.myths.filterLegal],
                ['eligibility', t.myths.filterEligibility],
                ['social', t.myths.filterSocial],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === key
                    ? 'bg-white text-[#123B68] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#123B68]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={revealAll}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#20A89A]/10 text-[#123B68] hover:bg-[#20A89A]/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.myths.revealAllBtn}
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.myths.resetAllBtn}
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Myth vs Fact Cards with Pictures */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMyths.map((item, idx) => {
            const isRevealed = !!revealedIds[item.id];
            const CatIcon = getCategoryIcon(item.category);
            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#2878C8]/40"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-[#F2F7FC] border-b border-slate-100 overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt[language]}
                      fallbackTitle={item.fact[language]}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E65B64]">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {t.myths.mythLabel} #{idx + 1}
                        </span>
                      </span>
                      <CatIcon className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    </div>

                    <h2 className="font-display text-base sm:text-lg font-semibold text-[#123B68] leading-snug mb-5">
                      “{item.myth[language]}”
                    </h2>

                    {isRevealed && (
                      <div className="rounded-xl bg-[#F2F7FC] border border-[#20A89A]/30 p-4 mb-5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#20A89A] mb-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t.myths.factLabel}</span>
                        </div>
                        <p className="text-sm font-semibold text-[#123B68] mb-2 leading-snug">
                          {item.fact[language]}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                          {item.explanation[language]}
                        </p>
                        <p className="text-xs text-slate-500">
                          {t.myths.sourceLabel}: {item.sourceRef[language]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => toggleReveal(item.id)}
                    aria-expanded={isRevealed}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      isRevealed
                        ? 'bg-slate-100 text-[#123B68] hover:bg-slate-200'
                        : 'bg-[#123B68] text-white hover:bg-[#2878C8]'
                    }`}
                  >
                    <span>{isRevealed ? t.myths.hideBtn : t.myths.revealBtn}</span>
                    {isRevealed ? (
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
