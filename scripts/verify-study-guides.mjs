import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';
import { STUDY_DECKS } from '../src/studyDecksData.js';

const API_KEY = process.env.GEMINI_API_KEY;
const MODELS = ['gemini-4-hydrogen', 'gemini-4-carbon', 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash'];

const args = process.argv.slice(2);
const targetId = args.find((a) => !a.startsWith('--'));
const sampleIdx = args.indexOf('--sample');
const SAMPLE_SIZE = sampleIdx !== -1 ? Number(args[sampleIdx + 1]) || 10 : 10;

// 1. Structural & Domain Coverage Audit (runs offline on all 37 decks)
const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'catalog.json'), 'utf-8'));
const byId = new Map(catalog.map((c) => [c.id, c]));

console.log('=== Study Guides Structural & Domain Coverage Audit ===');
let underTen = 0;
let missingDomainDecks = 0;
for (const deck of STUDY_DECKS) {
  const cert = byId.get(deck.id);
  const covered = new Set(deck.topics.map((t) => t.domain));
  const missing = cert ? (cert.domains || []).map((d) => d.name).filter((n) => !covered.has(n)) : [];
  if (deck.topics.length < 10) underTen++;
  if (missing.length > 0) missingDomainDecks++;
  if (deck.topics.length < 10 || missing.length > 0) {
    console.log(`- ${deck.code} (${deck.id}): ${deck.topics.length} topics | Missing domains: ${missing.length ? missing.join(', ') : 'None'}`);
  }
}
console.log(`Summary: ${STUDY_DECKS.length} decks | <10 topics: ${underTen} | Missing domains: ${missingDomainDecks}\n`);

if (!API_KEY) {
  console.log('GEMINI_API_KEY not set — skipping LLM content quality check.');
  process.exit(0);
}

const ai = new GoogleGenAI({ apiKey: API_KEY, httpOptions: { apiVersion: 'v1beta' } });

const checkSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      isAccurate: { type: Type.BOOLEAN },
      isClearAndHighYield: { type: Type.BOOLEAN },
      note: { type: Type.STRING },
    },
    required: ['id', 'isAccurate', 'isClearAndHighYield', 'note'],
  },
};

async function verifyDeck(deck) {
  const sample = deck.topics.slice(0, SAMPLE_SIZE);
  const prompt = [
    `Certification: ${deck.title} (${deck.code})`,
    `Review these ${sample.length} study postcards for technical accuracy (2026 official exam standards), clarity of examTip/commonTrap, and quickCheck correctness.`,
    JSON.stringify(sample, null, 2),
  ].join('\n\n');

  for (const model of MODELS) {
    try {
      const resp = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction: 'You are a strict technical certification SME. Flag any inaccurate facts, vague tips, or wrong quickCheck answers.',
          responseMimeType: 'application/json',
          responseSchema: checkSchema,
          temperature: 0.1,
        },
      });
      return { model, results: JSON.parse(resp.text) };
    } catch {
      // try next model
    }
  }
  throw new Error(`All models failed for ${deck.id}`);
}

async function main() {
  const decksToCheck = targetId ? STUDY_DECKS.filter((d) => d.id === targetId) : STUDY_DECKS.slice(0, 5);
  for (const deck of decksToCheck) {
    const { model, results } = await verifyDeck(deck);
    const flagged = results.filter((r) => !r.isAccurate || !r.isClearAndHighYield);
    console.log(`[${deck.code}|${model}] Verified ${results.length - flagged.length}/${results.length} postcards`);
    if (flagged.length) console.table(flagged);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
