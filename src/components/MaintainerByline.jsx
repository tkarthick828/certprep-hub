import { ExternalLink, ShieldCheck } from 'lucide-react';
import { MAINTAINER } from '../data/maintainer';

export default function MaintainerByline({ className = '' }) {
  return (
    <aside
      aria-label="Site maintainer"
      className={`rounded-xl border border-stone-200 dark:border-emerald-800/80 bg-stone-50/90 dark:bg-[#081711] px-4 py-3 text-xs text-stone-700 dark:text-emerald-100/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 min-w-0 max-w-full ${className}`}
    >
      <div className="flex items-start sm:items-center gap-2 min-w-0">
        <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-snug break-words min-w-0">
          Maintained by <strong className="text-stone-900 dark:text-white">{MAINTAINER.name}</strong> —{' '}
          {MAINTAINER.role} · {MAINTAINER.credential}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0 font-semibold">
        <a
          href={MAINTAINER.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-emerald-800 dark:text-emerald-300 hover:underline whitespace-nowrap"
        >
          GitHub <ExternalLink className="w-3 h-3" />
        </a>
        <a
          href={MAINTAINER.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-emerald-800 dark:text-emerald-300 hover:underline whitespace-nowrap"
        >
          LinkedIn <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </aside>
  );
}
