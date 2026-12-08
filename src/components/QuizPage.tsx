import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { Language } from '../types';
import { QUIZ_QUESTIONS } from '../data/faqsAndQuizData';
import { UI_TEXT } from '../data/translations';

interface QuizPageProps {
  language: Language;
}

export const QuizPage: React.FC<QuizPageProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUIZ_QUESTIONS.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentIndex];
  const total = QUIZ_QUESTIONS.length;

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const handlePrevious = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleNextOrFinish = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetake = () => {
    setAnswers(Array(total).fill(null));
    setCurrentIndex(0);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const score = answers.reduce<number>((acc, ans, idx) => {
    return ans === QUIZ_QUESTIONS[idx].correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F2F7FC] border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#123B68] tracking-tight text-balance mb-3">
            {t.quiz.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.quiz.subtitle}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {!submitted ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#123B68] mb-2 tabular-nums">
                  <span>
                    {t.quiz.questionProgress} {currentIndex + 1} / {total}
                  </span>
                  <span className="text-[#20A89A]">
                    {Math.round(((currentIndex + 1) / total) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F2F7FC] overflow-hidden">
                  <div
                    className="h-full bg-[#20A89A] transition-all duration-200"
                    style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#123B68] leading-snug mb-6">
                {currentQ.question[language]}
              </h2>

              {/* 4 Options */}
              <div className="space-y-3 mb-8" role="radiogroup" aria-label={currentQ.question[language]}>
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-center gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'border-[#123B68] bg-[#F2F7FC] text-[#123B68] font-semibold ring-1 ring-[#123B68]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#2878C8]/60 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isSelected
                            ? 'bg-[#123B68] text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-sm sm:text-base">{opt[language]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.quiz.previousBtn}</span>
                </button>

                {selectedOption === null && (
                  <span className="text-xs text-slate-500">
                    {t.quiz.selectOptionHint}
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleNextOrFinish}
                  disabled={selectedOption === null}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#123B68] hover:bg-[#2878C8] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex === total - 1 ? t.quiz.finishBtn : t.quiz.nextBtn}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Score Summary */}
              <div className="rounded-2xl bg-[#123B68] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="text-sm font-semibold text-[#5EEAD4] mb-1">
                    {t.quiz.scoreHeading}
                  </p>
                  <div className="font-display text-4xl sm:text-5xl font-bold tabular-nums mb-2">
                    {score} / {total}
                  </div>
                  <p className="text-sm sm:text-base text-slate-200">
                    {t.quiz.scoreSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#20A89A] hover:bg-[#198e82] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t.quiz.retakeBtn}</span>
                </button>
              </div>

              {/* All 10 Explanations Review */}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#123B68] mb-5">
                  {t.quiz.reviewHeading}
                </h2>
                <div className="space-y-4">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const userAns = answers[idx];
                    const isCorrect = userAns === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 bg-white p-6"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          {isCorrect ? (
                            <CheckCircle2
                              className="w-5 h-5 text-[#20A89A] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="w-5 h-5 text-[#E65B64] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <h3 className="font-display text-base sm:text-lg font-semibold text-[#123B68]">
                            {idx + 1}. {q.question[language]}
                          </h3>
                        </div>

                        <div className="pl-8 space-y-2 text-sm">
                          {userAns !== null && !isCorrect && (
                            <p className="text-[#E65B64]">
                              <strong>{t.quiz.yourAnswer}: </strong>
                              {q.options[userAns][language]}
                            </p>
                          )}
                          <p className="text-[#20A89A] font-medium">
                            <strong>{t.quiz.correctAnswer}: </strong>
                            {q.options[q.correctIndex][language]}
                          </p>
                          <p className="text-slate-600 leading-relaxed pt-1">
                            {q.explanation[language]}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
