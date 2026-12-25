import { useState } from 'react';
import { BarChart3, CheckCircle2 } from 'lucide-react';

const SCORE_BUCKETS = ['<60%', '60-74%', '75-84%', '85%+'];

function bucketFromPct(pct) {
  if (typeof pct !== 'number' || !Number.isFinite(pct)) return '';
  if (pct < 60) return '<60%';
  if (pct < 75) return '60-74%';
  if (pct < 85) return '75-84%';
  return '85%+';
}

export default function CalibrationPulse({
  catalog = [],
  defaultExamSlug = '',
  defaultScorePct = null,
}) {
  const [examSlug, setExamSlug] = useState(defaultExamSlug);
  const [outcome, setOutcome] = useState(null); // 'passed' | 'studying'
  const [scoreBucket, setScoreBucket] = useState(() => bucketFromPct(defaultScorePct));
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (selectedOutcome) => {
    setOutcome(selectedOutcome);
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/calibration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exam: examSlug || defaultExamSlug,
          outcome: selectedOutcome,
          scoreBucket: scoreBucket || 'none',
        }),
      });
      if (!res.ok) throw new Error('Unable to record check-in right now.');
      setSubmitted(true);
    } catch {
      setError('Could not save right now — please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="w-full max-w-full min-w-0 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/60 px-3.5 py-3 text-xs text-emerald-900 dark:text-emerald-100 flex items-start gap-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
        <p className="leading-snug break-words">
          Thanks for contributing! Your anonymous check-in helps calibrate readiness benchmarks on{' '}
          <a href="/methodology/" className="font-bold underline">
            /methodology/
          </a>
          . No personal data was stored.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-full min-w-0 rounded-xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#081711] p-3.5 space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-bold text-stone-800 dark:text-emerald-100">
          <BarChart3 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
          Did You Pass? (Anonymous Calibration Pulse)
        </span>
        <span className="text-[10px] font-mono text-stone-500 dark:text-emerald-300/70">
          Optional • Zero PII
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-2">
        <select
          value={examSlug}
          onChange={(e) => setExamSlug(e.target.value)}
          aria-label="Certification exam track"
          className="w-full min-w-0 rounded-lg border border-stone-300 dark:border-emerald-800 bg-stone-50 dark:bg-[#0B1F17] px-2.5 py-1.5 text-xs text-stone-800 dark:text-emerald-50"
        >
          {catalog.length > 0 ? (
            catalog.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.provider}
              </option>
            ))
          ) : (
            <option value={defaultExamSlug}>{defaultExamSlug.toUpperCase()}</option>
          )}
        </select>

        <select
          value={scoreBucket}
          onChange={(e) => setScoreBucket(e.target.value)}
          aria-label="Optional mock score range"
          className="w-full min-w-0 rounded-lg border border-stone-300 dark:border-emerald-800 bg-stone-50 dark:bg-[#0B1F17] px-2.5 py-1.5 text-xs text-stone-800 dark:text-emerald-50"
        >
          <option value="">Mock score range (optional)</option>
          {SCORE_BUCKETS.map((b) => (
            <option key={b} value={b}>
              {b.replace('-', '–')}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={submitting}
          onClick={() => handleSubmit('passed')}
          className={`flex-1 min-w-[140px] rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer disabled:opacity-60 ${
            outcome === 'passed'
              ? 'bg-emerald-800 text-white'
              : 'bg-emerald-700 hover:bg-emerald-800 text-white'
          }`}
        >
          Passed Real Exam
        </button>
        <button
          type="button"
          disabled={submitting}
          onClick={() => handleSubmit('studying')}
          className="flex-1 min-w-[140px] rounded-lg border border-stone-300 dark:border-emerald-700 bg-stone-50 dark:bg-[#0B1F17] hover:bg-stone-100 dark:hover:bg-emerald-950 px-3 py-2 text-xs font-bold text-stone-700 dark:text-emerald-100 transition cursor-pointer disabled:opacity-60"
        >
          Still Studying
        </button>
      </div>

      {error && <p className="text-[11px] text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}
