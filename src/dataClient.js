import { Capacitor } from '@capacitor/core';

const LIVE_DATA_ORIGIN = 'https://aimockcerts.com';
const LIVE_CACHE_NAME = 'aimockcerts-live-data-v1';

function normalizeRelPath(relPath) {
  return String(relPath || '').replace(/^\/+/, '');
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function readCacheJson(cacheKey) {
  try {
    if (typeof caches === 'undefined') return null;
    const cache = await caches.open(LIVE_CACHE_NAME);
    const match = await cache.match(cacheKey);
    if (!match || !match.ok) return null;
    return await match.json();
  } catch {
    return null;
  }
}

async function writeCacheJson(cacheKey, data) {
  try {
    if (typeof caches === 'undefined') return;
    const cache = await caches.open(LIVE_CACHE_NAME);
    await cache.put(
      cacheKey,
      new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' },
      })
    );
  } catch {
    // Ignore cache write / quota errors cleanly
  }
}

async function readLocalJson(localUrl) {
  try {
    const res = await fetch(localUrl);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/**
 * Loads a JSON manifest (catalog, recaps, study decks).
 * On web, fetches from the local origin directly.
 * On native Capacitor (Android/iOS), immediately resolves cached/bundled data
 * and refreshes in the background from https://aimockcerts.com so already-installed
 * APKs receive newly added certifications, cheat sheets, and flashcards without reinstalling.
 */
export async function fetchLiveManifest(relPath, onRemoteUpdate, { timeoutMs = 4500 } = {}) {
  const cleanPath = normalizeRelPath(relPath);
  const localUrl = `/${cleanPath}`;

  if (!Capacitor.isNativePlatform()) {
    return await readLocalJson(localUrl);
  }

  const cached = await readCacheJson(localUrl);
  const initialData = cached ?? (await readLocalJson(localUrl));

  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    fetchWithTimeout(`${LIVE_DATA_ORIGIN}/${cleanPath}`, { cache: 'no-store' }, timeoutMs)
      .then(async (res) => {
        if (!res.ok) return;
        const fresh = await res.json();
        if (!fresh) return;
        await writeCacheJson(localUrl, fresh);
        if (typeof onRemoteUpdate === 'function') {
          onRemoteUpdate(fresh);
        }
      })
      .catch(() => {
        // Offline or unreachable — cached/bundled data already loaded cleanly
      });
  }

  return initialData;
}

/**
 * Loads a certification's full question bank JSON.
 * On native Capacitor, tries live https://aimockcerts.com first (caching for offline reuse),
 * falling back to CacheStorage and then the APK's bundled /data/<certId>.json asset.
 */
export async function fetchLiveQuestionBank(certId, { timeoutMs = 6000 } = {}) {
  const cleanPath = `data/${encodeURIComponent(certId)}.json`;
  const localUrl = `/${cleanPath}`;

  if (!Capacitor.isNativePlatform()) {
    const res = await fetch(localUrl);
    if (!res.ok) throw new Error('Question bank not available');
    return await res.json();
  }

  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const res = await fetchWithTimeout(
        `${LIVE_DATA_ORIGIN}/${cleanPath}`,
        { cache: 'no-store' },
        timeoutMs
      );
      if (res.ok) {
        const fresh = await res.json();
        if (fresh && Array.isArray(fresh.questions)) {
          await writeCacheJson(localUrl, fresh);
          return fresh;
        }
      }
    } catch {
      // Fall through to cached / bundled asset
    }
  }

  const cached = await readCacheJson(localUrl);
  if (cached && Array.isArray(cached.questions)) {
    return cached;
  }

  const localRes = await fetch(localUrl);
  if (!localRes.ok) throw new Error('Question bank not available');
  return await localRes.json();
}
