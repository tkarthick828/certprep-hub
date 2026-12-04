import { useState, useEffect, useMemo, useRef } from 'react';
import {
  FilePlus2,
  X,
  Send,
  ThumbsUp,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  Search,
} from 'lucide-react';
import { supabase } from './supabaseClient';

const LOCAL_REQUESTS_KEY = 'certprep_cert_requests_v1';
const LOCAL_VOTED_KEY = 'certprep_voted_cert_requests_v1';

const PROVIDER_OPTIONS = [
  'AWS',
  'Microsoft Azure',
  'Google Cloud',
  'Salesforce',
  'Databricks',
  'Anthropic',
  'CompTIA',
  'GitHub',
  'Kubernetes / CNCF',
  'HashiCorp',
  'PMI / Agile',
  'Other',
];

let certRequestsTableUnavailable = false;

function normalizeExamName(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function isMissingRelationError(error) {
  if (!error) return false;
  const code = String(error.code || '');
  const msg = String(error.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('could not find the table') ||
    msg.includes('does not exist')
  );
}

function loadLocalRequests() {
  try {
    const raw = localStorage.getItem(LOCAL_REQUESTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalRequests(items) {
  try {
    localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify(items.slice(0, 100)));
  } catch {
    // Ignore storage errors
  }
}

function loadVotedKeys() {
  try {
    const raw = localStorage.getItem(LOCAL_VOTED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveVotedKeys(setVal) {
  try {
    localStorage.setItem(LOCAL_VOTED_KEY, JSON.stringify(Array.from(setVal).slice(0, 200)));
  } catch {
    // Ignore storage errors
  }
}

function sortRequests(items) {
  return [...items].sort((a, b) => {
    const voteDiff = (b.upvotes || 1) - (a.upvotes || 1);
    if (voteDiff !== 0) return voteDiff;
    return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
  });
}

function getStatusBadge(status) {
  switch (status) {
    case 'planned':
      return {
        label: 'Planned',
        cls: 'bg-sky-100 text-sky-900 border-sky-200 dark:bg-sky-950 dark:text-sky-200 dark:border-sky-800',
      };
    case 'in_progress':
      return {
        label: 'Building',
        cls: 'bg-amber-100 text-amber-950 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800',
      };
    case 'live':
      return {
        label: 'Live',
        cls: 'bg-emerald-100 text-emerald-900 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-200 dark:border-emerald-700',
      };
    default:
      return {
        label: 'Requested',
        cls: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800',
      };
  }
}

export default function RequestCertModal({
  isOpen,
  onClose,
  initialQuery = '',
  catalog = [],
  user = null,
  pageContext = 'home',
  onSelectCert,
}) {
  const [examName, setExamName] = useState('');
  const [provider, setProvider] = useState('AWS');
  const [notes, setNotes] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedbackState, setFeedbackState] = useState(null); // { type: 'success' | 'info' | 'error', text: string }
  const [requests, setRequests] = useState(() => sortRequests(loadLocalRequests()));
  const [loadingList, setLoadingList] = useState(false);
  const [votedKeys, setVotedKeys] = useState(() => loadVotedKeys());
  const [boardFilter, setBoardFilter] = useState('');

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Reset form state cleanly whenever opened
  useEffect(() => {
    if (!isOpen) return undefined;
    const trimmedInit = String(initialQuery || '').trim();
    setExamName(trimmedInit);
    setBoardFilter('');
    setNotes('');
    setFeedbackState(null);
    setEmail(user?.email || '');

    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, initialQuery, user?.email]);

  // Load community certificate requests (Supabase `cert_requests` when migrated, localStorage fallback otherwise)
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const loadRequests = async () => {
      const localItems = loadLocalRequests();
      if (!supabase || certRequestsTableUnavailable) {
        setRequests(sortRequests(localItems));
        return;
      }

      setLoadingList(true);
      try {
        const { data, error } = await supabase
          .from('cert_requests')
          .select('*')
          .order('upvotes', { ascending: false })
          .order('created_at', { ascending: false })
          .limit(50);

        if (cancelled) return;

        if (error) {
          if (isMissingRelationError(error)) {
            certRequestsTableUnavailable = true;
          }
          setRequests(sortRequests(localItems));
        } else {
          const remoteRows = Array.isArray(data) ? data : [];
          // Merge any unsynced local-only rows without duplicating normalized names
          const remoteNorms = new Set(remoteRows.map((r) => r.normalized_name || normalizeExamName(r.exam_name)));
          const localOnly = localItems.filter(
            (item) => !remoteNorms.has(item.normalized_name || normalizeExamName(item.exam_name))
          );
          const merged = sortRequests([...remoteRows, ...localOnly]);
          setRequests(merged);
        }
      } catch {
        if (!cancelled) {
          setRequests(sortRequests(localItems));
        }
      } finally {
        if (!cancelled) setLoadingList(false);
      }
    };

    loadRequests();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  // Check if the typed exam already exists in the live catalog
  const existingCatalogMatch = useMemo(() => {
    const q = normalizeExamName(examName);
    if (q.length < 2) return null;
    return (
      catalog.find(
        (c) =>
          normalizeExamName(c.code) === q ||
          normalizeExamName(c.id) === q ||
          normalizeExamName(c.title) === q
      ) || null
    );
  }, [examName, catalog]);

  const filteredRequests = useMemo(() => {
    const q = normalizeExamName(boardFilter);
    if (!q) return requests;
    return requests.filter(
      (r) =>
        normalizeExamName(r.exam_name).includes(q) ||
        normalizeExamName(r.provider).includes(q)
    );
  }, [requests, boardFilter]);

  const persistVoteLocally = (req) => {
    const norm = req.normalized_name || normalizeExamName(req.exam_name);
    const nextVoted = new Set(votedKeys);
    if (req.id) nextVoted.add(req.id);
    if (norm) nextVoted.add(norm);
    setVotedKeys(nextVoted);
    saveVotedKeys(nextVoted);
  };

  const hasVotedFor = (req) => {
    const norm = req.normalized_name || normalizeExamName(req.exam_name);
    return (req.id && votedKeys.has(req.id)) || (norm && votedKeys.has(norm));
  };

  const handleUpvote = async (req) => {
    if (!req || hasVotedFor(req)) return;

    persistVoteLocally(req);

    const norm = req.normalized_name || normalizeExamName(req.exam_name);
    setRequests((prev) => {
      const updated = sortRequests(
        prev.map((item) =>
          (item.id && item.id === req.id) ||
          (item.normalized_name || normalizeExamName(item.exam_name)) === norm
            ? { ...item, upvotes: (item.upvotes || 1) + 1 }
            : item
        )
      );
      saveLocalRequests(updated);
      return updated;
    });

    if (
      supabase &&
      !certRequestsTableUnavailable &&
      req.id &&
      !String(req.id).startsWith('local-')
    ) {
      try {
        const { error } = await supabase.rpc('increment_cert_request_upvote', {
          target_id: req.id,
        });
        if (error && isMissingRelationError(error)) {
          certRequestsTableUnavailable = true;
        }
      } catch {
        // Optimistic local count already updated
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedName = examName.trim().slice(0, 120);
    const norm = normalizeExamName(cleanedName);

    if (cleanedName.length < 2) {
      setFeedbackState({
        type: 'error',
        text: 'Please enter the certificate code or name (at least 2 characters).',
      });
      return;
    }

    // Check if already requested -> convert smoothly into an upvote
    const existingReq = requests.find(
      (r) => (r.normalized_name || normalizeExamName(r.exam_name)) === norm
    );

    if (existingReq) {
      if (hasVotedFor(existingReq)) {
        setFeedbackState({
          type: 'info',
          text: `"${existingReq.exam_name}" is already on the wishlist and has your vote.`,
        });
      } else {
        await handleUpvote(existingReq);
        setFeedbackState({
          type: 'success',
          text: `"${existingReq.exam_name}" was already requested — your upvote was added!`,
        });
      }
      setExamName('');
      setNotes('');
      return;
    }

    setSubmitting(true);
    setFeedbackState(null);

    const contactEmail = (email.trim() || user?.email || '').slice(0, 160) || null;
    const cleanedNotes = notes.trim().slice(0, 400) || null;

    const localRecord = {
      id: `local-${Date.now()}`,
      exam_name: cleanedName,
      normalized_name: norm,
      provider,
      notes: cleanedNotes,
      contact_email: contactEmail,
      user_id: user?.id || null,
      upvotes: 1,
      status: 'requested',
      created_at: new Date().toISOString(),
    };

    try {
      let savedRecord = localRecord;
      let storedIn = 'local';

      if (supabase && !certRequestsTableUnavailable) {
        const { data, error } = await supabase
          .from('cert_requests')
          .insert({
            exam_name: cleanedName,
            normalized_name: norm,
            provider,
            notes: cleanedNotes,
            contact_email: contactEmail,
            user_id: user?.id || null,
            upvotes: 1,
          })
          .select()
          .single();

        if (!error && data) {
          savedRecord = data;
          storedIn = 'cert_requests';
        } else if (error?.code === '23505') {
          // Concurrent insert matched normalized_name; fetch and upvote
          const { data: matched } = await supabase
            .from('cert_requests')
            .select('*')
            .eq('normalized_name', norm)
            .maybeSingle();

          if (matched) {
            setRequests((prev) => sortRequests([matched, ...prev.filter((p) => p.normalized_name !== norm)]));
            await handleUpvote(matched);
            setFeedbackState({
              type: 'success',
              text: `"${matched.exam_name}" was just requested — added your upvote!`,
            });
            setExamName('');
            setNotes('');
            setSubmitting(false);
            return;
          }
        } else if (error) {
          if (isMissingRelationError(error)) {
            certRequestsTableUnavailable = true;
          }
        }
      }

      // Always fall back to `site_feedback` if `cert_requests` wasn't created yet
      if (supabase && storedIn !== 'cert_requests') {
        const summaryLines = [
          `Certificate: ${cleanedName}`,
          `Provider: ${provider}`,
          cleanedNotes ? `Notes: ${cleanedNotes}` : null,
        ].filter(Boolean);

        const { error: fbErr } = await supabase.from('site_feedback').insert({
          category: 'Cert Request',
          message: summaryLines.join(' | '),
          page_context: pageContext || 'home',
          contact_email: contactEmail,
          user_id: user?.id || null,
        });

        if (!fbErr) {
          storedIn = 'site_feedback';
        }
      }

      setRequests((prev) => {
        const updated = sortRequests([
          savedRecord,
          ...prev.filter((r) => (r.normalized_name || normalizeExamName(r.exam_name)) !== norm),
        ]);
        saveLocalRequests(updated);
        return updated;
      });
      persistVoteLocally(savedRecord);

      setExamName('');
      setNotes('');
      setFeedbackState({
        type: 'success',
        text:
          storedIn === 'local'
            ? `Saved request for "${cleanedName}".`
            : `Request submitted for "${cleanedName}"! You can track & upvote it on the right.`,
      });
    } catch (err) {
      setFeedbackState({
        type: 'error',
        text: err?.message || 'Could not submit request right now. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Request a Certification"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-3xl shadow-2xl my-auto text-slate-900 dark:text-white">
        {/* Top Modal Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-4 border-b border-emerald-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center shrink-0 shadow-xs">
              <FilePlus2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold tracking-tight truncate">
                Request a Certification
              </h2>
              <p className="text-[11px] sm:text-xs text-emerald-200/85 truncate">
                Can&apos;t find your target exam? Request a new track or upvote community requests.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close request certificate modal"
            className="p-2 rounded-xl bg-emerald-900/70 hover:bg-emerald-800 text-emerald-100 transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Two-Column Body: Submit Request + Community Wishlist */}
        <div className="grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-emerald-800/80">
          {/* Left: Submission Form */}
          <form onSubmit={handleSubmit} className="md:col-span-6 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Submit Exam Request
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-emerald-200/70">
                No sign-in required
              </span>
            </div>

            {feedbackState && (
              <div
                className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  feedbackState.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100'
                    : feedbackState.type === 'info'
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-700/70 text-amber-950 dark:text-amber-200'
                      : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                }`}
              >
                {feedbackState.type === 'error' ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                )}
                <span>{feedbackState.text}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="request-cert-name"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-200/85 mb-1.5"
              >
                Certificate Code or Name *
              </label>
              <input
                id="request-cert-name"
                type="text"
                required
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="e.g., AZ-104, CKA, AWS MLS-C01, CISSP..."
                className="w-full rounded-xl border border-slate-300 dark:border-emerald-800 bg-slate-50 dark:bg-[#081711] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />

              {existingCatalogMatch && (
                <div className="mt-2 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-700 flex items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-900 dark:text-emerald-100 font-medium">
                    <strong>{existingCatalogMatch.code}</strong> is already live on CertPrep Hub!
                  </span>
                  {typeof onSelectCert === 'function' && (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCert(existingCatalogMatch);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold shrink-0 cursor-pointer"
                    >
                      Open <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="request-cert-provider"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-200/85 mb-1.5"
                >
                  Provider / Vendor
                </label>
                <select
                  id="request-cert-provider"
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-emerald-800 bg-slate-50 dark:bg-[#081711] px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {PROVIDER_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="request-cert-email"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-200/85 mb-1.5"
                >
                  Notify Email (optional)
                </label>
                <input
                  id="request-cert-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-emerald-800 bg-slate-50 dark:bg-[#081711] px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="request-cert-notes"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-emerald-200/85 mb-1.5"
              >
                Notes or Target Exam Date (optional)
              </label>
              <textarea
                id="request-cert-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific domains, difficulty level, or timeline?"
                className="w-full rounded-xl border border-slate-300 dark:border-emerald-800 bg-slate-50 dark:bg-[#081711] px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Submitting Request...' : 'Submit Certificate Request'}</span>
            </button>
          </form>

          {/* Right: Community Requested Certs + Upvoting */}
          <div className="md:col-span-6 p-5 sm:p-6 bg-slate-50/70 dark:bg-[#081711] flex flex-col gap-3 max-h-[460px]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-emerald-200 flex items-center gap-1.5">
                <ThumbsUp className="w-3.5 h-3.5 text-emerald-600 dark:text-amber-300" />
                Most Requested ({requests.length})
              </h3>
              <span className="text-[11px] text-slate-500 dark:text-emerald-300/70">
                Top votes get built next
              </span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={boardFilter}
                onChange={(e) => setBoardFilter(e.target.value)}
                placeholder="Filter requested certs..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-emerald-800 bg-white dark:bg-[#0B1F17] text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {loadingList ? (
                <div className="py-10 text-center text-xs text-slate-500 dark:text-emerald-200/70">
                  Loading requested certificates...
                </div>
              ) : filteredRequests.length === 0 ? (
                <div className="py-10 px-4 text-center rounded-2xl border border-dashed border-slate-200 dark:border-emerald-800/80 text-xs text-slate-500 dark:text-emerald-200/75 space-y-1">
                  <p className="font-semibold text-slate-700 dark:text-emerald-100">
                    {boardFilter
                      ? `No requests matched "${boardFilter}".`
                      : 'No certificate requests yet.'}
                  </p>
                  <p>Be the first to request an exam track using the form!</p>
                </div>
              ) : (
                filteredRequests.map((req) => {
                  const voted = hasVotedFor(req);
                  const badge = getStatusBadge(req.status);
                  return (
                    <div
                      key={req.id || req.normalized_name || req.exam_name}
                      className="p-3 rounded-2xl bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                            {req.exam_name}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-emerald-200/75 flex items-center gap-2">
                          <span>{req.provider || 'Other'}</span>
                          {req.notes && <span className="truncate">• {req.notes}</span>}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleUpvote(req)}
                        disabled={voted}
                        aria-label={`Upvote ${req.exam_name}`}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 transition cursor-pointer ${
                          voted
                            ? 'bg-emerald-700 text-white border-emerald-700 cursor-default'
                            : 'bg-slate-50 dark:bg-emerald-950/70 text-slate-700 dark:text-emerald-100 border-slate-200 dark:border-emerald-800 hover:border-emerald-500 hover:text-emerald-800 dark:hover:text-amber-300'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{req.upvotes || 1}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
