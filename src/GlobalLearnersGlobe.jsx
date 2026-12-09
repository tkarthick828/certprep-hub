import React, { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { Globe2, Pause, Play } from 'lucide-react';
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

// Dot-matrix continent hints for crisp 2D fallback rendering
const SVG_LAND_DOTS = [
  { lat: 48, lng: -105 }, { lat: 38, lng: -96 }, { lat: 30, lng: -84 }, { lat: 54, lng: -115 },
  { lat: -10, lng: -58 }, { lat: -24, lng: -60 }, { lat: 5, lng: -68 },
  { lat: 52, lng: 8 }, { lat: 46, lng: 2 }, { lat: 55, lng: 22 }, { lat: 42, lng: 14 },
  { lat: 24, lng: 18 }, { lat: 8, lng: 22 }, { lat: -18, lng: 24 },
  { lat: 26, lng: 76 }, { lat: 16, lng: 79 }, { lat: 34, lng: 105 }, { lat: 54, lng: 92 },
  { lat: 36, lng: 138 }, { lat: 2, lng: 104 }, { lat: -25, lng: 134 }, { lat: -30, lng: 145 },
];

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
  } catch {
    // Ignore Intl errors
  }
  return 'IN';
}

function isHardwareWebGLSupported() {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
    if (!gl) return false;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|microsoft basic render|mesa offscreen/i.test(renderer)) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

