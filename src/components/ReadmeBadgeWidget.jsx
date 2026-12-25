import { useState } from 'react';
import { Award, Check, Copy, ChevronDown } from 'lucide-react';

export default function ReadmeBadgeWidget({
  examSlug,
  certCode,
  scorePct = null,
  passed = null,
  defaultOpen = false,
}) {
  const [copiedMode, setCopiedMode] = useState(null);

  const safeSlug = encodeURIComponent(String(examSlug || 'cert').toLowerCase());
  const safeCode = String(certCode || examSlug || 'CERT').toUpperCase();
  const status =
    passed === true
      ? 'Exam Ready'
      : passed === false
      ? 'In Progress'
      : 'Practicing';

  const params = new URLSearchParams({
    cert: safeCode,
    status,
  });
  if (typeof scorePct === 'number' && Number.isFinite(scorePct) && scorePct > 0) {
    params.set('score', String(Math.round(scorePct)));
  }

  const badgePath = `/api/badge.svg?${params.toString()}`;
  const badgeUrl = `https://aimockcerts.com${badgePath}`;
  const targetUrl = `https://aimockcerts.com/exams/${safeSlug}/`;
  const altText = `AI Mock Certs — ${safeCode} ${status}`;

  const markdownSnippet = `[![${altText}](${badgeUrl})](${targetUrl})`;
  const htmlSnippet = `<a href="${targetUrl}" target="_blank" rel="noopener noreferrer"><img src="${badgeUrl}" alt="${altText}" /></a>`;

  const handleCopy = async (mode, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older mobile webviews
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode((prev) => (prev === mode ? null : prev)), 2200);
  };

  return (
    <details
      open={defaultOpen}
      className="group w-full max-w-full min-w-0 rounded-xl border border-stone-200 dark:border-emerald-800/80 bg-stone-50/80 dark:bg-[#081711] px-3.5 py-2.5 text-xs"
    >
      <summary className="flex items-center justify-between gap-2 cursor-pointer list-none font-bold text-stone-800 dark:text-emerald-100">
        <span className="inline-flex items-center gap-1.5 min-w-0">
          <Award className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <span className="truncate">Add Badge to GitHub README</span>
        </span>
        <ChevronDown className="w-4 h-4 text-stone-500 dark:text-emerald-400 shrink-0 transition-transform group-open:rotate-180" />
      </summary>

      <div className="mt-3 pt-3 border-t border-stone-200/80 dark:border-emerald-900 space-y-2.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <img
            src={badgePath}
            alt={altText}
            height="20"
            className="h-5 max-w-full rounded"
            loading="lazy"
          />
          <span className="text-[11px] text-stone-500 dark:text-emerald-200/75">
            Live SVG preview
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCopy('md', markdownSnippet)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 px-3 py-1.5 text-[11px] font-bold text-white transition cursor-pointer"
          >
            {copiedMode === 'md' ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied Markdown!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy Markdown
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('html', htmlSnippet)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 dark:border-emerald-700 bg-white dark:bg-[#0B1F17] hover:bg-stone-100 dark:hover:bg-emerald-950 px-3 py-1.5 text-[11px] font-bold text-stone-700 dark:text-emerald-200 transition cursor-pointer"
          >
            {copiedMode === 'html' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied HTML!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy HTML
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-stone-600 dark:text-emerald-200/80 break-words">
          Showed up on your README? Tag your milestone when you pass!
        </p>
      </div>
    </details>
  );
}
