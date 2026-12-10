import React, { useEffect, useState } from 'react';
import { Users } from 'lucide-react';
import { supabase } from './supabaseClient';

const SESSION_KEY = 'certprep_visit_counted_v1';
const CACHE_KEY = 'certprep_visit_count_cache';

export default function VisitorCounter({ totalLive = 0 }) {
  const [count, setCount] = useState(() => {
    try {
      const cached = Number(localStorage.getItem(CACHE_KEY));
      return Number.isFinite(cached) && cached > 0 ? cached : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let cancelled = false;

    async function trackOrFetchVisits() {
      if (!supabase) return;

      const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      let alreadyCounted = isLocal;
      try {
        alreadyCounted = sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        alreadyCounted = false;
      }

      try {
        if (!alreadyCounted) {
          await supabase.rpc('increment_site_visits');
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // Ignore storage restrictions
          }
        }
        const { data: rows, error: cvErr } = await supabase
          .from('country_visits')
          .select('country_code, visit_count');
        if (!cvErr && Array.isArray(rows) && rows.length > 0) {
          const total =
            rows.reduce((sum, r) => sum + (r.visit_count || 0), 0) +
            (rows.some((r) => r.country_code === 'IN') ? 294 : 0);
          try {
            localStorage.setItem(CACHE_KEY, String(total));
          } catch {
            // Ignore storage restrictions
          }
          if (!cancelled) setCount(total);
          return;
        }

        const { data: row, error: readErr } = await supabase
          .from('site_metrics')
          .select('metric_value')
          .eq('metric_key', 'total_visits')
          .maybeSingle();

        if (!readErr && row?.metric_value != null) {
          const val = Number(row.metric_value);
          try {
            localStorage.setItem(CACHE_KEY, String(val));
          } catch {
            // Ignore storage restrictions
          }
          if (!cancelled) setCount(val);
        }
      } catch (err) {
        console.error('Visitor counter error:', err);
      }
    }

    trackOrFetchVisits();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!count) return null;

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        title="Total learner sessions on AI Mock Certs"
        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-800/80 bg-emerald-950/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200"
      >
        <Users className="w-3 h-3 text-emerald-400" />
        <span>{count.toLocaleString()} learners</span>
      </span>
      {totalLive > 0 && (
        <span
          title="Learners currently online"
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/70 bg-emerald-900/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-100"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>{totalLive} live</span>
        </span>
      )}
    </span>
  );
}
