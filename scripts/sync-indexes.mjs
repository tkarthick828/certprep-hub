import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'public/data/catalog.json'), 'utf8'));
const certs = Array.isArray(catalog) ? catalog : catalog.certs || [];

const guidesDir = path.join(root, 'src/data/guides');
const tracksDir = path.join(root, 'src/data/tracks');

const guidesIndex = [];
const tracksIndex = [];

for (const cert of certs) {
  const id = cert.id;
  const gPath = path.join(guidesDir, `${id}.js`);
  if (fs.existsSync(gPath)) {
    const mod = await import(pathToFileURL(gPath).href);
    const guide = mod.guide || mod.default;
    const topics = Array.isArray(guide?.topics) ? guide.topics : [];
    const firstSummaryRaw = topics[0]?.summary || topics[0]?.front || topics[0]?.coreConcept || cert.description || '';
    const firstSummary = firstSummaryRaw.length > 140
      ? firstSummaryRaw.slice(0, 137) + '...'
      : firstSummaryRaw;
    const tags = Array.isArray(cert.domains) && cert.domains.length > 0
      ? cert.domains.slice(0, 4).map(d => (typeof d === 'string' ? d : d.name)).filter(Boolean)
      : [...new Set(topics.map(t => t.domain).filter(Boolean))].slice(0, 4);
    const topicCount = topics.length;
    const readingTime = `${Math.max(10, Math.round(topicCount * 1.5))} min`;
    guidesIndex.push({
      id,
      slug: id,
      code: guide?.code || cert.code,
      title: guide?.title || cert.title,
      provider: guide?.provider || cert.provider,
      topicCount,
      readingTime,
      summary: firstSummary,
      tags,
      updatedAt: guide?.updatedAt || '2026-12-22',
    });
  } else {
    console.warn(`Missing guide file: ${gPath}`);
  }

  const tPath = path.join(tracksDir, `${id}.js`);
  if (fs.existsSync(tPath)) {
    const mod = await import(pathToFileURL(tPath).href);
    const track = mod.track || mod.default;
    const cheatSheetCount = Array.isArray(track?.interactiveItems) ? track.interactiveItems.length : 0;
    const scenarioCount = Array.isArray(track?.interviewScenarios) ? track.interviewScenarios.length : 0;
    tracksIndex.push({
      id,
      slug: id,
      code: track?.code || cert.code,
      title: track?.title || cert.title,
      provider: track?.provider || cert.provider,
      cheatSheetCount,
      scenarioCount,
    });
  } else {
    console.warn(`Missing track file: ${tPath}`);
  }
}

const guidesContent = `export const GUIDES_INDEX = ${JSON.stringify(guidesIndex, null, 2)};

export const guideLoaders = import.meta.glob('./*.js');

export async function loadGuideBySlug(slug) {
  const key = \`./\${slug}.js\`;
  const loader = guideLoaders[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.guide || mod.default || null;
}
`;

const tracksContent = `export const TRACKS_INDEX = ${JSON.stringify(tracksIndex, null, 2)};

export const trackLoaders = import.meta.glob('./*.js');

export async function loadTrackBySlug(slug) {
  const key = \`./\${slug}.js\`;
  const loader = trackLoaders[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.track || mod.default || null;
}
`;

fs.writeFileSync(path.join(guidesDir, 'index.js'), guidesContent, 'utf8');
fs.writeFileSync(path.join(tracksDir, 'index.js'), tracksContent, 'utf8');

console.log(`Synced GUIDES_INDEX: ${guidesIndex.length} entries`);
console.log(`Synced TRACKS_INDEX: ${tracksIndex.length} entries`);
