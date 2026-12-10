import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';
import { STUDY_DECKS } from '../src/studyDecksData.js';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Set GEMINI_API_KEY first.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: API_KEY, httpOptions: { apiVersion: 'v1beta' } });
const MODELS = [
  'gemini-3.6-flash',
  'gemini-3.5-flash',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-flash-latest',
];

const topicSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      domain: { type: Type.STRING },
      title: { type: Type.STRING },
      definition: { type: Type.STRING },
      characteristics: {
        type: Type.ARRAY,
        minItems: 3,
        maxItems: 4,
        items: { type: Type.STRING },
      },
      examTip: { type: Type.STRING },
      commonTrap: { type: Type.STRING },
      quickCheck: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ['question', 'answer'],
      },
    },
    required: ['domain', 'title', 'definition', 'characteristics', 'examTip', 'commonTrap', 'quickCheck'],
  },
};

async function generateTopics(cert, neededCount, existingTopics, missingDomains) {
  const existingTitles = existingTopics.map((t) => `- [${t.domain}] ${t.title}`).join('\n');
  const domainList = (cert.domains || []).map((d) => `- ${d.name} (${d.weight}%)`).join('\n');
  const prompt = [
    `Certification: ${cert.title} (${cert.code}) by ${cert.provider}`,
    `Official Domains:\n${domainList}`,
    ``,
    `Prioritize these uncovered domains first: ${missingDomains.join(', ') || 'All domains proportionally'}`,
    ``,
    `Generate ${neededCount} NEW, high-yield study postcards (do NOT repeat existing topics below).`,
    `Each postcard must have:`,
    `- domain: exact domain name from the list above`,
    `- title: crisp concept title`,
    `- definition: 1-2 clear sentences`,
    `- characteristics: 3 concrete bullet points with real limits/services/rules`,
    `- examTip: sharp exam-day decision rule`,
    `- commonTrap: specific distractor trap candidates fall for`,
    `- quickCheck: { question, answer }`,
    ``,
    `Existing topics:\n${existingTitles || 'None'}`,
  ].join('\n');

  for (const model of MODELS) {
    try {
      const resp = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a senior technical certification instructor. Write concise, high-yield study postcards, exam tips, and trap warnings.',
          responseMimeType: 'application/json',
          responseSchema: topicSchema,
          temperature: 0.7,
        },
      });
      return { model, items: JSON.parse(resp.text) };
    } catch {
      // try next model
    }
  }
  throw new Error(`All models failed for ${cert.id}`);
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'catalog.json'), 'utf-8'));
  const byId = new Map(catalog.map((c) => [c.id, c]));
  const updatedDecks = structuredClone(STUDY_DECKS);

  for (const deck of updatedDecks) {
    if (deck.topics.length >= 10) continue;
    const cert = byId.get(deck.id);
    if (!cert) continue;

    const coveredDomains = new Set(deck.topics.map((t) => t.domain));
    const missingDomains = (cert.domains || []).map((d) => d.name).filter((n) => !coveredDomains.has(n));
    const needed = Math.max(10 - deck.topics.length, missingDomains.length);

    console.log(`[${deck.code}] Expanding ${deck.topics.length} -> ${deck.topics.length + needed} topics...`);
    const { model, items } = await generateTopics(cert, needed, deck.topics, missingDomains);

    let seq = deck.topics.length + 1;
    for (const item of items) {
      deck.topics.push({
        id: `${deck.id.replace(/[^a-z0-9]/g, '')}-${String(seq++).padStart(2, '0')}`,
        ...item,
      });
    }
    console.log(`  ✓ [${deck.code}|${model}] Now has ${deck.topics.length} topics`);
  }

  const out = `export const STUDY_DECKS = ${JSON.stringify(updatedDecks, null, 2)};\n`;
  fs.writeFileSync(path.join(process.cwd(), 'src', 'studyDecksData.js'), out, 'utf-8');
  console.log('✓ Saved src/studyDecksData.js');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
