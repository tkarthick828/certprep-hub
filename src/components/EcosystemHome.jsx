import { useState, useMemo } from 'react';
import { Search, Terminal, Briefcase, Zap, BookOpenCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { ECOSYSTEMS } from '../data/ecosystems.js';

const FEATURES = [
  {
    id: 'cheatsheets',
    label: 'Interactive CLI & Configs',
    icon: Terminal,
    title: 'Inspect Every Flag, Policy & Exam Trap',
    desc: 'Click any CLI flag, IAM condition, or prompt-caching parameter to see what it does and how certification exams test it.',
    preview: 'aws sts assume-role --role-arn arn:aws:iam::123456789012:role/AppRole',
    cta: 'Open Cheat Sheets',
  },
  {
    id: 'interviews',
    label: 'Interview Scenarios',
    icon: Briefcase,
    title: 'Real-World Production Troubleshooting',
    desc: 'Practice senior-level architecture and incident-response scenarios with key signals, detailed answers, and common mistakes.',
    preview: 'Scenario: Why did cache_read_input_tokens drop to 0% in production?',
    cta: 'Browse Scenarios',
  },
  {
    id: 'drills',
    label: '15-Q Domain Mini-Drills',
    icon: Zap,
    title: 'Target Your Weakest Exam Domain',
    desc: 'Launch focused 15-question practice drills directly from any certification blueprint to close domain gaps fast.',
    preview: 'Domain Drill: Security, Identity & Compliance (15 Qs • Instant Explanations)',
    cta: 'Pick an Ecosystem',
  },
  {
    id: 'guides',
    label: 'Instant Study Guides',
    icon: BookOpenCheck,
    title: 'Sub-Second Per-Track Study Decks',
    desc: 'Flashcards, exam tips, and 7-day calendar study plans—lazy-loaded per certification with zero wait time.',
    preview: '37 Certification Decks • Interactive Flashcards & .ics Study Plans',
    cta: 'Open Study Guides',
  },
];

export default function EcosystemHome({
  catalog,
  selectedEcosystemSlug,
  onSelectEcosystem,
  onSelectCert,
  onOpenCheatSheets,
  onOpenGuides,
}) {
  const [search, setSearch] = useState('');
  const [activeFeature, setActiveFeature] = useState('cheatsheets');

  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return catalog
      .filter(
        (c) =>
          c.code.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.provider.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [catalog, search]);

  const activeEcosystem = selectedEcosystemSlug
    ? ECOSYSTEMS.find((e) => e.slug === selectedEcosystemSlug)
    : null;

  const ecosystemCerts = useMemo(() => {
    if (!activeEcosystem) return [];
    return catalog.filter((c) =>
      c.provider.toLowerCase().includes(activeEcosystem.providerMatch.toLowerCase())
    );
  }, [catalog, activeEcosystem]);

  const feature = FEATURES.find((f) => f.id === activeFeature) || FEATURES[0];

  if (activeEcosystem) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectEcosystem(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All 10 Ecosystems
          </button>
          <span className="text-xs font-semibold text-slate-500">
            {ecosystemCerts.length} Certifications
          </span>
        </div>

        <div className={`rounded-2xl bg-gradient-to-r ${activeEcosystem.accent} p-6 text-white shadow-sm`}>
          <h1 className="text-2xl font-extrabold">{activeEcosystem.name} Certifications</h1>
          <p className="mt-1 text-sm text-white/90">{activeEcosystem.tagline}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystemCerts.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelectCert(cert)}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-500 hover:shadow"
            >
              <div>
                <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  {cert.code}
                </span>
                <h2 className="mt-2 text-base font-bold text-slate-900">{cert.title}</h2>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-emerald-700">
                <span>{cert.examQuestionCount} Qs • {cert.durationMinutes}m</span>
                <span className="inline-flex items-center gap-1">
                  Open Track <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6">
      {/* Quick Search Shortcut */}
      <div className="relative mx-auto max-w-2xl">
        <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Quick jump by exam code or title (e.g., SAA-C03, AZ-104, PMP, Claude)..."
          className="w-full rounded-2xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 shadow-sm focus:border-emerald-600 focus:outline-none"
        />
        {searchResults.length > 0 && (
          <div className="absolute z-20 mt-1 w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
            {searchResults.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSearch('');
                  onSelectCert(c);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-emerald-50"
              >
                <span className="font-semibold text-slate-900">
                  {c.code} — {c.title}
                </span>
                <span className="text-xs text-slate-500">{c.provider}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Feature Showcase */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap gap-2">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            const active = f.id === activeFeature;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFeature(f.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900">{feature.title}</h2>
            <p className="text-xs text-slate-600">{feature.desc}</p>
            <code className="mt-1 inline-block rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs text-emerald-300">
              {feature.preview}
            </code>
          </div>
          <button
            type="button"
            onClick={() => {
              if (feature.id === 'cheatsheets') onOpenCheatSheets('cheatsheet');
              else if (feature.id === 'interviews') onOpenCheatSheets('scenarios');
              else if (feature.id === 'drills') {
                document.getElementById('ecosystems-grid')?.scrollIntoView({ behavior: 'smooth' });
              } else if (feature.id === 'guides') onOpenGuides();
            }}
            className="shrink-0 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
          >
            {feature.cta}
          </button>
        </div>
      </section>

      {/* 10 Ecosystem Cards */}
      <section id="ecosystems-grid" className="space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">Choose Your Certification Ecosystem</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEMS.map((eco) => {
            const count = catalog.filter((c) =>
              c.provider.toLowerCase().includes(eco.providerMatch.toLowerCase())
            ).length;
            return (
              <button
                key={eco.slug}
                type="button"
                onClick={() => onSelectEcosystem(eco.slug)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-500 hover:shadow-md"
              >
                <div>
                  <div className={`inline-block rounded-full bg-gradient-to-r ${eco.accent} px-3 py-1 text-[11px] font-bold text-white`}>
                    {eco.shortName}
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold text-slate-900">{eco.name}</h3>
                  <p className="mt-1 text-xs text-slate-600">{eco.tagline}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-emerald-700">
                  <span>{count} {count === 1 ? 'Certification' : 'Certifications'}</span>
                  <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
