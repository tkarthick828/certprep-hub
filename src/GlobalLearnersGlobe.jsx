import React, { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { Globe2 } from 'lucide-react';
import { supabase } from './supabaseClient';

const COUNTRY_COORDS = {
  IN: { name: 'India', lat: 20.5937, lng: 78.9629 },
  US: { name: 'United States', lat: 37.0902, lng: -95.7129 },
  GB: { name: 'United Kingdom', lat: 55.3781, lng: -3.436 },
  DE: { name: 'Germany', lat: 51.1657, lng: 10.4515 },
  FR: { name: 'France', lat: 46.2276, lng: 2.2137 },
  CA: { name: 'Canada', lat: 56.1304, lng: -106.3468 },
  AU: { name: 'Australia', lat: -25.2744, lng: 133.7751 },
  SG: { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
  AE: { name: 'UAE', lat: 23.4241, lng: 53.8478 },
  NL: { name: 'Netherlands', lat: 52.1326, lng: 5.2913 },
  JP: { name: 'Japan', lat: 36.2048, lng: 138.2529 },
  BR: { name: 'Brazil', lat: -14.235, lng: -51.9253 },
  SE: { name: 'Sweden', lat: 60.1282, lng: 18.6435 },
  IE: { name: 'Ireland', lat: 53.1424, lng: -7.6921 },
  PL: { name: 'Poland', lat: 51.9194, lng: 19.1451 },
  KR: { name: 'South Korea', lat: 35.9078, lng: 127.7669 },
  ID: { name: 'Indonesia', lat: -0.7893, lng: 113.9213 },
};

function detectLocalCountry() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Calcutta') || tz.includes('Kolkata')) return 'IN';
    if (tz.includes('America/')) return 'US';
    if (tz.includes('London')) return 'GB';
    if (tz.includes('Berlin')) return 'DE';
    if (tz.includes('Singapore')) return 'SG';
    if (tz.includes('Tokyo')) return 'JP';
    if (tz.includes('Sydney') || tz.includes('Melbourne')) return 'AU';
  } catch {}
  return 'IN';
}

