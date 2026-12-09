import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';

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
  'gemini-3.7-flash',
  'gemini-3.8-flash',
  'gemini-flash-latest',
  'gemini-4-hydrogen',
  'gemini-4-carbon',
];
const LETTERS = ['A', 'B', 'C', 'D'];

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('--'));
const sampleArgIdx = args.indexOf('--sample');
const SAMPLE_SIZE = sampleArgIdx !== -1 ? Number(args[sampleArgIdx + 1]) || 20 : 20;

if (!target) {
  console.error('Usage: node scripts/verify-authenticity.mjs <exam-id|path-to-json> [--sample 20]');
  process.exit(1);
}

const filePath = target.endsWith('.json')
  ? path.resolve(target)
  : path.join(process.cwd(), 'public', 'data', `${target}.json`);

if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

const bank = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
const questions = bank.questions || [];
if (!questions.length) {
  console.error('No questions found in bank.');
  process.exit(1);
}

const step = Math.max(1, Math.floor(questions.length / SAMPLE_SIZE));
const sample = [];
for (let i = 0; i < questions.length && sample.length < SAMPLE_SIZE; i += step) {
  sample.push(questions[i]);
}

const batchVerifySchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      chosenLetter: {
        type: Type.STRING,
        description: 'Single best answer letter: A, B, C, or D.',
      },
      isAmbiguous: {
        type: Type.BOOLEAN,
        description: 'True if multiple options are equally valid or the stem is unclear.',
      },
      hasOutdatedOrWrongFact: {
        type: Type.BOOLEAN,
        description: 'True if the question or options contain an inaccurate technical fact, limit, or service name.',
      },
      note: {
        type: Type.STRING,
        description: 'Brief 1-sentence technical verification note.',
      },
    },
    required: ['id', 'chosenLetter', 'isAmbiguous', 'hasOutdatedOrWrongFact', 'note'],
  },
};

async function verifyBatch(items) {
  const formatted = items
    .map((q) => {
      const optsText = q.options.map((opt, idx) => `${LETTERS[idx]}. ${opt}`).join('\n');
      return `ID: ${q.id} | Domain: ${q.domain}\nQuestion: ${q.question}\n${optsText}`;
    })
    .join('\n\n---\n\n');

  const prompt = [
    `Certification: ${bank.title || target} (${bank.code || ''})`,
    `Independently solve each of the following ${items.length} certification questions. For each, pick the single best answer (A/B/C/D) and flag any ambiguity or technical inaccuracy.`,
    ``,
    formatted,
  ].join('\n');

  for (const model of MODELS) {
    try {
      const resp = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a strict technical certification subject-matter expert. Solve each question independently and verify technical accuracy against current 2026 vendor documentation.',
          responseMimeType: 'application/json',
          responseSchema: batchVerifySchema,
          temperature: 0.1,
        },
      });
      return { model, results: JSON.parse(resp.text) };
    } catch (err) {
      if (model === MODELS[MODELS.length - 1]) throw err;
    }
  }
}

async function main() {
  console.log(`Verifying ${sample.length} sampled questions from ${path.basename(filePath)} (1 batched call)...`);
  const { model, results } = await verifyBatch(sample);
  const byId = new Map(results.map((r) => [r.id, r]));

  let agreed = 0;
  const flagged = [];

  for (const q of sample) {
    const res = byId.get(q.id);
    const expected = q.correctAnswers?.[0];
    if (!res) {
      flagged.push({ id: q.id, expected, judgeChosen: 'MISSING', isAmbiguous: true, hasOutdatedOrWrongFact: false, note: 'Missing from model output' });
      continue;
    }
    const match = res.chosenLetter?.trim().toUpperCase() === expected;
    if (match && !res.isAmbiguous && !res.hasOutdatedOrWrongFact) {
      agreed++;
    } else {
      flagged.push({
        id: q.id,
        expected,
        judgeChosen: res.chosenLetter,
        isAmbiguous: res.isAmbiguous,
        hasOutdatedOrWrongFact: res.hasOutdatedOrWrongFact,
        note: res.note,
      });
    }
  }

  console.log(`=== Authenticity Report: ${path.basename(filePath)} (${model}) ===`);
  console.log(`Verified: ${agreed}/${sample.length} (${((agreed / sample.length) * 100).toFixed(1)}%)`);
  console.log(`Flagged : ${flagged.length}`);
  if (flagged.length) {
    console.table(flagged);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
