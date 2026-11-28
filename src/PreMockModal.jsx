import React, { useState, useEffect } from 'react';
import {
  Sparkles, X, CheckCircle2, XCircle, ChevronRight,
  ChevronLeft, RotateCcw, Award, Target, ArrowRight,
  Layers, Clock
} from 'lucide-react';

// Pulls 3 real blueprint questions from each core category (12 questions total)
const DIAGNOSTIC_TRACKS = [
  {
    category: 'Claude & AI',
    badgeClass: 'bg-orange-50 text-orange-800 border-orange-200',
    barClass: 'bg-orange-500',
    examIds: ['ccdv-f', 'cca-f'],
    recommendedCertId: 'ccdv-f',
    perCategory: 3,
  },
  {
    category: 'AWS Cloud',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    barClass: 'bg-amber-500',
    examIds: ['saa-c03', 'dva-c03', 'aif-c01'],
    recommendedCertId: 'saa-c03',
    perCategory: 3,
  },
  {
    category: 'Google & Azure Cloud',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    barClass: 'bg-sky-600',
    examIds: ['gcp-ace', 'az-900'],
    recommendedCertId: 'gcp-ace',
    perCategory: 3,
  },
  {
    category: 'Security & Copilot',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
    barClass: 'bg-rose-600',
    examIds: ['sy0-701', 'gh-300'],
    recommendedCertId: 'sy0-701',
    perCategory: 3,
  },
];

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function PreMockModal({ isOpen, onClose, catalog, onSelectCert }) {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const buildDiagnostic = async () => {
    setLoading(true);
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);

    try {
      const uniqueIds = Array.from(
        new Set(DIAGNOSTIC_TRACKS.flatMap((t) => t.examIds))
      );

      const bankEntries = await Promise.all(
        uniqueIds.map(async (id) => {
          try {
            const res = await fetch(`/data/${id}.json`);
            if (!res.ok) return [id, []];
            const data = await res.json();
            return [id, Array.isArray(data.questions) ? data.questions : []];
          } catch {
            return [id, []];
          }
        })
      );

      const bankMap = Object.fromEntries(bankEntries);
      const assembled = [];

      DIAGNOSTIC_TRACKS.forEach((track) => {
        const pool = track.examIds.flatMap((id) =>
          (bankMap[id] || []).map((q) => ({
            ...q,
            _diagCategory: track.category,
            _badgeClass: track.badgeClass,
            _examId: id,
          }))
        );
        const picked = shuffle(pool).slice(0, track.perCategory);
        assembled.push(...picked);
      });

      setQuestions(assembled);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      buildDiagnostic();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const activeQ = questions[currentIndex];
  const userChoice = activeQ ? answers[activeQ.id] : undefined;
  const isAnswered = userChoice !== undefined;
  const answeredCount = Object.keys(answers).length;

  const handleChoose = (optId) => {
    if (!activeQ || isAnswered) return;
    setAnswers((prev) => ({ ...prev, [activeQ.id]: optId }));
  };

  const computeSummary = () => {
    let totalCorrect = 0;
    const byCategory = DIAGNOSTIC_TRACKS.map((track) => {
      const catQs = questions.filter((q) => q._diagCategory === track.category);
      const correct = catQs.filter(
        (q) => answers[q.id] && q.correctAnswers.includes(answers[q.id])
      ).length;
      totalCorrect += correct;
      const pct = catQs.length ? Math.round((correct / catQs.length) * 100) : 0;
      return {
        ...track,
        total: catQs.length,
        correct,
        pct,
      };
    });

    const overallPct = questions.length
      ? Math.round((totalCorrect / questions.length) * 100)
      : 0;

    // Recommend lowest-scoring category's flagship cert to strengthen weak spots first
    const sortedByWeakest = [...byCategory].sort((a, b) => a.pct - b.pct);
    const focusTrack = sortedByWeakest[0] || DIAGNOSTIC_TRACKS[0];
    const recommendedCert =
      catalog.find((c) => c.id === focusTrack.recommendedCertId) || catalog[0];

    return { totalCorrect, total: questions.length, overallPct, byCategory, focusTrack, recommendedCert };
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl my-auto">
        {/* Top Diagnostic Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-400 text-emerald-950 p-1.5 rounded-xl">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-white leading-tight">
                Pre-Mock Knowledge Diagnostic
              </h2>
              <p className="text-[11px] text-emerald-200">
                3 scenario questions per category • Baseline readiness check
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Pre-Mock Diagnostic"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {loading ? (
          <div className="p-10 text-center space-y-2">
            <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-semibold text-slate-700">
              Assembling 3 questions from each certification track...
            </p>
          </div>
        ) : questions.length === 0 ? (
          <div className="p-8 text-center space-y-3 text-xs text-slate-600">
            <p>Unable to load diagnostic questions right now.</p>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold"
            >
              Close
            </button>
          </div>
        ) : finished ? (
          (() => {
            const summary = computeSummary();
            return (
              <div className="p-5 sm:p-6 space-y-5">
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-800 text-white mb-1.5">
                      Diagnostic Complete
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      Baseline Score: {summary.overallPct}% ({summary.totalCorrect}/{summary.total})
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Here is how you scored across all 4 core certification categories.
                    </p>
                  </div>

                  <button
                    onClick={buildDiagnostic}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-2xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retake New Mix
                  </button>
                </div>

                {/* Per-Category Knowledge Breakdown */}
                <div className="grid sm:grid-cols-2 gap-3">
                  {summary.byCategory.map((cat) => (
                    <div
                      key={cat.category}
                      className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${cat.badgeClass}`}
                        >
                          {cat.category}
                        </span>
                        <span className="text-xs font-extrabold text-slate-900">
                          {cat.correct}/{cat.total} ({cat.pct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${cat.barClass}`}
                          style={{ width: `${cat.pct}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {cat.pct >= 67
                          ? 'Strong foundation — ready for timed mock exams.'
                          : 'Growth opportunity — review Study Postcards & practice drills.'}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Personalized Next Step Callout */}
                {summary.recommendedCert && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                        <Target className="w-3.5 h-3.5 text-amber-700" /> Recommended Focus Track
                      </span>
                      <p className="text-sm font-bold text-slate-900">
                        {summary.recommendedCert.title} ({summary.recommendedCert.code})
                      </p>
                      <p className="text-xs text-slate-600">
                        Start with a 10-question targeted practice drill in {summary.focusTrack.category}.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onClose();
                        onSelectCert(summary.recommendedCert);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
                    >
                      Open {summary.recommendedCert.code} Blueprint <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })()
        ) : (
          <div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-100 h-1.5">
              <div
                className="bg-emerald-600 h-full transition-all"
                style={{
                  width: `${Math.round(((currentIndex + 1) / questions.length) * 100)}%`,
                }}
              />
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {/* Top Question Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-900">
                    Question {currentIndex + 1} of {questions.length}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${activeQ._badgeClass}`}
                  >
                    {activeQ._diagCategory}
                  </span>
                </div>

                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" /> ~3 min baseline check
                </span>
              </div>

              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                {activeQ.question}
              </p>

              {/* Options */}
              <div className="space-y-2.5">
                {activeQ.options.map((opt) => {
                  const isSelected = userChoice === opt.id;
                  const isCorrect = activeQ.correctAnswers.includes(opt.id);

                  let cardStyle =
                    'border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 bg-white';
                  if (isAnswered) {
                    if (isCorrect) {
                      cardStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                    } else if (isSelected) {
                      cardStyle = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      cardStyle = 'border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleChoose(opt.id)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition flex items-start gap-3 ${cardStyle}`}
                    >
                      <span className="font-bold shrink-0 mt-0.5">{opt.id}.</span>
                      <span className="flex-1">{opt.text}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation */}
              {isAnswered && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs space-y-1">
                  <p className="font-bold text-emerald-800">
                    Correct Answer: {activeQ.correctAnswers.join(', ')}
                  </p>
                  <p className="text-slate-700 leading-relaxed">{activeQ.explanation}</p>
                </div>
              )}

              {/* Footer Controls */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => i - 1)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>

                <span className="text-[11px] text-slate-500">
                  {answeredCount} / {questions.length} answered
                </span>

                {currentIndex < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIndex((i) => i + 1)}
                    className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setFinished(true)}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold flex items-center gap-1 shadow-2xs"
                  >
                    View Diagnostic Results <Award className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
