import { Download, Share2 } from 'lucide-react';

export function generateReadinessPngDataUrl({ certTitle, certCode, scorePct, passed, domainStats = [] }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');

  // Dark forest-green background
  ctx.fillStyle = '#05140E';
  ctx.fillRect(0, 0, 1200, 630);

  // Gold border
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 1152, 582);

  // Brand header
  ctx.fillStyle = '#FBBF24';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('AI MOCK CERTS • READINESS SCORE CARD', 64, 86);

  // Cert title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 38px sans-serif';
  ctx.fillText(`${certTitle} (${certCode})`.slice(0, 52), 64, 150);

  // Score badge
  ctx.fillStyle = passed ? '#10B981' : '#F59E0B';
  ctx.font = 'bold 88px sans-serif';
  ctx.fillText(`${scorePct}%`, 64, 265);

  ctx.fillStyle = '#D1FAE5';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText(passed ? 'EXAM READY • PASSED' : 'IN PROGRESS • KEEP PRACTICING', 64, 315);

  // Domain breakdown bars (up to 4)
  domainStats.slice(0, 4).forEach((d, idx) => {
    const y = 370 + idx * 46;
    ctx.fillStyle = '#A7F3D0';
    ctx.font = '18px sans-serif';
    ctx.fillText(`${String(d.name || '').slice(0, 36)} (${d.pct}%)`, 64, y);
    ctx.fillStyle = '#064E3B';
    ctx.fillRect(520, y - 16, 580, 18);
    ctx.fillStyle = '#FBBF24';
    ctx.fillRect(520, y - 16, Math.round((580 * Math.min(100, d.pct)) / 100), 18);
  });

  // Footer watermark
  ctx.fillStyle = '#6EE7B7';
  ctx.font = '20px monospace';
  ctx.fillText(`aimockcerts.com • ${new Date().toISOString().slice(0, 10)}`, 64, 575);

  return canvas.toDataURL('image/png');
}

export default function ReadinessCardActions({ certTitle, certCode, scorePct, passed, domainStats }) {
  const handleDownload = () => {
    const url = generateReadinessPngDataUrl({ certTitle, certCode, scorePct, passed, domainStats });
    const a = document.createElement('a');
    a.href = url;
    a.download = `${certCode || 'cert'}-readiness-${scorePct}pct.png`;
    a.click();
  };

  const handleLinkedIn = () => {
    const shareUrl = encodeURIComponent('https://aimockcerts.com/');
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank', 'noopener');
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleDownload}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold cursor-pointer"
      >
        <Download className="w-3.5 h-3.5" />
        Download PNG Score Card
      </button>
      <button
        type="button"
        onClick={handleLinkedIn}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-emerald-700 text-emerald-900 dark:text-emerald-100 hover:bg-emerald-50 dark:hover:bg-emerald-900 text-xs font-bold cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5" />
        Share to LinkedIn
      </button>
    </div>
  );
}
