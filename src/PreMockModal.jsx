import { useState, useEffect } from 'react';
import {
  Sparkles, X, CheckCircle2, XCircle, ChevronRight,
  ChevronLeft, RotateCcw, Award, Target, ArrowRight,
  Layers, PlayCircle, ArrowLeft
} from 'lucide-react';

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Picks 10 domain-weighted questions from the selected certification's bank
function buildTenQuestionDiagnostic(bank, cert) {
  const targetCount = Math.min(10, bank.length);
  if (targetCount === 0) return [];

  if (!cert?.domains?.length || bank.length <= targetCount) {
    return shuffle(bank).slice(0, targetCount);
  }

  const picked = [];
  const usedIds = new Set();

  cert.domains.forEach((dom) => {
    const domShare = Math.max(1, Math.round((dom.weight / 100) * targetCount));
    const pool = shuffle(bank.filter((q) => q.domain === dom.name));
    for (const q of pool.slice(0, domShare)) {
      if (picked.length < targetCount && !usedIds.has(q.id)) {
        picked.push(q);
        usedIds.add(q.id);
      }
    }
  });

  if (picked.length < targetCount) {
    const remaining = shuffle(bank.filter((q) => !usedIds.has(q.id)));
    picked.push(...remaining.slice(0, targetCount - picked.length));
  }

  return shuffle(picked.slice(0, targetCount));
}

function getProviderPill(provider) {
  switch (provider) {
    case 'Anthropic':
      return 'bg-orange-100 text-orange-900 border-orange-200';
    case 'Salesforce':
      return 'bg-cyan-100 text-cyan-900 border-cyan-200';
    case 'Databricks':
      return 'bg-red-100 text-red-900 border-red-200';
    case 'AWS':
      return 'bg-amber-100 text-amber-950 border-amber-200';
    case 'Google Cloud':
      return 'bg-sky-100 text-sky-900 border-sky-200';
    case 'Microsoft Azure':
      return 'bg-indigo-100 text-indigo-900 border-indigo-200';
    case 'GitHub':
      return 'bg-slate-200 text-slate-900 border-slate-300';
    case 'CompTIA':
      return 'bg-rose-100 text-rose-900 border-rose-200';
    default:
      return 'bg-emerald-100 text-emerald-900 border-emerald-200';
  }
}

