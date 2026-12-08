import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, Send } from 'lucide-react';
import { FeedbackSubmission, Language } from '../types';
import { UI_TEXT } from '../data/translations';

interface ContactPageProps {
  language: Language;
}

const STORAGE_KEY = 'lifelink_demo_feedback_v1';

export const ContactPage: React.FC<ContactPageProps> = ({ language }) => {
  const t = UI_TEXT[language];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(t.contact.categories[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [recentSubmissions, setRecentSubmissions] = useState<FeedbackSubmission[]>([]);

  useEffect(() => {
    setCategory(t.contact.categories[0]);
  }, [language, t.contact.categories]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as FeedbackSubmission[];
        if (Array.isArray(parsed)) {
          setRecentSubmissions(parsed);
        }
      }
    } catch {
      // Ignore storage parsing issues
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(t.contact.validationEmail);
      return;
    }

    if (message.trim().length < 10) {
      setError(t.contact.validationMessage);
      return;
    }

    const entry: FeedbackSubmission = {
      id: `${Date.now()}`,
      name: name.trim() || (language === 'en' ? 'Anonymous Visitor' : 'गुमनाम आगंतुक'),
      email: trimmedEmail,
      category,
      message: message.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    const updated = [entry, ...recentSubmissions].slice(0, 5);
    setRecentSubmissions(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore localStorage quota errors
    }

    setSubmittedSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-3">
            {t.contact.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Local Demo Mode & Privacy Notices */}
          <div className="rounded-xl bg-[#F2F7FC] border border-[#2878C8]/25 p-4 sm:p-5 flex items-start gap-3 text-sm text-[#123B68]">
            <Info className="w-5 h-5 text-[#2878C8] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{t.contact.demoModeNotice}</p>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 sm:p-5 flex items-start gap-3 text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{t.contact.privacyWarning}</p>
          </div>

          {/* Feedback Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {submittedSuccess ? (
              <div className="py-6 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-12 h-12 text-[#20A89A] mx-auto mb-3"
                  aria-hidden="true"
                />
                <h2 className="font-display text-xl font-bold text-[#123B68] mb-2">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {t.contact.successDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedSuccess(false)}
                  className="px-5 py-2.5 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.contact.sendAnotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg bg-[#E65B64]/10 border border-[#E65B64]/30 p-3.5 text-sm text-[#9B1C24] font-medium"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-sm font-semibold text-[#123B68] mb-1.5"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#123B68] focus:outline-none focus:ring-2 focus:ring-[#2878C8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="feedback-email"
                      className="block text-sm font-semibold text-[#123B68] mb-1.5"
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="feedback-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#123B68] focus:outline-none focus:ring-2 focus:ring-[#2878C8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="feedback-category"
                    className="block text-sm font-semibold text-[#123B68] mb-1.5"
                  >
                    {t.contact.categoryLabel}
                  </label>
                  <select
                    id="feedback-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#123B68] bg-white focus:outline-none focus:ring-2 focus:ring-[#2878C8]"
                  >
                    {t.contact.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="feedback-message"
                    className="block text-sm font-semibold text-[#123B68] mb-1.5"
                  >
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    id="feedback-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm text-[#123B68] focus:outline-none focus:ring-2 focus:ring-[#2878C8]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Local Demo History */}
          {recentSubmissions.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-6">
              <h3 className="font-display text-sm font-bold text-[#123B68] mb-4">
                {t.contact.recentDemoTitle}
              </h3>
              <div className="space-y-3">
                {recentSubmissions.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg bg-white border border-slate-200 p-4 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-[#123B68]">{item.name}</span>
                      <span className="text-xs text-slate-500">
                        {item.category} · {item.submittedAt}
                      </span>
                    </div>
                    <p className="text-slate-600">{item.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
