import { useState, useEffect } from 'react';
import { MessageSquarePlus, X, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from './supabaseClient';

const CATEGORIES = ['Bug Report', 'Question Fix', 'Feature Request', 'Cert Request', 'General'];

export default function FeedbackWidget({ user, pageContext = '', compact = false }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState('Bug Report');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (trimmed.length < 3) {
      setErrorMsg('Please enter at least a few words.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const payload = {
      category,
      message: trimmed,
      page_context: pageContext || window.location.hash || '#/',
      contact_email: (email.trim() || user?.email || '').slice(0, 160) || null,
      user_id: user?.id || null,
    };

    try {
      if (supabase) {
        const { error } = await supabase.from('site_feedback').insert(payload);
        if (error) throw error;
      } else {
        const existing = JSON.parse(localStorage.getItem('certprep_feedback_queue') || '[]');
        existing.push({ ...payload, created_at: new Date().toISOString() });
        localStorage.setItem('certprep_feedback_queue', JSON.stringify(existing));
      }

      await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'feedback',
          category,
          message: payload.message,
          email: payload.contact_email || '',
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      }).catch(() => {});

      setSubmitted(true);
      setMessage('');
      setTimeout(() => {
        setSubmitted(false);
        setOpen(false);
      }, 1800);
    } catch (err) {
      console.error('Feedback submit error:', err);
      setErrorMsg(err?.message || 'Could not send feedback right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed right-4 sm:right-5 z-50 flex flex-col items-end transition-all ${
        compact ? 'bottom-3 sm:bottom-5' : 'bottom-5'
      }`}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Send Feedback"
          className="mb-3 w-80 sm:w-96 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-emerald-600 text-white">
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="w-4 h-4" />
              <span className="text-sm font-bold tracking-tight">Quick Feedback</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close feedback widget"
              className="p-1 rounded-lg hover:bg-emerald-700/80 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {submitted ? (
            <div className="p-6 text-center space-y-2">
              <CheckCircle2 className="w-9 h-9 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold">Thanks! Feedback received.</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                We review every report to improve exam accuracy.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-4 space-y-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Category
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition text-left cursor-pointer ${
                        category === cat
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Spot a typo, wrong answer key, or have an idea? Tell us..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {!user?.email && (
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email (optional, if you want a reply)"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              )}

              {errorMsg && (
                <div className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold py-2.5 px-4 transition shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? 'Sending...' : 'Send Feedback'}
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close feedback' : 'Open feedback'}
        className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 shadow-lg hover:shadow-xl transition"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <MessageSquarePlus className="w-5 h-5" />
            <span className="text-xs font-bold hidden sm:inline">Feedback</span>
          </>
        )}
      </button>
    </div>
  );
}
