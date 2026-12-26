import { useEffect, useState } from 'react';
import { Terminal, ArrowLeft, Clock, CheckSquare, Play } from 'lucide-react';
import type { LabIndexEntry, LabSpec } from '../lib/cliEngine';
import CliSandbox from './CliSandbox';

interface LabsHubProps {
  initialSlug?: string | null;
  onSelectSlug?: (slug: string | null) => void;
  onBackHome?: () => void;
}

export default function LabsHub({ initialSlug = null, onSelectSlug, onBackHome }: LabsHubProps) {
  const [labs, setLabs] = useState<LabIndexEntry[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug);
  const [activeLab, setActiveLab] = useState<LabSpec | null>(null);
  const [loading, setLoading] = useState(true);
  const [labLoading, setLabLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch('/data/labs/index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<LabIndexEntry[]>;
      })
      .then((data) => {
        if (!cancelled) {
          setLabs(data);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) setError('Could not load CLI labs index. Please refresh.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedSlug) {
      setActiveLab(null);
      return;
    }
    let cancelled = false;
    setLabLoading(true);
    fetch(`/data/labs/${encodeURIComponent(selectedSlug)}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<LabSpec>;
      })
      .then((spec) => {
        if (!cancelled) {
          setActiveLab(spec);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActiveLab(null);
          setError(`Lab "${selectedSlug}" could not be loaded.`);
        }
      })
      .finally(() => {
        if (!cancelled) setLabLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedSlug]);

  const handleOpenLab = (slug: string | null) => {
    setSelectedSlug(slug);
    onSelectSlug?.(slug);
  };

  if (selectedSlug) {
    return (
      <div className="mx-auto w-full max-w-6xl min-w-0 space-y-5 px-3 sm:px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleOpenLab(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-emerald-800 bg-white dark:bg-[#0B1F17] px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-emerald-200 hover:bg-stone-50 dark:hover:bg-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All CLI Labs
          </button>
          <span className="text-[11px] font-mono text-stone-500 dark:text-emerald-300/80">
            Simulated · No credentials needed
          </span>
        </div>

        {labLoading ? (
          <div className="rounded-2xl border border-stone-200 dark:border-emerald-800 bg-white dark:bg-[#0B1F17] p-10 text-center text-sm text-stone-500 dark:text-emerald-200">
            Loading terminal lab...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-6 text-sm text-rose-800 dark:text-rose-200">
            {error}
          </div>
        ) : activeLab ? (
          <CliSandbox lab={activeLab} />
        ) : null}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6 px-3 sm:px-4 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-3 py-0.5 text-[11px] font-mono font-bold text-emerald-800 dark:text-emerald-300">
            Browser-Based · Free
          </div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-stone-900 dark:text-white">
            <Terminal className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0" />
            Interactive CLI Sandbox Labs
          </h1>
          <p className="text-sm text-stone-600 dark:text-emerald-100/80 max-w-2xl">
            Practice real <code className="font-mono">kubectl</code>, <code className="font-mono">aws</code>, and{' '}
            <code className="font-mono">gcloud</code> exam commands right inside your browser with live task checklists,
            flag-order-independent validation, and built-in hints.
          </p>
        </div>

        {onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="self-start shrink-0 rounded-lg border border-stone-300 dark:border-emerald-800 bg-white dark:bg-[#0B1F17] px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-emerald-200 hover:bg-stone-50 dark:hover:bg-emerald-950 cursor-pointer"
          >
            Back to Home
          </button>
        )}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-stone-200 dark:border-emerald-800 bg-white dark:bg-[#0B1F17] p-8 text-center text-sm text-stone-500 dark:text-emerald-200">
          Loading interactive CLI labs...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-6 text-sm text-rose-800 dark:text-rose-200">
          {error}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {labs.map((lab) => (
            <article
              key={lab.id}
              className="rounded-2xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#0B1F17] p-5 shadow-xs flex flex-col justify-between gap-4 min-w-0"
            >
              <div className="space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-[10px] font-mono font-bold text-emerald-800 dark:text-emerald-300">
                    {lab.vendor} • {lab.examCode}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-500 dark:text-emerald-200/70">
                    {lab.difficulty}
                  </span>
                </div>

                <h2 className="text-base font-extrabold text-stone-900 dark:text-white break-words">
                  {lab.title}
                </h2>
                <p className="text-xs text-stone-600 dark:text-emerald-100/80 leading-relaxed break-words">
                  {lab.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {lab.commandsPreview.map((cmd) => (
                    <code
                      key={cmd}
                      className="rounded bg-stone-900 text-emerald-300 px-2 py-0.5 text-[10px] font-mono break-all"
                    >
                      {cmd}
                    </code>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100 dark:border-emerald-900">
                <div className="flex items-center gap-3 text-[11px] text-stone-500 dark:text-emerald-200/75">
                  <span className="inline-flex items-center gap-1">
                    <CheckSquare className="w-3.5 h-3.5" />
                    {lab.stepCount} steps
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {lab.estimatedMinutes}m
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenLab(lab.slug)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Launch Lab
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