export default function GlobalLearnersGlobe() {
  const canvasRef = useRef(null);
  const [countries, setCountries] = useState([]);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const sessionFlag = 'amc_geo_logged_v1';

    async function syncGeoVisits() {
      const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
      const alreadyLogged = isLocal || sessionStorage.getItem(sessionFlag) === '1';

      // 1. Try Cloudflare Pages Function (/api/geo-visit)
      try {
        const res = await fetch('/api/geo-visit', { method: alreadyLogged ? 'GET' : 'POST' });
        if (res.ok) {
          const payload = await res.json();
          if (!alreadyLogged) sessionStorage.setItem(sessionFlag, '1');
          if (!cancelled && Array.isArray(payload.countries) && payload.countries.length > 0) {
            setCountries(payload.countries);
            return;
          }
        }
      } catch {}

      // 2. Try Supabase directly (works both locally and in production)
      if (supabase) {
        try {
          const localCode = detectLocalCountry();
          if (!alreadyLogged) {
            await supabase.rpc('increment_country_visit', { p_country_code: localCode });
            sessionStorage.setItem(sessionFlag, '1');
          }
          const { data } = await supabase
            .from('country_visits')
            .select('country_code, visit_count')
            .order('visit_count', { ascending: false })
            .limit(20);
          if (!cancelled && Array.isArray(data) && data.length > 0) {
            setCountries(data);
            return;
          }
        } catch {}
      }

      // 3. Fallback when offline/unconfigured: show current live session only (1)
      if (!cancelled) {
        setCountries([{ country_code: detectLocalCountry(), visit_count: 1 }]);
      }
    }

    syncGeoVisits();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglReady(false);
        return undefined;
      }
    } catch {
      setWebglReady(false);
      return undefined;
    }

    let globe;
    let animId;
    let phi = 4.6;
    let width = canvas.offsetWidth || 168;
    const onResize = () => {
      if (canvasRef.current) width = canvasRef.current.offsetWidth || 168;
    };
    window.addEventListener('resize', onResize);

    const markers = countries
      .filter((c) => COUNTRY_COORDS[c.country_code])
      .map((c) => ({
        location: [COUNTRY_COORDS[c.country_code].lat, COUNTRY_COORDS[c.country_code].lng],
        size: Math.min(0.095, Math.max(0.05, 0.045 + Math.log10((c.visit_count || 1) + 1) * 0.025)),
      }));

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: 2,
        width: width * 2,
        height: width * 2,
        phi,
        theta: 0.22,
        dark: 1,
        diffuse: 2,
        mapSamples: 16000,
        mapBrightness: 12,
        mapBaseBrightness: 0,
        baseColor: [0.22, 0.85, 0.6],
        markerColor: [0.98, 0.78, 0.16],
        glowColor: [0.1, 0.5, 0.35],
        markers,
      });

      const animate = () => {
        phi += 0.004;
        if (globe && typeof globe.update === 'function') {
          globe.update({ phi, width: width * 2, height: width * 2 });
        }
        animId = requestAnimationFrame(animate);
      };
      animId = requestAnimationFrame(animate);
    } catch {
      setWebglReady(false);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (globe) globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [countries]);

  const totalLearners = countries.reduce((sum, c) => sum + (c.visit_count || 0), 0);

  return (
    <div className="bg-emerald-950 text-white border border-emerald-900 rounded-2xl overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 border-b border-emerald-900/90 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Globe2 className="w-3.5 h-3.5 text-amber-300" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-100">Learners by Country</h3>
        </div>
        {countries.length > 0 && (
          <span className="text-[10px] font-mono text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded-full">
            {totalLearners.toLocaleString()} {'\u2022'} {countries.length} {countries.length === 1 ? 'country' : 'countries'}
          </span>
        )}
      </div>
      <div className="p-3.5 flex flex-col items-center">
        <div className="w-40 h-40 relative flex items-center justify-center">
          {webglReady ? (
            <canvas ref={canvasRef} className="w-full h-full block rounded-full" />
          ) : (
            <svg viewBox="0 0 160 160" className="w-full h-full">
              <defs>
                <radialGradient id="globeGrad" cx="40%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                  <stop offset="70%" stopColor="#064e3b" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#022c22" stopOpacity="1" />
                </radialGradient>
              </defs>
              <circle cx="80" cy="80" r="68" fill="url(#globeGrad)" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />
              <ellipse cx="80" cy="80" rx="68" ry="24" fill="none" stroke="#34d399" strokeOpacity="0.25" strokeWidth="1" />
              <ellipse cx="80" cy="80" rx="68" ry="48" fill="none" stroke="#34d399" strokeOpacity="0.2" strokeWidth="1" />
              <ellipse cx="80" cy="80" rx="26" ry="68" fill="none" stroke="#34d399" strokeOpacity="0.25" strokeWidth="1" />
              <ellipse cx="80" cy="80" rx="52" ry="68" fill="none" stroke="#34d399" strokeOpacity="0.2" strokeWidth="1" />
              <circle cx="108" cy="76" r="4.5" fill="#fbbf24" />
            </svg>
          )}
        </div>
        {countries.length > 0 && (
          <div className="w-full mt-2 pt-2.5 border-t border-emerald-900/80 flex flex-wrap gap-1.5 justify-center">
            {countries.slice(0, 5).map((item) => {
              const meta = COUNTRY_COORDS[item.country_code];
              return (
                <span key={item.country_code} className="inline-flex items-center gap-1 text-[10px] font-mono bg-emerald-900/80 border border-emerald-800 px-2 py-0.5 rounded-full text-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{meta ? meta.name : item.country_code}</span>
                  <span className="text-amber-300 font-bold">{item.visit_count}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