export default function PreMockModal({ isOpen, onClose, catalog, onSelectCert, onOpenGuides }) {
  const [step, setStep] = useState('select'); // 'select' | 'quiz' | 'result'
  const [chosenCert, setChosenCert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (isOpen) {
      setStep('select');
      setChosenCert(null);
      setQuestions([]);
      setCurrentIndex(0);
      setAnswers({});
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const startCertDiagnostic = async (cert) => {
    setChosenCert(cert);
    setLoading(true);
    setCurrentIndex(0);
    setAnswers({});

    try {
      const res = await fetch(`/data/${cert.id}.json`);
      if (!res.ok) throw new Error('Question bank not available');
      const data = await res.json();
      const bank = Array.isArray(data.questions) ? data.questions : [];
      const selectedTen = buildTenQuestionDiagnostic(bank, cert);
      setQuestions(selectedTen);
      setStep('quiz');
    } catch {
      setQuestions([]);
      setStep('quiz');
    } finally {
      setLoading(false);
    }
  };

  const activeQ = questions[currentIndex];
  const userChoice = activeQ ? answers[activeQ.id] : undefined;
  const isAnswered = userChoice !== undefined;
  const answeredCount = Object.keys(answers).length;

  const handleChooseOption = (optId) => {
    if (!activeQ || isAnswered) return;
    setAnswers((prev) => ({ ...prev, [activeQ.id]: optId }));
  };

  const computeResults = () => {
    const total = questions.length;
    let correct = 0;
    const domainMap = {};

    if (chosenCert?.domains) {
      chosenCert.domains.forEach((d) => {
        domainMap[d.name] = { total: 0, correct: 0 };
      });
    }

    questions.forEach((q) => {
      const correctList = Array.isArray(q.correctAnswers)
        ? q.correctAnswers
        : q.answer
        ? [q.answer]
        : [];
      const right = Boolean(answers[q.id] && correctList.includes(answers[q.id]));
      if (right) correct += 1;
      if (!domainMap[q.domain]) {
        domainMap[q.domain] = { total: 0, correct: 0 };
      }
      domainMap[q.domain].total += 1;
      if (right) domainMap[q.domain].correct += 1;
    });

    const pct = total ? Math.round((correct / total) * 100) : 0;
    const domainBreakdown = Object.entries(domainMap)
      .filter(([, st]) => st.total > 0)
      .map(([name, st]) => ({
        name,
        total: st.total,
        correct: st.correct,
        pct: Math.round((st.correct / st.total) * 100),
      }));

    return { total, correct, pct, domainBreakdown };
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl my-auto text-slate-900 dark:text-emerald-50"
      >
        {/* Top Modal Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-400 text-emerald-950 p-1.5 rounded-xl">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-white leading-tight">
                {chosenCert
                  ? `Pre-Mock Test: ${chosenCert.code} (10 Questions)`
                  : 'Pre-Mock Knowledge Check (10 Questions)'}
              </h2>
              <p className="text-[11px] text-emerald-200">
                {chosenCert
                  ? `${chosenCert.title} • Domain-weighted baseline check`
                  : 'Choose your target certification to test your current exam readiness'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Pre-Mock Test"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: CHOOSE CERTIFICATE */}
        {step === 'select' && (
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  Step 1: Select the Certificate You Want to Test
                </h3>
                <p className="text-xs text-slate-600 dark:text-emerald-200/80">
                  We will pull 10 blueprint-weighted scenario questions from your chosen exam bank.
                </p>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800">
                No Sign-In Required
              </span>
            </div>

            {loading ? (
              <div className="py-10 text-center space-y-2">
                <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-semibold text-slate-700 dark:text-emerald-100">
                  Preparing your 10-question diagnostic...
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[60vh] overflow-y-auto pr-1">
                {catalog.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => startCertDiagnostic(cert)}
                    className="text-left bg-slate-50/70 dark:bg-[#081711] hover:bg-emerald-50/70 dark:hover:bg-emerald-950 border border-slate-200 dark:border-emerald-800 hover:border-emerald-500 rounded-xl p-3.5 transition flex flex-col justify-between gap-2.5 group cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${getProviderPill(
                            cert.provider
                          )}`}
                        >
                          {cert.provider} • {cert.code}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-950 dark:group-hover:text-emerald-300 leading-snug">
                        {cert.title}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 dark:border-emerald-900 flex items-center justify-between text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                      <span>10-Q Pre-Mock</span>
                      <span className="inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                        Start <PlayCircle className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STEP 2: 10-QUESTION DIAGNOSTIC QUIZ */}
        {step === 'quiz' && (
          <div>
            {questions.length === 0 ? (
              <div className="p-8 text-center space-y-3 text-xs text-slate-600">
                <p>No questions found for {chosenCert?.code}. Please choose another certificate.</p>
                <button
                  onClick={() => setStep('select')}
                  className="px-4 py-2 rounded-xl bg-emerald-800 text-white font-bold"
                >
                  Choose Another Certificate
                </button>
              </div>
            ) : (
              <>
                <div className="w-full bg-slate-100 h-1.5">
                  <div
                    className="bg-emerald-600 h-full transition-all"
                    style={{
                      width: `${Math.round(((currentIndex + 1) / questions.length) * 100)}%`,
                    }}
                  />
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setStep('select')}
                        className="text-slate-500 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-white font-semibold inline-flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Change Cert
                      </button>
                      <span className="text-slate-300 dark:text-emerald-800">|</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        Question {currentIndex + 1} of {questions.length}
                      </span>
                    </div>

                    <span className="text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded">
                      {activeQ.domain}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                    {activeQ.question}
                  </p>

                  <div className="space-y-2.5">
                    {(Array.isArray(activeQ.options) ? activeQ.options : []).map((opt, optIdx) => {
                      const isObj = opt && typeof opt === 'object';
                      const optId = isObj && opt.id ? String(opt.id) : String.fromCharCode(65 + optIdx);
                      const optText = isObj
                        ? String(opt.text ?? opt.label ?? opt.value ?? '')
                        : String(opt ?? '');
                      const correctList = Array.isArray(activeQ.correctAnswers)
                        ? activeQ.correctAnswers
                        : activeQ.answer
                        ? [activeQ.answer]
                        : [];
                      const isSelected = userChoice === optId;
                      const isCorrect = correctList.includes(optId);

                      let cardStyle =
                        'border-slate-200 dark:border-emerald-800 hover:border-emerald-500 hover:bg-emerald-50/40 dark:hover:bg-emerald-950 bg-white dark:bg-[#081711] dark:text-emerald-50';
                      if (isAnswered) {
                        if (isCorrect) {
                          cardStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-100';
                        } else if (isSelected) {
                          cardStyle = 'border-rose-400 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
                        } else {
                          cardStyle = 'border-slate-200 dark:border-emerald-900 opacity-60 dark:bg-[#081711] dark:text-emerald-200';
                        }
                      }

                      return (
                        <button
                          key={optId}
                          onClick={() => handleChooseOption(optId)}
                          className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition flex items-start gap-3 ${cardStyle}`}
                        >
                          <span className="font-bold shrink-0 mt-0.5">{optId}.</span>
                          <span className="flex-1">{optText}</span>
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

                  {isAnswered && (
                    <div className="bg-slate-50 dark:bg-[#081711] border border-slate-200 dark:border-emerald-800 rounded-xl p-3.5 text-xs space-y-1">
                      <p className="font-bold text-emerald-800 dark:text-emerald-300">
                        Correct Answer:{' '}
                        {(Array.isArray(activeQ.correctAnswers)
                          ? activeQ.correctAnswers
                          : activeQ.answer
                          ? [activeQ.answer]
                          : []
                        ).join(', ')}
                      </p>
                      <p className="text-slate-700 dark:text-emerald-100/90 leading-relaxed">{activeQ.explanation}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-emerald-900">
                    <button
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((i) => i - 1)}
                      className="px-3 py-2 rounded-xl border border-slate-200 dark:border-emerald-800 text-xs font-semibold text-slate-700 dark:text-emerald-100 hover:bg-slate-50 dark:hover:bg-emerald-950 disabled:opacity-40 flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>

                    <span className="text-[11px] text-slate-500 dark:text-emerald-200/70">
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
                        onClick={() => setStep('result')}
                        className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold flex items-center gap-1 shadow-2xs"
                      >
                        See {chosenCert?.code} Baseline <Award className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 3: CERTIFICATE BASELINE REPORT */}
        {step === 'result' && chosenCert && (() => {
          const summary = computeResults();
          const readyForMock = summary.pct >= 70;

          return (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-1.5 ${
                      readyForMock
                        ? 'bg-emerald-800 text-white'
                        : 'bg-amber-200 text-amber-950'
                    }`}
                  >
                    {readyForMock ? 'Strong Baseline Readiness' : 'Needs Targeted Domain Review'}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {chosenCert.code} Baseline: {summary.pct}% ({summary.correct}/{summary.total})
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {readyForMock
                      ? `You are off to a solid start on ${chosenCert.title}. Try a full timed mock sitting next.`
                      : `Review the Study Postcards for ${chosenCert.code} and drill your weaker domains below.`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startCertDiagnostic(chosenCert)}
                    className="px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retry 10 Qs
                  </button>
                  <button
                    onClick={() => setStep('select')}
                    className="px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800"
                  >
                    Test Another Cert
                  </button>
                </div>
              </div>

              {/* Domain Breakdown for Selected Cert */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-700" /> {chosenCert.code} Domain Breakdown
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {summary.domainBreakdown.map((dom) => (
                    <div
                      key={dom.name}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 truncate">{dom.name}</span>
                        <span className="font-extrabold text-slate-900 shrink-0">
                          {dom.correct}/{dom.total} ({dom.pct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            dom.pct >= 70 ? 'bg-emerald-600' : 'bg-amber-500'
                          }`}
                          style={{ width: `${dom.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-amber-700" /> Ready for Full Practice?
                  </span>
                  <p className="text-xs text-slate-700">
                    Open <strong>{chosenCert.title}</strong> to drill specific domains or sit a full {chosenCert.examQuestionCount}-question timed mock exam.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {typeof onOpenGuides === 'function' && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenGuides(chosenCert.id);
                      }}
                      className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B1F17] border border-amber-300 dark:border-emerald-700 hover:bg-amber-100 dark:hover:bg-emerald-950 text-amber-950 dark:text-emerald-100 text-xs font-bold transition"
                    >
                      1-Min Cheat Sheet
                    </button>
                  )}
                  <button
                    onClick={() => {
                      onClose();
                      onSelectCert(chosenCert);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
                  >
                    Open {chosenCert.code} Blueprint <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
