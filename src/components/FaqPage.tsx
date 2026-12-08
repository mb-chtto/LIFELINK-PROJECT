import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { FaqItem, Language } from '../types';
import { FAQS_DATA } from '../data/faqsAndQuizData';
import { UI_TEXT } from '../data/translations';

interface FaqPageProps {
  language: Language;
}

export const FaqPage: React.FC<FaqPageProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | FaqItem['category']>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
  });

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS_DATA.filter((item) => {
      const catMatch = category === 'all' || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.question.en.toLowerCase().includes(q) ||
        item.answer.en.toLowerCase().includes(q) ||
        item.question.hi.toLowerCase().includes(q) ||
        item.answer.hi.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.faqs.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.faqs.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Search & Category Filter */}
      <section className="py-8 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="relative">
            <Search
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.faqs.searchPlaceholder}
              aria-label={t.faqs.searchPlaceholder}
              className="w-full pl-12 pr-11 py-3.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base text-[#123B68] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2878C8] focus:border-transparent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.faqs.clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F7FC] rounded-lg border border-slate-200 w-fit">
            {(
              [
                ['all', t.faqs.allCategories],
                ['basics', t.faqs.categoryLabels.basics],
                ['eligibility', t.faqs.categoryLabels.eligibility],
                ['process', t.faqs.categoryLabels.process],
                ['legal', t.faqs.categoryLabels.legal],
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
        </div>
      </section>

      {/* Accordion List */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-[#F2F7FC] p-10 text-center">
              <p className="text-base text-slate-700 mb-4">{t.faqs.noResults}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="px-4 py-2 rounded-lg bg-[#123B68] text-white text-sm font-semibold hover:bg-[#2878C8] transition-colors cursor-pointer"
              >
                {t.faqs.clearSearch}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = !!openIds[faq.id];
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8FBFE] transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-medium text-[#20A89A] block mb-1">
                          {t.faqs.categoryLabels[faq.category]}
                        </span>
                        <span className="font-display text-base sm:text-lg font-semibold text-[#123B68]">
                          {faq.question[language]}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#2878C8] shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 border-t border-slate-100 text-sm sm:text-base text-slate-700 leading-relaxed bg-[#FAFBFD]">
                        <p className="mb-3">{faq.answer[language]}</p>
                        {faq.reference && (
                          <p className="text-xs text-slate-500">
                            {t.faqs.referenceLabel}: {faq.reference[language]}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
