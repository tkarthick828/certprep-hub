import { HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';

const HOME_FAQS = [
  {
    q: 'Is AI Mock Certs completely free?',
    a: 'Yes. All 53 certification tracks across 14 ecosystems are 100% free with zero paywall—including Practice Mode, timed mock exams, 530+ flashcards, Interactive CLI Labs, and interview scenarios.',
  },
  {
    q: 'How many questions are included per certification track?',
    a: 'Each track includes ~500 blueprint-weighted practice questions with full explanations for both the correct answer and why each of the three distractors fails.',
  },
  {
    q: 'How are questions kept resistant to AI pattern-guessing?',
    a: 'Automated psychometric checks enforce equal option lengths across A, B, C, and D plus a balanced ~25% answer-key distribution so you cannot guess by picking the longest choice.',
  },
  {
    q: 'How often are exam blueprints and questions updated?',
    a: 'All 53 tracks are synced with December 2026 updates and audited weekly—including rapid vendor changes like the December 7, 2026 Anthropic Claude blueprint update.',
  },
];

export default function HomeFaqStrip() {
  return (
    <section
      aria-label="Frequently Asked Questions"
      className="no-print border-t border-stone-200 dark:border-emerald-900/80 bg-stone-50/80 dark:bg-[#071610] px-4 sm:px-6 py-8"
    >
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base sm:text-lg font-extrabold text-stone-900 dark:text-white">
            <HelpCircle className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
            Frequently Asked Questions
          </h2>
          <a
            href="/faq/"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-amber-300 hover:underline"
          >
            View All FAQs <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {HOME_FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#0B1F17] px-4 py-3 text-xs transition"
            >
              <summary className="flex items-center justify-between gap-2 cursor-pointer list-none font-bold text-stone-900 dark:text-emerald-50">
                <span className="min-w-0 break-words">{item.q}</span>
                <ChevronDown className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-2 pt-2 border-t border-stone-100 dark:border-emerald-900 text-stone-600 dark:text-emerald-100/80 leading-relaxed break-words">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
