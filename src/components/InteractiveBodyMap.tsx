import React from 'react';
import { Language, OrganInfo } from '../types';
import { ORGANS_DATA } from '../data/organsData';
import { UI_TEXT } from '../data/translations';
import { OrganIllustration } from './OrganIcons';

interface InteractiveBodyMapProps {
  language: Language;
  selectedId: string;
  onSelect: (id: string) => void;
}

export const InteractiveBodyMap: React.FC<InteractiveBodyMapProps> = ({
  language,
  selectedId,
  onSelect,
}) => {
  const t = UI_TEXT[language];
  const selectedOrgan: OrganInfo =
    ORGANS_DATA.find((o) => o.id === selectedId) || ORGANS_DATA[0];

  return (
    <div className="rounded-2xl bg-[#F2F7FC] border border-slate-200 p-6 lg:p-8">
      <div className="max-w-2xl mb-6">
        <h2 className="font-display text-2xl font-bold text-[#123B68] mb-2">
          {t.organs.bodyMapTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t.organs.bodyMapSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive Human Anatomy Diagram */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-[300px] aspect-[3/4] mx-auto">
            {/* Simplified Anatomical Human Silhouette SVG */}
            <svg
              viewBox="0 0 300 400"
              className="w-full h-full"
              role="img"
              aria-label="Interactive human body diagram with clickable organ and tissue markers"
            >
              {/* Head & Neck */}
              <circle cx="150" cy="46" r="27" fill="#EAF2FB" stroke="#123B68" strokeWidth="2.2" />
              <path d="M138 71V87H162V71" fill="#EAF2FB" stroke="#123B68" strokeWidth="2.2" />
              {/* Torso & Arms & Legs Silhouette */}
              <path
                d="M138 87L96 96C82 99 74 112 72 128L60 218C59 225 65 230 71 228L88 158L94 235L98 378C98 386 108 388 113 386L134 252H166L187 386C192 388 202 386 202 378L206 235L212 158L229 228C235 230 241 225 240 218L228 128C226 112 218 99 204 96L162 87"
                fill="#EAF2FB"
                stroke="#123B68"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Subtle internal anatomical outlines */}
              {/* Lungs */}
              <path
                d="M144 106C125 106 112 122 112 146C112 158 122 162 134 162C141 162 145 156 145 148V110Z"
                fill="#CFE4FA"
                stroke="#2878C8"
                strokeWidth="1.4"
              />
              <path
                d="M156 106C175 106 188 122 188 146C188 158 178 162 166 162C159 162 155 156 155 148V110Z"
                fill="#CFE4FA"
                stroke="#2878C8"
                strokeWidth="1.4"
              />
              {/* Heart */}
              <path
                d="M154 152C154 152 138 142 138 131C138 125 143 121 148 121C151 121 153 123 154 125C155 123 157 121 160 121C165 121 170 125 170 131C170 142 154 152 154 152Z"
                fill="#FADADD"
                stroke="#E65B64"
                strokeWidth="1.6"
              />
              {/* Liver */}
              <path
                d="M113 171C113 165 125 163 142 165C155 166 164 170 162 177C159 182 146 186 134 189C121 192 113 188 113 171Z"
                fill="#CBECE7"
                stroke="#20A89A"
                strokeWidth="1.4"
              />
              {/* Kidneys */}
              <ellipse cx="126" cy="202" rx="8" ry="13" fill="#D6E9FC" stroke="#2878C8" strokeWidth="1.4" />
              <ellipse cx="174" cy="202" rx="8" ry="13" fill="#D6E9FC" stroke="#2878C8" strokeWidth="1.4" />
              {/* Intestine coil */}
              <rect x="128" y="214" width="44" height="30" rx="10" fill="#DDE8F5" stroke="#123B68" strokeWidth="1.3" />
              {/* Eyes / Cornea hint */}
              <circle cx="141" cy="41" r="2.6" fill="#2878C8" />
              <circle cx="159" cy="41" r="2.6" fill="#2878C8" />
              {/* Femur bone hint */}
              <line x1="195" y1="270" x2="195" y2="335" stroke="#123B68" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 5" />
            </svg>

            {/* Clickable Hotspot Buttons */}
            {ORGANS_DATA.map((organ) => {
              const isSelected = organ.id === selectedOrgan.id;
              return (
                <button
                  key={organ.id}
                  type="button"
                  onClick={() => onSelect(organ.id)}
                  style={{ left: `${organ.bodyX}%`, top: `${organ.bodyY}%` }}
                  aria-label={organ.name[language]}
                  aria-pressed={isSelected}
                  title={organ.name[language]}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B68] ${
                    isSelected
                      ? 'scale-125 bg-[#123B68] text-white ring-4 ring-[#20A89A]/40 z-20 shadow-md'
                      : 'bg-white text-[#123B68] border-2 border-[#2878C8] hover:scale-110 z-10 shadow-sm'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: isSelected ? '#5EEAD4' : organ.accentColor }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Quick Organ Selector + Detailed Live Info Panel */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          {/* Quick Selector Buttons */}
          <div className="flex flex-wrap gap-2">
            {ORGANS_DATA.map((organ) => {
              const isSelected = organ.id === selectedOrgan.id;
              return (
                <button
                  key={organ.id}
                  type="button"
                  onClick={() => onSelect(organ.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#123B68] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#2878C8] hover:text-[#123B68]'
                  }`}
                >
                  {organ.name[language]}
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-4 pb-5 mb-5 border-b border-slate-100">
                <div className="w-16 h-16 rounded-xl bg-[#F2F7FC] border border-slate-200/80 flex items-center justify-center shrink-0">
                  <OrganIllustration organId={selectedOrgan.id} className="w-11 h-11" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#20A89A] mb-1">
                    {t.organs.selectedPrompt} · {selectedOrgan.donationType[language]}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#123B68]">
                    {selectedOrgan.name[language]}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-1">
                    {t.organs.functionLabel}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {selectedOrgan.basicFunction[language]}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-1">
                    {t.organs.helpsLabel}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {selectedOrgan.howDonationHelps[language]}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-1">
                    {t.organs.donationInfoLabel}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedOrgan.relevantInfo[language]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
