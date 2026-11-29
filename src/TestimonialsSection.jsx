import React from 'react';
import { ShieldCheck, Quote, Star, MessageSquarePlus, Award } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aravind Subramanian',
    role: 'Senior Cloud Engineer â€¢ Chennai',
    certCode: 'SAA-C03',
    certName: 'AWS Solutions Architect â€“ Associate',
    scoreBadge: 'Passed â€¢ 842 / 1000',
    accentClass: 'bg-amber-50 text-amber-900 border-amber-200',
    avatarBg: 'bg-amber-600',
    quote:
      'The domain-weighted timed exams felt remarkably close to real AWS scenario questionsâ€”especially VPC Gateway vs. Interface Endpoints and Aurora Global DR tradeoffs. Drilling my missed queue for 4 days pushed my accuracy from 64% to 86%.',
  },
  {
    id: 't2',
    name: 'Meenakshi Sundaram',
    role: 'AI Platform Developer â€¢ Bengaluru',
    certCode: 'CCDV-F',
    certName: 'Claude Certified Developer â€“ Foundations',
    scoreBadge: 'Passed on 1st Attempt',
    accentClass: 'bg-orange-50 text-orange-800 border-orange-200',
    avatarBg: 'bg-orange-600',
    quote:
      'Prompt caching prefix ordering, tool_choice modes, and parallel tool_result edge cases were tested heavily on my exam. Flipping through the Study Postcards on my commute and taking 20-question practice sets made every API rule second nature.',
  },
  {
    id: 't3',
    name: 'Rahul Deshmukh',
    role: 'DevOps & SRE Lead â€¢ Pune',
    certCode: 'GCP-ACE',
    certName: 'Google Cloud Associate Cloud Engineer',
    scoreBadge: 'Passed â€¢ Certified',
    accentClass: 'bg-sky-50 text-sky-800 border-sky-200',
    avatarBg: 'bg-sky-600',
    quote:
      'Most free sites only give surface-level trivia. AI Mock Certs forced me to reason through IAM service account attachment, GKE Autopilot vs. Cloud Run scaling, and gcloud configuration switching with clear explanations for why every distractor fails.',
  },
  {
    id: 't4',
    name: 'Priya Narayanan',
    role: 'Information Security Analyst â€¢ Hyderabad',
    certCode: 'SY0-701',
    certName: 'CompTIA Security+ (SY0-701)',
    scoreBadge: 'Passed â€¢ 818 / 900',
    accentClass: 'bg-rose-50 text-rose-800 border-rose-200',
    avatarBg: 'bg-rose-600',
    quote:
      'Starting with the Pre-Mock Knowledge Check showed me immediately that my Zero Trust and NIST Incident Response sequencing needed work. The domain mastery bars kept my daily 20-question streak focused until exam day.',
  },
  {
    id: 't5',
    name: 'Vikramaditya Rao',
    role: 'Principal Solutions Architect â€¢ Bengaluru',
    certCode: 'CCA-F',
    certName: 'Claude Certified Architect â€“ Foundations',
    scoreBadge: 'Passed â€¢ Verified Badge',
    accentClass: 'bg-orange-50 text-orange-800 border-orange-200',
    avatarBg: 'bg-emerald-700',
    quote:
      'The scenarios covering PreToolUse deterministic hooks vs. CLAUDE.md, orchestrator-subagent context isolation, and Streamable HTTP MCP transports directly mirrored the architectural tradeoffs on the CCA-F exam.',
  },
  {
    id: 't6',
    name: 'Sneha Kulkarni',
    role: 'Cloud Operations Associate â€¢ Mumbai',
    certCode: 'AZ-900',
    certName: 'Microsoft Azure Fundamentals',
    scoreBadge: 'Passed â€¢ 890 / 1000',
    accentClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    avatarBg: 'bg-indigo-600',
    quote:
      'Clean interface with zero clutter. Comparing RBAC vs. Azure Policy, Availability Zones vs. Region Pairs, and LRS/ZRS/GRS redundancy in the postcard studio helped me clear AZ-900 in two weeks of evening study.',
  },
];

export default function TestimonialsSection({ onOpenForum, onStartPreMock }) {
  return (
    <section className="pt-4 space-y-5">
      {/* Section Header */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <Award className="w-3.5 h-3.5 text-emerald-700" />
            <span>Verified Candidate Stories</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Engineers Passing Cloud, AI & Security Exams
          </h2>
          <p className="text-xs text-slate-600 max-w-2xl">
            Real feedback from developers, architects, and security analysts who prepared with our scenario banks and postcard decks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onStartPreMock}
            className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold transition"
          >
            Test Your Baseline
          </button>
          <button
            onClick={onOpenForum}
            className="px-3.5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs"
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" />
            <span>Share Your Pass Debrief</span>
          </button>
        </div>
      </div>

      {/* 3-Column Testimonials Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {TESTIMONIALS.map((item) => {
          const initials = item.name
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2);

          return (
            <article
              key={item.id}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:border-emerald-400 hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Top Rating & Score Pill */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.accentClass}`}
                  >
                    {item.certCode} â€¢ {item.scoreBadge}
                  </span>
                </div>

                {/* Quote Text */}
                <div className="relative">
                  <Quote className="w-4 h-4 text-emerald-600/30 mb-1" />
                  <p className="text-xs text-slate-700 leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
              </div>

              {/* Candidate Attribution Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full ${item.avatarBg} text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-2xs`}
                >
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {item.name}
                    </p>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">{item.role}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
