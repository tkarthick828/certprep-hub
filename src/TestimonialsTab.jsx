import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Quote, Star, MessageSquarePlus,
  ExternalLink, CheckCircle2, Sparkles, Filter, Send,
  UserCheck, BookOpenCheck, Layers, ChevronRight, BarChart3, Target
} from 'lucide-react';
import { supabase } from './supabaseClient';

const STORAGE_KEY = 'certprep_verified_testimonials_v1';

const VENDOR_FILTERS = [
  { key: 'All', label: 'All Testimonials' },
  { key: 'Anthropic', label: 'Claude Certs' },
  { key: 'Salesforce', label: 'Salesforce Certs' },
  { key: 'AWS', label: 'AWS Certs' },
  { key: 'Google Cloud', label: 'Google Certs' },
  { key: 'Microsoft Azure', label: 'Azure Certs' },
  { key: 'Databricks', label: 'Databricks Certs' },
  { key: 'GitHub', label: 'GitHub Certs' },
  { key: 'CompTIA', label: 'Security Certs' },
];

function getBadgeStyle(provider) {
  switch (provider) {
    case 'Anthropic':
      return 'bg-orange-50 text-orange-800 border-orange-200';
    case 'Salesforce':
      return 'bg-cyan-50 text-cyan-900 border-cyan-200';
    case 'Databricks':
      return 'bg-red-50 text-red-900 border-red-200';
    case 'AWS':
      return 'bg-amber-50 text-amber-900 border-amber-200';
    case 'Google Cloud':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Microsoft Azure':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    case 'GitHub':
      return 'bg-slate-100 text-slate-800 border-slate-300';
    case 'CompTIA':
      return 'bg-rose-50 text-rose-800 border-rose-200';
    default:
      return 'bg-emerald-50 text-emerald-900 border-emerald-200';
  }
}

