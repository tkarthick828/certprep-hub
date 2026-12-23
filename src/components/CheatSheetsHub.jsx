import { useState, useMemo } from 'react';
import { Terminal, ArrowLeft, Search } from 'lucide-react';
import { TRACKS_INDEX } from '../data/tracks/index.js';
import InteractiveCheatSheet from './InteractiveCheatSheet.jsx';
import InterviewPrepBlock from './InterviewPrepBlock.jsx';

export default function CheatSheetsHub({ initialSlug = null, initialSection = 'cheatsheet', onSelectSlug, onBackHome, onStartMock }) {
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [section, setSection] = useState(initialSection);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return TRACKS_INDEX;
    return TRACKS_INDEX.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.provider.toLowerCase().includes(q)
    );
  }, [search]);

  const activeTrack = selectedSlug ? TRACKS_INDEX.find((t) => t.slug === selectedSlug) : null;

  const handleSelect = (slug) => {
    setSelectedSlug(slug);
    if (onSelectSlug) onSelectSlug(slug);
  };

  if (activeTrack) {
    return (
      <div className="mx-auto w-full max-w-5xl min-w-0 space-y-6 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Cheat Sheets
          </button>
          {onStartMock && (
            <button
              type="button"
              onClick={() => onStartMock(activeTrack.slug)}
              className="rounded-lg bg-emerald-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Launch {activeTrack.code} Mock Exam
            </button>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
            {activeTrack.provider} • {activeTrack.code}
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
            {activeTrack.title} — CLI Cheat Sheet &amp; Interview Prep
          </h1>
        </div>

        <div className="flex gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setSection('cheatsheet')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold ${section === 'cheatsheet' ? 'bg-emerald-700 text-white' : 'border border-slate-300 bg-white text-slate-700'}`}
          >
            Interactive CLI &amp; Configs
          </button>
          <button
            type="button"
            onClick={() => setSection('scenarios')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold ${section === 'scenarios' ? 'bg-emerald-700 text-white' : 'border border-slate-300 bg-white text-slate-700'}`}
          >
            Real-World Interview Scenarios
          </button>
        </div>

        {section === 'cheatsheet' ? (
          <InteractiveCheatSheet
            examSlug={activeTrack.slug}
            onQuizMe={onStartMock ? () => onStartMock(activeTrack.slug) : undefined}
          />
        ) : (
          <InterviewPrepBlock examSlug={activeTrack.slug} />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
            <Terminal className="h-6 w-6 text-emerald-700" />
            Interactive CLI, Config &amp; Interview Cheat Sheets
          </h1>
          <p className="text-sm text-slate-600">
            {TRACKS_INDEX.length} certification tracks with clickable flag inspectors, exam traps, and production interview scenarios.
          </p>
        </div>
        {onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="self-start rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Home
          </button>
        )}
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by certification, exam code, or vendor..."
          className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <button
            key={t.slug}
            type="button"
            onClick={() => handleSelect(t.slug)}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-emerald-500 hover:shadow"
          >
            <div>
              <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                {t.provider} • {t.code}
              </span>
              <h2 className="mt-2 text-sm font-bold text-slate-900">{t.title}</h2>
            </div>
            <div className="mt-3 text-xs font-medium text-slate-500">
              {t.cheatSheetCount} CLI/Rules • {t.scenarioCount} Interview Scenarios
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
