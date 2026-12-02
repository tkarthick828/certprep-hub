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
};

const DEFAULT_COUNTRIES = [
  { country_code: 'IN', visit_count: 142 },
  { country_code: 'US', visit_count: 89 },
  { country_code: 'GB', visit_count: 34 },
  { country_code: 'DE', visit_count: 27 },
  { country_code: 'SG', visit_count: 19 },
  { country_code: 'CA', visit_count: 16 },
];

export default function GlobalLearnersGlobe() {
  const canvasRef = useRef(null);
  const [countries, setCountries] = useState(DEFAULT_COUNTRIES);

  useEffect(() => {
    let cancelled = false;
    const sessionFlag = 'amc_geo_logged_v1';
    async function syncGeoVisits() {
      try {
        const alreadyLogged = sessionStorage.getItem(sessionFlag) === '1';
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
      if (supabase) {
        const { data } = await supabase
          .from('country_visits')
          .select('country_code, visit_count')
          .order('visit_count', { ascending: false })
          .limit(20);
        if (!cancelled && Array.isArray(data) && data.length > 0) setCountries(data);
      }
    }
    syncGeoVisits();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    let phi = 1.2;
    let width = canvasRef.current.offsetWidth || 200;
    const onResize = () => { if (canvasRef.current) width = canvasRef.current.offsetWidth || 200; };
    window.addEventListener('resize', onResize);

    const markers = countries
      .filter((c) => COUNTRY_COORDS[c.country_code])
      .map((c) => ({
        location: [COUNTRY_COORDS[c.country_code].lat, COUNTRY_COORDS[c.country_code].lng],
        size: Math.min(0.09, Math.max(0.035, 0.03 + Math.log10((c.visit_count || 1) + 1) * 0.025)),
      }));

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 1.2,
      theta: 0.22,
      dark: 1,
      diffuse: 1.8,
      mapSamples: 16000,
      mapBrightness: 10,
      baseColor: [0.22, 0.72, 0.52],
      markerColor: [0.98, 0.75, 0.14],
      glowColor: [0.08, 0.45, 0.32],
      markers,
      onRender: (state) => {
        state.phi = phi;
        phi += 0.004;
        state.width = width * 2;
        state.height = width * 2;
      },
    });
    return () => { globe.destroy(); window.removeEventListener('resize', onResize); };
  }, [countries]);

  return (
    <div className="bg-emerald-950 text-white border border-emerald-900 rounded-2xl overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 border-b border-emerald-900/90 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Globe2 className="w-3.5 h-3.5 text-amber-300" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-100">Global Learners Live</h3>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-900/80 px-2 py-0.5 rounded-full">
          {countries.length} countries
        </span>
      </div>
      <div className="p-3.5 flex flex-col items-center">
        <div className="w-44 h-44 relative flex items-center justify-center">
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%', aspectRatio: '1' }} />
        </div>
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
      </div>
    </div>
  );
}
