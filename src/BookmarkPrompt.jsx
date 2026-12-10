import { useEffect, useState } from 'react';
import { Bookmark, X, Copy, Check } from 'lucide-react';

const DISMISS_KEY = 'cph_bookmark_dismissed_v1';

export default function BookmarkPrompt() {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_KEY) === '1') return;
    } catch {
      return;
    }
    const timer = setTimeout(() => setVisible(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  };

  if (!visible) return null;

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
  const shortcut = isMac ? '⌘ + D' : 'Ctrl + D';

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs rounded-2xl bg-emerald-950 text-white border border-amber-400/40 shadow-2xl p-4 space-y-2.5 no-print">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="text-xs font-extrabold text-amber-300">Bookmark AI Mock Certs</span>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="text-emerald-300 hover:text-white p-0.5 cursor-pointer"
          aria-label="Dismiss bookmark prompt"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="text-[11px] text-emerald-100 leading-relaxed">
        Press <kbd className="px-1.5 py-0.5 rounded bg-emerald-900 border border-emerald-700 font-mono font-bold text-amber-300">{shortcut}</kbd> to save this page for quick exam-day practice!
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText('https://aimockcerts.com/');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 text-[11px] font-bold cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="px-2.5 py-1 rounded-lg text-[11px] text-emerald-200 hover:text-white cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
