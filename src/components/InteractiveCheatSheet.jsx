import { useState, useEffect, useMemo } from 'react';
import { Terminal, Copy, Check, Search, AlertTriangle, HelpCircle, Printer } from 'lucide-react';
import { loadTrackBySlug } from '../data/tracks/index.js';

const CATEGORIES = ['All', 'CLI', 'Prompt / Config', 'Architecture Rule'];

export default function InteractiveCheatSheet({ examSlug, onQuizMe }) {
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedTokens, setSelectedTokens] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadTrackBySlug(examSlug).then((data) => {
      if (!cancelled) {
        setTrack(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [examSlug]);

  const items = useMemo(() => {
    const list = track?.interactiveItems || [];
    const q = search.trim().toLowerCase();
    return list.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.codeSnippet.toLowerCase().includes(q) ||
        (item.relatedDomain || '').toLowerCase().includes(q)
      );
    });
  }, [track, category, search]);

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        Loading interactive cheat sheet...
      </div>
    );
  }

  if (!track || !track.interactiveItems?.length) {
    return null;
  }

  return (
    <section id="interactive-cheatsheet" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Terminal className="h-5 w-5 shrink-0 text-emerald-700" />
            Interactive CLI, Config &amp; Exam Traps Cheat Sheet
          </h2>
          <p className="text-sm text-slate-600">
            Click any highlighted flag or parameter to inspect what it does and how the exam tests it.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center print:hidden">
          <div className="relative w-full shrink-0 sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter commands or flags..."
              className="box-border w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            title="Print or Save 1-Page PDF Cram Sheet"
          >
            <Printer className="h-3.5 w-3.5 text-emerald-700" />
            Print / PDF
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'bg-emerald-700 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => {
          const activeToken = selectedTokens[item.id] || item.tokens?.[0] || null;
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="mb-2 flex items-start justify-between gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 max-w-full whitespace-normal">
                        {item.category}
                      </span>
                      {item.relatedDomain && (
                        <span className="text-xs text-slate-500 break-words">{item.relatedDomain}</span>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900 break-words">{item.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.codeSnippet)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    title="Copy snippet"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <pre className="whitespace-pre-wrap break-words rounded-xl bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-emerald-300">
                  <code>{item.codeSnippet}</code>
                </pre>

                {item.tokens?.length > 0 && (
                  <div className="mt-3">
                    <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      {item.category === 'Architecture Rule'
                        ? 'Key Domain / Takeaway'
                        : 'Inspect Parameters & Flags'}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tokens.map((tok) => {
                        const isSelected = activeToken?.fragment === tok.fragment;
                        return (
                          <button
                            key={tok.fragment}
                            type="button"
                            onClick={() =>
                              setSelectedTokens((prev) => ({ ...prev, [item.id]: tok }))
                            }
                            className={`rounded-md px-2 py-1 font-mono text-xs transition ${
                              isSelected
                                ? 'bg-emerald-700 text-white'
                                : 'bg-slate-100 text-slate-800 hover:bg-emerald-50 hover:text-emerald-900'
                            }`}
                          >
                            {tok.fragment}
                          </button>
                        );
                      })}
                    </div>

                    {activeToken && (
                      <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                        <div className="font-bold text-slate-900">{activeToken.label}</div>
                        <p className="mt-1 text-slate-700">{activeToken.explanation}</p>
                        {activeToken.examTrap && (
                          <p className="mt-1.5 flex items-start gap-1.5 font-medium text-amber-800">
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                            <span>Exam Trap: {activeToken.examTrap}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {onQuizMe && (
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onQuizMe(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    Quiz Me on This
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
