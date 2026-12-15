import { useState } from 'react';
import { StickyNote, Check } from 'lucide-react';

export default function ExamNotesBox({ certId, certCode }) {
  const storageKey = `cph_notes_${certId}`;
  const [note, setNote] = useState(() => {
    try {
      return localStorage.getItem(storageKey) || '';
    } catch {
      return '';
    }
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (val) => {
    setNote(val);
    try {
      localStorage.setItem(storageKey, val);
      setSaved(true);
      setTimeout(() => setSaved(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-2xl bg-amber-50/70 dark:bg-emerald-950/60 border border-amber-200 dark:border-emerald-800 p-4 space-y-2 no-print">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-300">
          <StickyNote className="w-4 h-4" />
          <span>My {certCode} Study Notes &amp; Mnemonics (Saved Locally)</span>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <Check className="w-3 h-3" /> Saved
          </span>
        )}
      </div>
      <textarea
        rows={3}
        value={note}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={`Jot down ${certCode} limits, port numbers, or weak-domain reminders...`}
        className="w-full rounded-xl border border-amber-200 dark:border-emerald-800 bg-white dark:bg-emerald-900/40 px-3 py-2 text-xs text-stone-800 dark:text-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
      />
    </div>
  );
}