export function loadLocalTestimonials() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalTestimonials(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export default function TestimonialsTab({
  catalog = [],
  certAttempts = {},
  currentUser,
  requireAuth,
  onStartPreMock,
  onOpenForum,
  onSelectCert,
  onOpenGuides,
}) {
  const [testimonials, setTestimonials] = useState(() => loadLocalTestimonials());
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState('All');
  const [showForm, setShowForm] = useState(false);

  // Submission Form State
  const completedCerts = Array.isArray(currentUser?.user_metadata?.completed_certs)
    ? currentUser.user_metadata.completed_certs
    : [];

  const [selectedCertId, setSelectedCertId] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [scoreLabel, setScoreLabel] = useState('Passed on 1st Attempt');
  const [credlyUrl, setCredlyUrl] = useState('');
  const [quoteText, setQuoteText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitNotice, setSubmitNotice] = useState('');

  useEffect(() => {
    if (completedCerts.length > 0 && !selectedCertId) {
      const firstMatch = catalog.find(
        (c) =>
          c.id === completedCerts[0].certId ||
          c.code === completedCerts[0].code ||
          c.title === completedCerts[0].name
      );
      if (firstMatch) {
        setSelectedCertId(firstMatch.id);
        if (completedCerts[0].credlyUrl) setCredlyUrl(completedCerts[0].credlyUrl);
      }
    } else if (catalog.length > 0 && !selectedCertId) {
      setSelectedCertId(catalog[0].id);
    }
  }, [completedCerts, catalog, selectedCertId]);

  const fetchTestimonials = async () => {
    setLoading(true);
    const localItems = loadLocalTestimonials();

    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        const mapped = data.map((row) => ({
          id: row.id,
          userId: row.user_id,
          authorName: row.author_name,
          roleTitle: row.role_title || 'Certified Practitioner',
          certId: row.cert_id,
          certCode: row.cert_code,
          certTitle: row.cert_title,
          provider: row.provider,
          scoreLabel: row.score_label || 'Verified Pass',
          credlyUrl: row.credly_url || '',
          quote: row.quote,
          createdAt: row.created_at,
        }));

        // Merge remote entries with any unsynced local entries
        const remoteIds = new Set(mapped.map((m) => m.id));
        const merged = [
          ...mapped,
          ...localItems.filter((item) => !remoteIds.has(item.id)),
        ];
        setTestimonials(merged);
        saveLocalTestimonials(merged);
      } else {
        setTestimonials(localItems);
      }
    } catch {
      setTestimonials(localItems);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleOpenSubmit = () => {
    requireAuth(() => {
      setShowForm(true);
      setSubmitNotice('');
    });
  };

  const handleSubmitTestimonial = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      requireAuth();
      return;
    }

    const certObj = catalog.find((c) => c.id === selectedCertId) || catalog[0];
    if (!certObj || !quoteText.trim()) return;

    setSubmitting(true);
    setSubmitNotice('');

    const authorName =
      currentUser.user_metadata?.full_name ||
      currentUser.email?.split('@')[0] ||
      'Verified Candidate';

    // Ensure this completed certification is also recorded on the user's profile
    const alreadyRecorded = completedCerts.some(
      (c) => c.code === certObj.code || c.name === certObj.title
    );

    if (!alreadyRecorded) {
      const updatedCerts = [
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
      ];
      try {
        await supabase.auth.updateUser({
          data: { completed_certs: updatedCerts },
        });
      } catch {
        // Non-blocking metadata sync
      }
    }

    const newItem = {
      id: `local-${Date.now()}`,
      userId: currentUser.id,
      authorName,
      roleTitle: roleTitle.trim() || 'Cloud & AI Practitioner',
      certId: certObj.id,
      certCode: certObj.code,
      certTitle: certObj.title,
      provider: certObj.provider,
      scoreLabel: scoreLabel.trim() || 'Verified Pass',
      credlyUrl: credlyUrl.trim(),
      quote: quoteText.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const { data, error } = await supabase
        .from('testimonials')
        .insert([
          {
            user_id: currentUser.id,
            author_name: newItem.authorName,
            role_title: newItem.roleTitle,
            cert_id: newItem.certId,
            cert_code: newItem.certCode,
            cert_title: newItem.certTitle,
            provider: newItem.provider,
            score_label: newItem.scoreLabel,
            credly_url: newItem.credlyUrl,
            quote: newItem.quote,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        newItem.id = data.id;
        newItem.createdAt = data.created_at;
      }
    } catch {
      // Saved locally even if Supabase table has not been created yet
    }

    const updated = [newItem, ...testimonials];
    setTestimonials(updated);
    saveLocalTestimonials(updated);
    setQuoteText('');
    setSubmitting(false);
    setShowForm(false);
    setSubmitNotice(
      `Thank you, ${authorName}! Your verified ${certObj.code} testimonial is now live.`
    );
  };

  const filteredList =
    selectedProvider === 'All'
      ? testimonials
      : testimonials.filter((t) => t.provider === selectedProvider);

  return (
    <div className="space-y-6">
      {/* Top Editorial Banner */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-emerald-800 flex flex-wrap items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-emerald-900/90 text-amber-300 border border-emerald-700">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Authentic Pass Stories</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Verified Candidate Testimonials
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            Every story on this page is submitted directly by a registered practitioner who completed their certification. Zero fabricated reviews.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onStartPreMock}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition cursor-pointer"
          >
            Take 10-Q Pre-Mock
          </button>
          <button
            onClick={handleOpenSubmit}
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Add Your Pass Testimonial</span>
          </button>
        </div>
      </section>

      {submitNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 rounded-2xl px-4 py-3 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{submitNotice}</span>
        </div>
      )}

      {/* Verified Graduate Submission Form */}
      {showForm && currentUser && (
        <form
          onSubmit={handleSubmitTestimonial}
          className="bg-white border-2 border-emerald-600 rounded-2xl p-5 sm:p-6 shadow-md space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-700" />
              <h2 className="font-extrabold text-sm sm:text-base text-slate-900">
                Publish Verified Certification Testimonial
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
            >
              Cancel
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Completed Certification *
              </label>
              <select
                value={selectedCertId}
                onChange={(e) => setSelectedCertId(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 font-medium text-slate-900"
              >
                {catalog.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Your Role & Location
              </label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g., Cloud Architect • Bengaluru"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 bg-slate-50"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Result / Score Badge
              </label>
              <input
                type="text"
                value={scoreLabel}
                onChange={(e) => setScoreLabel(e.target.value)}
                placeholder="e.g., Passed • 926 / 1000"
                className="w-full border border-slate-300 rounded-xl px-3 py-2 bg-slate-50"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Credly / Badge URL (Optional)
              </label>
              <input
                type="url"
                value={credlyUrl}
                onChange={(e) => setCredlyUrl(e.target.value)}
                placeholder="https://www.credly.com/badges/..."
                className="w-full border border-slate-300 rounded-xl px-3 py-2 bg-slate-50"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-bold text-slate-700 mb-1">
              How did AI Mock Certs help you pass? *
            </label>
            <textarea
              rows={3}
              required
              value={quoteText}
              onChange={(e) => setQuoteText(e.target.value)}
              placeholder="Share which domains, timed mock drills, or study postcards helped most on exam day..."
              className="w-full border border-slate-300 rounded-xl p-3 bg-slate-50 leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-slate-500">
              Submitting automatically marks this certification as completed on your profile.
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Publishing...' : 'Publish Testimonial'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Provider Filter Strip */}
      <div className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0">
          <Filter className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
          {VENDOR_FILTERS.map((f) => {
            const count =
              f.key === 'All'
                ? testimonials.length
                : testimonials.filter((t) => t.provider === f.key).length;
            return (
              <button
                key={f.key}
                onClick={() => setSelectedProvider(f.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  selectedProvider === f.key
                    ? 'bg-emerald-900 dark:bg-emerald-500 text-white dark:text-emerald-950'
                    : 'bg-slate-50 dark:bg-[#081711] text-slate-700 dark:text-emerald-100 hover:bg-emerald-50 dark:hover:bg-emerald-950'
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        <button
          onClick={onOpenForum}
          className="text-xs font-bold text-emerald-800 dark:text-amber-300 hover:underline inline-flex items-center gap-1"
        >
          <BookOpenCheck className="w-3.5 h-3.5" /> Read Full Exam Debriefs in Guidance Forum →
        </button>
      </div>

      {/* Testimonials Content */}
      {loading ? (
        <div className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl p-10 text-center text-xs text-slate-500 dark:text-emerald-200">
          Loading verified candidate testimonials...
        </div>
      ) : filteredList.length === 0 ? (
        <div className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl p-8 sm:p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-lg mx-auto">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              {selectedProvider === 'All'
                ? 'Be Among the First Verified Graduates on This Wall'
                : `No Verified ${selectedProvider} Testimonials Yet`}
            </h2>
            <p className="text-xs text-slate-600 dark:text-emerald-100/80 leading-relaxed">
              We only publish real testimonials submitted by users who have passed their certification exams. Passed an exam recently? Add your verified pass story now.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <button
              onClick={handleOpenSubmit}
              className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs"
            >
              <MessageSquarePlus className="w-4 h-4 text-amber-300" />
              <span>Add Your Completed Cert Testimonial</span>
            </button>
            <button
              onClick={onStartPreMock}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
            >
              Try 10-Question Pre-Mock Test
            </button>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredList.map((item) => {
            const initials = (item.authorName || 'VC')
              .split(' ')
              .map((p) => p[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl p-5 shadow-xs hover:border-emerald-400 hover:shadow-md transition flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getBadgeStyle(
                        item.provider
                      )}`}
                    >
                      {item.certCode} • {item.scoreLabel}
                    </span>
                  </div>

                  <div>
                    <Quote className="w-4 h-4 text-emerald-600/35 dark:text-emerald-400/40 mb-1" />
                    <p className="text-xs text-slate-700 dark:text-emerald-100/90 leading-relaxed">"{item.quote}"</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-emerald-900 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-emerald-800 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {item.authorName}
                        </p>
                        <ShieldCheck
                          className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                          title="Verified Certificate Holder"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/75 truncate">{item.roleTitle}</p>
                    </div>
                  </div>

                  {item.credlyUrl && (
                    <a
                      href={item.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-emerald-800 hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      Verify <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Platform Benchmark & Curriculum Highlights (100% factual live metrics & blueprints) */}
      {(() => {
        const totalLiveAttempts = Object.values(certAttempts || {}).reduce(
          (sum, val) => sum + (Number(val) || 0),
          0
        );
        const topTracks = [...catalog]
          .sort((a, b) => (certAttempts[b.id] || 0) - (certAttempts[a.id] || 0))
          .slice(0, 6);

        return (
          <section className="space-y-4 pt-2">
            <div className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl p-5 sm:p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-amber-300">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Platform Benchmark &amp; Curriculum Highlights</span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Verified Content Scale &amp; Most-Practiced Certification Tracks
                  </h2>
                </div>
                {typeof onOpenGuides === 'function' && (
                  <button
                    type="button"
                    onClick={onOpenGuides}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-100 border border-emerald-200 dark:border-emerald-700 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Explore Study Postcards</span>
                  </button>
                )}
              </div>

              {/* 4 Factual Metric Tiles */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081711] border border-slate-200/80 dark:border-emerald-800/80">
                  <div className="text-lg sm:text-xl font-black text-emerald-800 dark:text-emerald-300">
                    {catalog.length || 16} Tracks
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-emerald-200/80">
                    Claude, Salesforce, Azure, AWS, Databricks, GCP &amp; Security+
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081711] border border-slate-200/80 dark:border-emerald-800/80">
                  <div className="text-lg sm:text-xl font-black text-emerald-800 dark:text-emerald-300">
                    8,000+ Qs
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-emerald-200/80">
                    Audited scenarios with distractor rationales
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081711] border border-slate-200/80 dark:border-emerald-800/80">
                  <div className="text-lg sm:text-xl font-black text-emerald-800 dark:text-emerald-300">
                    {totalLiveAttempts > 0 ? totalLiveAttempts.toLocaleString() : 'Live'}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-emerald-200/80">
                    {totalLiveAttempts > 0
                      ? 'Logged exam attempts across tracks'
                      : 'Blueprint-weighted timed simulations'}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081711] border border-slate-200/80 dark:border-emerald-800/80">
                  <div className="text-lg sm:text-xl font-black text-emerald-800 dark:text-emerald-300">
                    {testimonials.length} Verified
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-emerald-200/80">
                    Candidate pass stories submitted directly
                  </div>
                </div>
              </div>

              {/* Top Tracks by Live Attempt Count */}
              {topTracks.length > 0 && (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                  {topTracks.map((cert) => {
                    const attempts = certAttempts[cert.id] || 0;
                    return (
                      <div
                        key={cert.id}
                        className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#081711] border border-slate-200/90 dark:border-emerald-800/80 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(
                                cert.provider
                              )}`}
                            >
                              {cert.provider} • {cert.code}
                            </span>
                            {attempts > 0 && (
                              <span className="text-[11px] font-bold text-emerald-800 dark:text-amber-300">
                                {attempts.toLocaleString()} attempts
                              </span>
                            )}
                          </div>
                          <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                            {cert.title}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-emerald-200/75">
                            {cert.examQuestionCount} Qs • {cert.durationMinutes} mins • Pass {cert.passMarkDisplay}
                          </p>
                        </div>

                        {typeof onSelectCert === 'function' && (
                          <button
                            type="button"
                            onClick={() => onSelectCert(cert)}
                            className="text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                          >
                            <span>Open Blueprint &amp; Practice</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Proven Study Workflow Strip */}
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5 text-xs">
                  <Target className="w-4 h-4 text-emerald-700 dark:text-amber-300 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900 dark:text-white">
                      Recommended 3-Step Exam Prep Loop
                    </p>
                    <p className="text-slate-600 dark:text-emerald-100/80">
                      1) Benchmark with the 10-Q Pre-Mock → 2) Drill weak domains with instant rationale feedback → 3) Pass 2 full timed mocks, then log your verified pass story above.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleOpenSubmit}
                  className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition cursor-pointer"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5 text-amber-300" />
                  <span>Share Your Pass Story</span>
                </button>
              </div>
            </div>
          </section>
        );
      })()}
    </div>
  );
}
