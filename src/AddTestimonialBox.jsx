import React, { useState } from 'react';
import { Award, CheckCircle2, MessageSquarePlus, Send, ShieldCheck } from 'lucide-react';
import { supabase } from './supabaseClient';
import { loadLocalTestimonials, saveLocalTestimonials } from './TestimonialsTab';

export default function AddTestimonialBox({
  catalog = [],
  currentUser,
  requireAuth,
  onNavigateTestimonials,
}) {
  const [expanded, setExpanded] = useState(false);
  const completedCerts = Array.isArray(currentUser?.user_metadata?.completed_certs)
    ? currentUser.user_metadata.completed_certs
    : [];

  const [selectedCertId, setSelectedCertId] = useState(
    completedCerts[0]?.certId || catalog[0]?.id || 'ccdv-f'
  );
  const [roleTitle, setRoleTitle] = useState('');
  const [scoreLabel, setScoreLabel] = useState('Passed • Verified');
  const [credlyUrl, setCredlyUrl] = useState(completedCerts[0]?.credlyUrl || '');
  const [quote, setQuote] = useState('');
  const [saving, setSaving] = useState(false);
  const [publishedBanner, setPublishedBanner] = useState(false);

  const handleOpen = () => {
    requireAuth(() => {
      setExpanded(true);
      setPublishedBanner(false);
    });
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!currentUser || !quote.trim()) return;

    const certObj = catalog.find((c) => c.id === selectedCertId) || catalog[0];
    if (!certObj) return;

    setSaving(true);
    const authorName =
      currentUser.user_metadata?.full_name ||
      currentUser.email?.split('@')[0] ||
      'Verified Candidate';

    // Record completed cert on user profile if not already listed
    const exists = completedCerts.some(
      (c) => c.code === certObj.code || c.name === certObj.title
    );
    if (!exists) {
      try {
        await supabase.auth.updateUser({
          data: {
            completed_certs: [
              ...completedCerts,
              {
                id: `${certObj.id}-${Date.now()}`,
                certId: certObj.id,
                code: certObj.code,
                name: certObj.title,
                provider: certObj.provider,
                completedDate: new Date().toISOString().slice(0, 10),
                credlyUrl: credlyUrl.trim(),
              },
            ],
          },
        });
      } catch {
        // Non-blocking profile sync
      }
    }

    const entry = {
      id: `local-${Date.now()}`,
      userId: currentUser.id,
      authorName,
      roleTitle: roleTitle.trim() || 'Certified Practitioner',
      certId: certObj.id,
      certCode: certObj.code,
      certTitle: certObj.title,
      provider: certObj.provider,
      scoreLabel: scoreLabel.trim() || 'Passed • Verified',
      credlyUrl: credlyUrl.trim(),
      quote: quote.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const { data, error } = await supabase
        .from('testimonials')
        .insert([
          {
            user_id: currentUser.id,
            author_name: entry.authorName,
            role_title: entry.roleTitle,
            cert_id: entry.certId,
            cert_code: entry.certCode,
            cert_title: entry.certTitle,
            provider: entry.provider,
            score_label: entry.scoreLabel,
            credly_url: entry.credlyUrl,
            quote: entry.quote,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        entry.id = data.id;
        entry.createdAt = data.created_at;
      }
    } catch {
      // Fallback to local storage cache
    }

    const current = loadLocalTestimonials();
    saveLocalTestimonials([entry, ...current]);

    setSaving(false);
    setQuote('');
    setExpanded(false);
    setPublishedBanner(true);
  };

  return (
    <div className="mb-5 bg-gradient-to-r from-emerald-50 via-teal-50/70 to-amber-50/60 dark:from-[#0B231A] dark:via-[#0B1F17] dark:to-emerald-950/80 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 sm:p-5 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="bg-emerald-800 text-amber-300 p-2 rounded-xl shrink-0 mt-0.5">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                Completed a Certification? Add It to Testimonials
              </h3>
              <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            </div>
            <p className="text-xs text-slate-600 dark:text-emerald-100/80 mt-0.5">
              {completedCerts.length > 0
                ? `You have ${completedCerts.length} completed certification(s) on file—feature your pass story on the Testimonials tab.`
                : 'Log your passed certification and publish a verified candidate testimonial for upcoming test-takers.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {publishedBanner && (
            <button
              type="button"
              onClick={onNavigateTestimonials}
              className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold inline-flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> View in Testimonials →
            </button>
          )}
          {!expanded && (
            <button
              type="button"
              onClick={handleOpen}
              className="px-3.5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold inline-flex items-center gap-1.5 transition shadow-2xs cursor-pointer"
            >
              <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" />
              <span>Add to Testimonials</span>
            </button>
          )}
        </div>
      </div>

      {expanded && currentUser && (
        <form
          onSubmit={handlePublish}
          className="mt-4 pt-4 border-t border-emerald-200/80 space-y-3 text-xs"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Completed Certificate *
              </label>
              <select
                value={selectedCertId}
                onChange={(e) => setSelectedCertId(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-2 font-medium text-slate-900"
              >
                {catalog.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Role & City</label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g., Software Engineer • Chennai"
                className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-2"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Score / Pass Status</label>
              <input
                type="text"
                value={scoreLabel}
                onChange={(e) => setScoreLabel(e.target.value)}
                placeholder="e.g., Passed • 926"
                className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-2"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Credly URL (Optional)</label>
              <input
                type="url"
                value={credlyUrl}
                onChange={(e) => setCredlyUrl(e.target.value)}
                placeholder="https://www.credly.com/badges/..."
                className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Your Testimonial Message *
            </label>
            <textarea
              rows={2}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Share your exam preparation experience and how AI Mock Certs helped you pass..."
              className="w-full bg-white border border-slate-300 rounded-xl p-2.5"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold inline-flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{saving ? 'Adding...' : 'Publish to Testimonials'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