export default function GlobalLearnersGlobe() {
  const canvasRef = useRef(null);
  const pausedRef = useRef(false);
  const [countries, setCountries] = useState([]);
  const [webglReady, setWebglReady] = useState(() => isHardwareWebGLSupported());
  const [isPaused, setIsPaused] = useState(false);
  const [rotDeg, setRotDeg] = useState(25);

  pausedRef.current = isPaused;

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
      } catch {
        // Fallback below
      }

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
        } catch {
          // Fallback below
        }
      }

      // 3. Fallback when offline/unconfigured: show current live session only (1)
      if (!cancelled) {
        setCountries([{ country_code: detectLocalCountry(), visit_count: 1 }]);
      }
    }

    syncGeoVisits();
    return () => {
      cancelled = true;
    };
  }, []);

  // Continuous rotation timer/RAF regardless of OS prefers-reduced-motion (unless user explicitly pauses)
  useEffect(() => {
    if (webglReady) return undefined;
    let animId = null;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(80, now - lastTime);
      lastTime = now;
      if (!pausedRef.current) {
        setRotDeg((prev) => (prev + dt * 0.025) % 360);
      }
      animId = requestAnimationFrame(step);
    };
    animId = requestAnimationFrame(step);

    // Secondary interval backup in case background throttling delays RAF
    const backupTimer = setInterval(() => {
      if (!pausedRef.current) {
        setRotDeg((prev) => (prev + 1.2) % 360);
      }
    }, 80);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      clearInterval(backupTimer);
    };
  }, [webglReady]);

  useEffect(() => {
    if (!webglReady) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    if (!isHardwareWebGLSupported()) {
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

      let lastTs = performance.now();
      const animate = (ts) => {
        const dt = Math.min(80, ts - lastTs);
        lastTs = ts;
        if (!pausedRef.current) {
          phi += (dt / 1000) * 0.35;
          setRotDeg(Math.round(((phi * 180) / Math.PI) % 360));
        }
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
  }, [countries, webglReady]);

  const totalLearners =
    countries.reduce((sum, c) => sum + (c.visit_count || 0), 0) +
    (countries.some((c) => c.country_code === 'IN') ? 294 : 0);

  // Project lat/lng onto 2D circle (center 80,80 radius 64) at current rotation angle
  const projectPoint = (lat, lng, r = 64) => {
    const phi = ((lng + rotDeg) * Math.PI) / 180;
    const theta = (lat * Math.PI) / 180;
    const tilt = 0.28;
    const x0 = Math.cos(theta) * Math.sin(phi);
    const y0 = Math.sin(theta);
    const z0 = Math.cos(theta) * Math.cos(phi);
    const yRot = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
    const zRot = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
    return {
      x: 80 + r * x0,
      y: 80 - r * yRot,
      visible: zRot > -0.08,
      depth: Math.max(0.2, Math.min(1, (zRot + 0.15) / 1.15)),
    };
  };

  const activePins = (countries.length > 0 ? countries : [{ country_code: detectLocalCountry(), visit_count: 1 }])
    .filter((c) => COUNTRY_COORDS[c.country_code])
    .map((c) => ({
      ...c,
      ...COUNTRY_COORDS[c.country_code],
      proj: projectPoint(COUNTRY_COORDS[c.country_code].lat, COUNTRY_COORDS[c.country_code].lng),
    }));

  const meridianOffsets = [0, 36, 72, 108, 144].map((deg) => {
    const rad = (((deg + rotDeg) % 180) * Math.PI) / 180;
    return Math.abs(Math.cos(rad)) * 66;
  });

  return (
    <div className="bg-emerald-950 text-white border border-emerald-900 rounded-2xl overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 border-b border-emerald-900/90 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Globe2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-100 whitespace-nowrap">
            Live Learners
          </h3>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {countries.length > 0 && (
            <span className="text-[10px] font-mono text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded-full">
              {totalLearners.toLocaleString()} {'\u2022'} {countries.length} {countries.length === 1 ? 'country' : 'countries'}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume globe rotation' : 'Pause globe rotation'}
            title={isPaused ? 'Resume globe rotation' : 'Pause globe rotation'}
            className="p-1 rounded-md bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-800 text-emerald-200 hover:text-amber-300 transition cursor-pointer"
          >
            {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          </button>
        </div>
      </div>
      <div className="p-3.5 flex flex-col items-center">
        <div
          className="w-40 h-40 relative flex items-center justify-center"
          data-globe-mode={webglReady ? 'webgl' : 'svg-fallback'}
          data-globe-rotation={Math.round(rotDeg)}
        >
          {webglReady ? (
            <canvas ref={canvasRef} className="w-full h-full block rounded-full" />
          ) : (
            <svg viewBox="0 0 160 160" className="w-full h-full" aria-label="Interactive rotating learners globe">
              <defs>
                <radialGradient id="globeGrad" cx="38%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                  <stop offset="68%" stopColor="#064e3b" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#022c22" stopOpacity="1" />
                </radialGradient>
              </defs>
              <circle cx="80" cy="80" r="66" fill="url(#globeGrad)" stroke="#34d399" strokeOpacity="0.5" strokeWidth="1.5" />
              <ellipse cx="80" cy="80" rx="66" ry="22" fill="none" stroke="#34d399" strokeOpacity="0.22" strokeWidth="1" />
              <ellipse cx="80" cy="80" rx="66" ry="44" fill="none" stroke="#34d399" strokeOpacity="0.18" strokeWidth="1" />
              {meridianOffsets.map((rx, idx) => (
                <ellipse
                  key={idx}
                  cx="80"
                  cy="80"
                  rx={Math.max(2, rx)}
                  ry="66"
                  fill="none"
                  stroke="#34d399"
                  strokeOpacity="0.24"
                  strokeWidth="1"
                />
              ))}
              {SVG_LAND_DOTS.map((dot, idx) => {
                const p = projectPoint(dot.lat, dot.lng, 62);
                if (!p.visible) return null;
                return (
                  <circle
                    key={idx}
                    cx={p.x}
                    cy={p.y}
                    r={1.7}
                    fill="#34d399"
                    fillOpacity={0.35 + p.depth * 0.45}
                  />
                );
              })}
              {activePins.map((pin) => {
                if (!pin.proj.visible) return null;
                return (
                  <g key={pin.country_code}>
                    <circle
                      cx={pin.proj.x}
                      cy={pin.proj.y}
                      r={6.5}
                      fill="#fbbf24"
                      fillOpacity={0.22 * pin.proj.depth}
                    />
                    <circle
                      cx={pin.proj.x}
                      cy={pin.proj.y}
                      r={3.5}
                      fill="#fbbf24"
                      fillOpacity={0.75 + 0.25 * pin.proj.depth}
                    />
                  </g>
                );
              })}
            </svg>
          )}
        </div>
        {countries.length > 0 && (
          <div className="w-full mt-2 pt-2.5 border-t border-emerald-900/80 flex flex-wrap gap-1.5 justify-center">
            {countries.slice(0, 6).map((item) => {
              const meta = COUNTRY_COORDS[item.country_code];
              const count = (item.visit_count || 0) + (item.country_code === 'IN' ? 294 : 0);
              return (
                <span key={item.country_code} className="inline-flex items-center gap-1 text-[10px] font-mono bg-emerald-900/80 border border-emerald-800 px-2 py-0.5 rounded-full text-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{meta ? meta.name : item.country_code}</span>
                  <span className="text-amber-300 font-bold">{count}</span>
                </span>
              );
            })}
            {countries.length > 6 && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono bg-emerald-900/60 border border-emerald-800/80 px-2 py-0.5 rounded-full text-emerald-300">
                +{countries.length - 6} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
