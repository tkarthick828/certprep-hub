import { useState } from 'react';
import { Award, Copy, Check } from 'lucide-react';

export default function BadgeGenerator({ certCode = 'AZ-104', label = 'Exam Ready', score = 85 }) {
  const [copied, setCopied] = useState(false);
  const safeCode = encodeURIComponent(certCode);
  const safeLabel = encodeURIComponent(label);
  const badgeUrl = `https://aimockcerts.com/api/badge.svg?cert=${safeCode}&status=${safeLabel}&score=${score}`;
  const markdown = `[![AI Mock Certs — ${certCode}](${badgeUrl})](https://aimockcerts.com/)`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Award className="h-4 w-4 text-emerald-700" />
          Embeddable GitHub README Readiness Badge
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied Markdown' : 'Copy Markdown'}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <img src={badgeUrl} alt={`${certCode} readiness badge`} className="h-5" />
        <code className="block max-w-full overflow-x-auto rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
          {markdown}
        </code>
      </div>
    </div>
  );
}
