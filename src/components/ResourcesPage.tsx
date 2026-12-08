import React, { useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  Check,
  Download,
  ExternalLink,
  Info,
  Printer,
  Share2,
} from 'lucide-react';
import { Language, PageId } from '../types';
import { GLOSSARY_TERMS, PROCESS_STEPS } from '../data/faqsAndQuizData';
import { NOTTO_INFO_URL, NOTTO_PLEDGE_URL, UI_TEXT } from '../data/translations';

interface ResourcesPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ language, onNavigate }) => {
  const t = UI_TEXT[language];
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadBrochure = () => {
    const stepsHtml = PROCESS_STEPS.map(
      (s) =>
        `<li><strong>${s.stepNumber}. ${s.title[language]}</strong><br/>${s.description[language]}</li>`
    ).join('');

    const htmlContent = `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8" />
  <title>LIFE LINK - Organ Donation Awareness Brochure</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #102A43; max-width: 780px; margin: 36px auto; padding: 0 20px; line-height: 1.6; }
    h1 { color: #123B68; margin-bottom: 4px; }
    .tagline { color: #20A89A; font-weight: 600; margin-top: 0; }
    .box { background: #F2F7FC; border: 1px solid #CBD5E1; border-radius: 10px; padding: 16px 20px; margin: 20px 0; }
    h2 { color: #123B68; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-top: 28px; }
    li { margin-bottom: 10px; }
    .disclaimer { font-size: 13px; color: #475569; margin-top: 32px; padding-top: 16px; border-top: 1px solid #CBD5E1; }
  </style>
</head>
<body>
  <h1>LIFE LINK</h1>
  <p class="tagline">${t.tagline}</p>
  <div class="box">
    <strong>${t.awareness.whatIsTitle}</strong>
    <p>${t.awareness.whatIsBody}</p>
  </div>
  <h2>${t.process.title}</h2>
  <ol>${stepsHtml}</ol>
  <h2>${t.resources.officialLinksTitle}</h2>
  <ul>
    <li>Official NOTTO Pledge Registration: <a href="${NOTTO_PLEDGE_URL}">${NOTTO_PLEDGE_URL}</a></li>
    <li>Official NOTTO Website: <a href="${NOTTO_INFO_URL}">${NOTTO_INFO_URL}</a></li>
  </ul>
  <p class="disclaimer">${t.footer.disclaimer}</p>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `life-link-awareness-brochure-${language}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'LIFE LINK – Organ Donation Awareness Portal',
      text: `${t.tagline} Explore verified organ donation education and official NOTTO links.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy if dismissed
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 3000);
    } catch {
      setCopiedNotice(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="no-print bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-4">
              {t.resources.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {t.resources.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Independence Notice */}
      <section className="no-print pt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-xl bg-[#F2F7FC] border border-[#2878C8]/25 p-5 flex items-start gap-3.5 text-[#123B68]">
            <Info className="w-5 h-5 text-[#2878C8] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed font-medium">
              {t.resources.nonAffiliationNotice}
            </p>
          </div>
        </div>
      </section>

      {/* Official Links */}
      <section className="no-print py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-[#123B68] mb-6">
            {t.resources.officialLinksTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.resources.links.map((item, idx) => (
              <article
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-[#2878C8]/50 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-[#20A89A] mb-2">
                    {item.org} · {t.resources.openNewTab}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#123B68] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{item.cta}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Printable & Downloadable Brochure + Share */}
      <section className="no-print py-10 bg-[#F2F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#123B68] mb-2">
                {t.resources.brochureTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {t.resources.brochureDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{t.resources.printBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadBrochure}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#20A89A] hover:bg-[#198e82] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.resources.downloadBtn}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#123B68] mb-2">
                {t.resources.shareTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {t.resources.shareDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-[#123B68] border border-slate-300 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedNotice ? (
                  <Check className="w-4 h-4 text-[#20A89A]" aria-hidden="true" />
                ) : (
                  <Share2 className="w-4 h-4 text-[#2878C8]" aria-hidden="true" />
                )}
                <span>{copiedNotice ? t.resources.copiedNotice : t.resources.shareBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2878C8] hover:text-[#123B68] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.nav.contact}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Organ Donation Terminology Glossary */}
      <section className="no-print py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2.5 mb-2">
            <BookMarked className="w-6 h-6 text-[#20A89A]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#123B68]">
              {t.resources.glossaryTitle}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 mb-8">
            {t.resources.glossarySubtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GLOSSARY_TERMS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="font-display text-base font-bold text-[#123B68] mb-2">
                  {item.term[language]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.definition[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Print-Only Awareness Summary Sheet */}
      <section className="hidden print-only p-8 text-black">
        <h1 className="text-2xl font-bold mb-1">LIFE LINK — {t.tagline}</h1>
        <p className="text-sm mb-6">{t.resources.nonAffiliationNotice}</p>
        <h2 className="text-lg font-bold mb-2">{t.awareness.whatIsTitle}</h2>
        <p className="text-sm mb-4">{t.awareness.whatIsBody}</p>
        <h2 className="text-lg font-bold mb-2">{t.process.title}</h2>
        <ol className="list-decimal pl-5 space-y-1 text-sm mb-6">
          {PROCESS_STEPS.map((s) => (
            <li key={s.stepNumber}>
              <strong>{s.title[language]}:</strong> {s.description[language]}
            </li>
          ))}
        </ol>
        <p className="text-sm font-semibold">
          Official NOTTO Pledge Portal: {NOTTO_PLEDGE_URL} | Official Info: {NOTTO_INFO_URL}
        </p>
        <p className="text-xs mt-6 border-t pt-3">{t.footer.disclaimer}</p>
      </section>
    </div>
  );
};
