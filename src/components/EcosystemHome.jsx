import { useState, useMemo } from 'react';
import { Terminal, Briefcase, Zap, BookOpenCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { ECOSYSTEMS } from '../data/ecosystems.js';

export default function EcosystemHome({
  catalog,
  selectedEcosystemSlug,
  onSelectEcosystem,
  onSelectCert,
  onOpenCheatSheets,
  onOpenGuides,
}) {
  const [activeFeature, setActiveFeature] = useState('cheatsheets');

  const features = useMemo(
    () => [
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
        preview: 'Domain Drill: Security, Identity & Compliance (15 Qs · Instant Explanations)',
        cta: 'Pick an Ecosystem',
      },
      {
        id: 'guides',
        label: 'Instant Study Guides',
        icon: BookOpenCheck,
        title: 'Sub-Second Per-Track Study Decks',
        desc: 'Flashcards, exam tips, and 7-day calendar study plans—lazy-loaded per certification with zero wait time.',
        preview: `${catalog.length || 53} Certification Decks · Flashcards & .ics Plans`,
        cta: 'Open Study Guides',
      },
    ],
    [catalog.length]
  );

  const activeEcosystem = selectedEcosystemSlug
    ? ECOSYSTEMS.find((e) => e.slug === selectedEcosystemSlug)
    : null;

  const ecosystemCerts = useMemo(() => {
    if (!activeEcosystem) return [];
    return catalog.filter((c) =>
      c.provider.toLowerCase().includes(activeEcosystem.providerMatch.toLowerCase())
    );
  }, [catalog, activeEcosystem]);

  const feature = features.find((f) => f.id === activeFeature) || features[0];

  if (activeEcosystem) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectEcosystem(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-emerald-800 bg-white dark:bg-[#0B1F17] px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-emerald-100 hover:bg-stone-50 dark:hover:bg-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All {ECOSYSTEMS.length} Ecosystems
          </button>
          <span className="text-xs font-semibold text-stone-500 dark:text-emerald-200/80">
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
              className="flex flex-col justify-between rounded-2xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#0B1F17] p-5 text-left shadow-xs transition hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer min-w-0"
            >
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200/70 dark:border-emerald-800 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  {cert.code}
                </span>
                <h2 className="mt-2 text-base font-bold text-stone-900 dark:text-white break-words">
                  {cert.title}
                </h2>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span>{cert.examQuestionCount} Qs · {cert.durationMinutes}m</span>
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
      {/* Interactive Feature Showcase */}
      <section className="rounded-2xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#0B1F17] p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap gap-2">
          {features.map((f) => {
            const Icon = f.icon;
            const active = f.id === activeFeature;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFeature(f.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'border border-stone-200 dark:border-emerald-800 bg-stone-50 dark:bg-[#081711] text-stone-700 dark:text-emerald-100 hover:bg-stone-100 dark:hover:bg-emerald-950'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl bg-stone-50 dark:bg-[#081711] border border-stone-200/70 dark:border-emerald-900 p-4 sm:flex-row sm:items-center min-w-0">
          <div className="space-y-1.5 min-w-0">
            <h2 className="text-base font-bold text-stone-900 dark:text-white break-words">
              {feature.title}
            </h2>
            <p className="text-xs text-stone-600 dark:text-emerald-100/80 break-words">
              {feature.desc}
            </p>
            <code className="mt-1 inline-block max-w-full rounded-lg bg-stone-900 dark:bg-[#040E0A] px-3 py-1.5 font-mono text-xs text-emerald-300 whitespace-pre-wrap break-words">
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
            className="shrink-0 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 py-2 text-xs font-bold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
          >
            {feature.cta}
          </button>
        </div>
      </section>

      {/* All Ecosystem Cards */}
      <section id="ecosystems-grid" className="space-y-3">
        <h2 className="text-lg font-extrabold text-stone-900 dark:text-white">
          Choose Your Certification Ecosystem
        </h2>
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
                className="group flex flex-col justify-between rounded-2xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#0B1F17] p-5 text-left shadow-xs transition hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer min-w-0"
              >
                <div className="min-w-0">
                  <div className={`inline-block rounded-full bg-gradient-to-r ${eco.accent} px-3 py-1 text-[11px] font-bold text-white`}>
                    {eco.shortName}
                  </div>
                  <h3 className="mt-2.5 text-base font-extrabold text-stone-900 dark:text-white break-words">
                    {eco.name}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 dark:text-emerald-100/80 break-words">
                    {eco.tagline}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300">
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
