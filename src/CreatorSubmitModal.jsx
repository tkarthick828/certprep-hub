import { useState } from 'react';
import { X, Video, CheckCircle2, Send } from 'lucide-react';
import { supabase } from './supabaseClient';

export default function CreatorSubmitModal({ isOpen, onClose, catalog = [] }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelName, setChannelName] = useState('');
  const [certId, setCertId] = useState(catalog[0]?.id || 'saa-c03');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !channelName.trim() || !youtubeUrl.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      if (supabase) {
        try {
          await supabase.from('creator_submissions').insert([
            {
              name: name.trim(),
              email: email.trim(),
              channel_name: channelName.trim(),
              cert_id: certId,
              youtube_url: youtubeUrl.trim(),
            },
          ]);
        } catch {
          // ignore if table not created yet
        }
      }
      const notifyRes = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'youtube_submission',
          name: name.trim(),
          email: email.trim(),
          channelName: channelName.trim(),
          certId,
          youtubeUrl: youtubeUrl.trim(),
        }),
      });
      if (!notifyRes.ok) {
        const data = await notifyRes.json().catch(() => ({}));
        throw new Error(data.error || 'Could not send notification.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err?.message || 'Could not submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-emerald-950 border border-stone-200 dark:border-emerald-800 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        <div className="bg-emerald-950 text-white px-5 py-4 flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <Video className="w-5 h-5 text-rose-400" />
            <h3 className="font-bold text-sm sm:text-base">Feature Your YouTube Crash Course</h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="text-emerald-200 hover:text-white p-1 rounded-lg cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-lg text-stone-900 dark:text-white">Submission Received!</h4>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-emerald-200">
                Thanks, <span className="font-semibold">{name}</span>! We&apos;ll review your YouTube course for{' '}
                <span className="font-semibold">{certId.toUpperCase()}</span> and reach out at{' '}
                <span className="font-semibold">{email}</span> once embedded.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-xs text-stone-600 dark:text-emerald-200 leading-relaxed">
                Get free targeted views from learners preparing for AI, Cloud, Salesforce, and DevOps certifications. Submit your crash course or playlist below for review.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthick T"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">
                    YouTube Channel Name *
                  </label>
                  <input
                    type="text"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    placeholder="e.g. CloudWithKarthick"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">
                    Target Certification *
                  </label>
                  <select
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {catalog.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">
                  YouTube Video or Playlist URL *
                </label>
                <input
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or playlist?list=..."
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  required
                />
              </div>

              {error && (
                <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 text-xs font-semibold text-stone-700 dark:text-emerald-200 hover:bg-stone-50 dark:hover:bg-emerald-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Submitting...' : 'Submit Course'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
