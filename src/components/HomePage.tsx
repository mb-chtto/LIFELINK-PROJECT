import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Language, PageId } from '../types';
import { DID_YOU_KNOW_FACTS } from '../data/faqsAndQuizData';
import { NOTTO_PLEDGE_URL, UI_TEXT } from '../data/translations';
import { ResilientImage } from './Logo';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

const AnimatedCounter: React.FC<{ end: number; suffix: string }> = ({ end, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCount(end);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ language, onNavigate }) => {
  const t = UI_TEXT[language];
  const [factIndex, setFactIndex] = useState(0);

  const cycleFact = () => {
    setFactIndex((prev) => (prev + 1) % DID_YOU_KNOW_FACTS.length);
  };

  const cardIcons = {
    awareness: BookOpen,
    organs: ShieldCheck,
    process: Users,
    myths: HelpCircle,
  };

  const cardImages: Record<'awareness' | 'organs' | 'process' | 'myths', { src: string; alt: string }> = {
    awareness: {
      src: `${import.meta.env.BASE_URL}src/assets/images/home_donation_bridge_1796323735693.jpg`,
      alt: 'Supportive hands framing a glowing teal heart and lifeline pulse',
    },
    organs: {
      src: `${import.meta.env.BASE_URL}src/assets/images/medical_ethics_team_1796322607327.jpg`,
      alt: 'Physicians consulting collaboratively on medical eligibility and transplant care',
    },
    process: {
      src: `${import.meta.env.BASE_URL}src/assets/images/home_tissue_mosaic_1796323737684.jpg`,
      alt: 'Anatomical illustration of heart, lungs, liver, kidneys, and eye cornea',
    },
    myths: {
      src: `${import.meta.env.BASE_URL}src/assets/images/myth_emergency_care_1796323384676.jpg`,
      alt: 'Emergency doctors prioritising patient care in hospital bay',
    },
  };

  return (
    <div>
      {/* 1. Split-Screen Hero Section */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#20A89A] tracking-normal mb-3">
                {t.hero.kicker}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#123B68] leading-[1.12] tracking-tight text-balance mb-5">
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mb-8">
                {t.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-5">
                <button
                  type="button"
                  onClick={() => onNavigate('organs')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white font-semibold text-sm sm:text-base transition-colors shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B68]"
                >
                  <span>{t.hero.exploreCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={NOTTO_PLEDGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-[#123B68] border border-[#123B68]/25 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2878C8]"
                >
                  <span>{t.hero.becomeDonorCta}</span>
                  <ExternalLink className="w-4 h-4 text-[#20A89A]" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-600">
                {t.hero.redirectNotice}
              </p>
            </div>

            <div className="lg:col-span-5 flex items-stretch">
              <div className="w-full rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-sm flex items-center justify-center">
                <ResilientImage
                  src={`${import.meta.env.BASE_URL}src/assets/images/hero_organ_silhouette_1796322606676.jpg`}
                  alt="Medical illustration of human silhouette showing heart, lungs, liver, kidneys, and interconnected life-lines"
                  fallbackTitle="LIFE LINK Human Organ Awareness Illustration"
                  className="w-full h-full object-cover min-h-[280px] lg:min-h-[380px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. "Did You Know?" Rotating Educational Fact Strip */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#20A89A]/12 text-[#20A89A] shrink-0">
              <Lightbulb className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-xs font-semibold text-[#20A89A] mr-2">
                {t.home.didYouKnowLabel}
              </span>
              <span className="text-sm text-slate-700 leading-relaxed">
                {DID_YOU_KNOW_FACTS[factIndex][language]}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={cycleFact}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#123B68] bg-[#F2F7FC] hover:bg-[#E2EEF9] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.home.nextFactLabel}</span>
          </button>
        </div>
      </section>

      {/* 3. Why Organ Donation Matters (Editorial Visual Split) */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.home.whyMattersTitle}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
              {t.home.whyMattersBody}
            </p>
            <ul className="space-y-3 mb-7">
              {t.home.whyMattersPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#20A89A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('awareness')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F2F7FC] hover:bg-[#E2EEF9] text-[#123B68] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.home.overviewCards[0].actionLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#2878C8]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
              <ResilientImage
                src={`${import.meta.env.BASE_URL}src/assets/images/home_living_hope_1796323736784.jpg`}
                alt="Warm illustration of a smiling young woman and her family outdoors symbolizing renewed health and hope"
                fallbackTitle="Hope & Restored Life"
                className="w-full h-full object-cover min-h-[280px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Four Illustrated Educational Pillar Cards */}
      <section className="py-14 lg:py-20 bg-[#F2F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight text-balance mb-2.5">
              {t.home.pillarsTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.home.pillarsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.overviewCards.map((card) => {
              const Icon = cardIcons[card.id];
              const media = cardImages[card.id];
              return (
                <article
                  key={card.id}
                  className="group rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#2878C8]/50 hover:shadow-md"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-[#F2F7FC] border-b border-slate-100 overflow-hidden">
                      <ResilientImage
                        src={media.src}
                        alt={media.alt}
                        fallbackTitle={card.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6 pb-4">
                      <div className="flex items-center gap-2.5 mb-2.5">
                        <Icon className="w-4 h-4 text-[#20A89A] shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-lg font-semibold text-[#123B68]">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(card.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2878C8] hover:text-[#123B68] transition-colors cursor-pointer"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Donation Pathways & Interactive Anatomy Spotlight */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
              <ResilientImage
                src={`${import.meta.env.BASE_URL}src/assets/images/home_tissue_mosaic_1796323737684.jpg`}
                alt="Anatomical illustration connecting heart, lungs, liver, kidneys, and eye cornea"
                fallbackTitle="Interactive Organ & Tissue Explorer"
                className="w-full h-full object-cover min-h-[240px]"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#20A89A] mb-2">
                <Stethoscope className="w-4 h-4" aria-hidden="true" />
                <span>{t.nav.organs}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight text-balance mb-3">
                {t.home.anatomyPreviewTitle}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                {t.home.anatomyPreviewBody}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('organs')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.home.anatomyPreviewBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80">
            <div className="max-w-2xl mb-8">
              <h2 className="font-display text-2xl font-bold text-[#123B68] mb-2">
                {t.home.pathwaysTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {t.home.pathwaysSubtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.home.pathways.map((pathway, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#20A89A] block mb-2">
                      0{idx + 1}. {pathway.organsList}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#123B68] mb-2">
                      {pathway.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pathway.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Verified Educational Perspective (Animated Counters with Sources) */}
      <section className="py-14 lg:py-20 bg-[#F2F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight text-balance mb-3">
              {t.home.impactTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t.home.impactSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.impactFigures.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-4xl font-bold text-[#123B68] mb-2">
                    <AnimatedCounter end={item.numericEnd} suffix={item.suffix} />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#20A89A] mb-2">
                    {item.label}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.detail}
                  </p>
                </div>
                <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                  {item.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Family Awareness Campaign & Quiz Gateway Split */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[#F2F7FC] border border-slate-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 bg-white">
              <ResilientImage
                src={`${import.meta.env.BASE_URL}src/assets/images/awareness_family_talk_1796322608203.jpg`}
                alt="Multi-generational family discussing organ donation wishes together"
                fallbackTitle="Family Conversation"
                className="w-full h-full object-cover min-h-[220px]"
              />
            </div>
            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#123B68] mb-3">
                  {t.home.campaignBannerTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                  {t.home.campaignBannerText}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#20A89A] hover:bg-[#198e82] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.nav.awareness}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('resources')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-[#123B68] border border-slate-300 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.nav.resources}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#E65B64]/10 text-[#E65B64] flex items-center justify-center mb-4">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#123B68] mb-2.5">
                {t.home.quizBannerTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {t.home.quizBannerDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.home.quizBannerBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('faqs')}
                className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#F2F7FC] hover:bg-[#E2EEF9] text-[#123B68] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.home.faqQuickBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Motivational Banner */}
      <section className="relative overflow-hidden bg-[#123B68] text-white">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <ResilientImage
            src={`${import.meta.env.BASE_URL}src/assets/images/legacy_hope_banner_1796322607406.jpg`}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance mb-4">
            {t.home.motivationalQuote}
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            {t.home.motivationalSub}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={NOTTO_PLEDGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#20A89A] hover:bg-[#198e82] text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.nav.becomeDonor}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('myths')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{t.nav.myths}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
