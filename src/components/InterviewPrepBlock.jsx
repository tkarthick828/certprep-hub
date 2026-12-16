import { useState, useEffect } from 'react';
import { Briefcase, AlertCircle, CheckCircle2, Share2, Check } from 'lucide-react';
import { loadTrackBySlug } from '../data/tracks/index.js';

export default function InterviewPrepBlock({ examSlug }) {
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sharedId, setSharedId] = useState(null);

  const handleShare = (scId) => {
    const url = `${window.location.origin}/exams/${examSlug}/#${scId}`;
    navigator.clipboard?.writeText(url);
    setSharedId(scId);
    setTimeout(() => setSharedId(null), 1800);
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadTrackBySlug(examSlug).then((data) => {
      if (!cancelled) {
        setTrack(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [examSlug]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        Loading real-world interview scenarios...
      </div>
    );
  }

  if (!track || !track.interviewScenarios?.length) {
    return null;
  }

  return (
    <section id="interview-scenarios" className="space-y-4">
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <Briefcase className="h-5 w-5 text-emerald-700" />
          Real-World Scenario Interview Prep
        </h2>
        <p className="text-sm text-slate-600">
          Production troubleshooting and architecture scenarios tested in senior technical interviews and certification exams.
        </p>
      </div>

      <div className="space-y-4">
        {track.interviewScenarios.map((sc, idx) => (
          <article
            key={sc.id}
            id={sc.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(sc.contextTags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleShare(sc.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                {sharedId === sc.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    Share Scenario
                  </>
                )}
              </button>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {idx + 1}. {sc.question}
            </h3>

            <details open className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <summary className="cursor-pointer text-sm font-bold text-emerald-900">
                Architectural Answer &amp; Key Signals
              </summary>
              <div className="mt-2.5 space-y-2.5 text-sm text-slate-700">
                <p>{sc.detailedAnswer}</p>
                {sc.keySignals?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {sc.keySignals.map((sig) => (
                      <span
                        key={sig}
                        className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-medium text-emerald-800 border border-emerald-200"
                      >
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                        {sig}
                      </span>
                    ))}
                  </div>
                )}
                {sc.commonMistake && (
                  <p className="flex items-start gap-1.5 rounded-lg bg-amber-50 p-2.5 text-xs font-medium text-amber-900 border border-amber-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>Common Mistake: {sc.commonMistake}</span>
                  </p>
                )}
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
