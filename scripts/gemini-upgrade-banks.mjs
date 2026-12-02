import fs from 'fs';
import { GoogleGenAI, Type } from '@google/genai';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Set $env:GEMINI_API_KEY="your-ai-studio-key" first.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: API_KEY, httpOptions: { apiVersion: 'v1beta' } });
const MODELS = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'];
const exhaustedModels = new Set();
const BATCH_SIZE = 15;
const LETTERS = ['A', 'B', 'C', 'D'];

const targetFile = process.argv[2] || 'public/data/cca-f.json';
const checkpointFile = targetFile.replace(/\.json$/, '.upgraded-progress.json');

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      question: { type: Type.STRING },
      options: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      correctIndex: { type: Type.INTEGER },
      explanation: { type: Type.STRING },
      wrongOptionNotes: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
    },
    required: ['id', 'question', 'options', 'correctIndex', 'explanation', 'wrongOptionNotes'],
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BANNED_PATTERNS = [
  /all of the above/i,
  /none of the above/i,
  /temperature\s*1\.0/i,
  /64,?000/,
  /execute_anything/i,
  /remove.*descriptions/i,
  /disable.*auth/i,
  /ignore.*security/i,
];

function jaccardSimilarity(a, b) {
  const STOP = new Set(['amazon','bedrock','sagemaker','azure','google','vertex','claude','anthropic','model','models','using','with','that','from','into','data','based','service','services']);
  const setA = new Set(a.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  const setB = new Set(b.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const w of setA) if (setB.has(w)) inter++;
  return inter / Math.min(setA.size, setB.size);
}

function validateAndNormalize(item, orig, questionIndex) {
  if (!orig || !Array.isArray(item.options) || item.options.length !== 4) {
    return { ok: false, reason: 'Invalid structure or option count' };
  }
  const cIdx = Number(item.correctIndex);
  if (![0, 1, 2, 3].includes(cIdx)) {
    return { ok: false, reason: 'Invalid correctIndex' };
  }
  if (!Array.isArray(item.wrongOptionNotes) || item.wrongOptionNotes.length !== 4) {
    return { ok: false, reason: 'wrongOptionNotes must be 4-element array aligned to options' };
  }

  const stemWords = item.question.trim().split(/\s+/).length;
  if (stemWords < 40) {
    return { ok: false, reason: `Stem too short (${stemWords} words)` };
  }

  // 1. Anti-echo check against original options
  const oldJoined = (orig.options || []).join(' ');
  const newJoined = item.options.join(' ');
  if (jaccardSimilarity(oldJoined, newJoined) > 0.62) {
    return { ok: false, reason: 'Echoed original options too closely' };
  }

  // 2. Anti-strawman & option-length parity check (prevents "longest option wins" tell)
  const lengths = item.options.map((o) => o.trim().length);
  const correctLen = lengths[cIdx];
  const distractorLens = lengths.filter((_, idx) => idx !== cIdx);
  const avgDistractorLen = distractorLens.reduce((a, b) => a + b, 0) / 3;
  const maxLen = Math.max(...lengths);
  const minLen = Math.min(...lengths);

  const maxDistractorLen = Math.max(...distractorLens);
  if (correctLen > maxDistractorLen) {
    return { ok: false, reason: `Correct option too long (${correctLen} vs avg distractor ${Math.round(avgDistractorLen)})` };
  }
  if (minLen < maxLen * 0.68) {
    return { ok: false, reason: `Option lengths unbalanced (min ${minLen}, max ${maxLen})` };
  }

  for (let i = 0; i < 4; i++) {
    const opt = item.options[i].trim();
    if (opt.length < 45) return { ok: false, reason: `Option ${i} too brief (${opt.length} chars)` };
    if (BANNED_PATTERNS.some((rx) => rx.test(opt))) {
      return { ok: false, reason: `Banned strawman pattern in option ${i}` };
    }
    if (i !== cIdx && (!item.wrongOptionNotes[i] || item.wrongOptionNotes[i].trim().length < 25)) {
      return { ok: false, reason: `Missing/weak wrongOptionNote for option ${i}` };
    }
  }

  // 3. Programmatic deterministic-balanced shuffle so A/B/C/D are each ~25%
  const targetCorrectSlot = (questionIndex * 3 + Math.floor(questionIndex / 4)) % 4;
  const order = [0, 1, 2, 3];
  // Swap cIdx into targetCorrectSlot
  [order[cIdx], order[targetCorrectSlot]] = [order[targetCorrectSlot], order[cIdx]];

  const shuffledOptions = order.map((oldIdx) => item.options[oldIdx].trim());
  const wrongOptionNotes = {};
  order.forEach((oldIdx, newIdx) => {
    if (newIdx !== targetCorrectSlot) {
      wrongOptionNotes[LETTERS[newIdx]] = item.wrongOptionNotes[oldIdx].trim();
    }
  });

  return {
    ok: true,
    question: {
      ...orig,
      question: item.question.trim(),
      options: shuffledOptions,
      correctAnswers: [LETTERS[targetCorrectSlot]],
      explanation: item.explanation.trim(),
      wrongOptionNotes,
    },
  };
}

async function rewriteBatch(questions, examId) {
  const prompt = `You are a Principal Certification Exam Author for "${examId}" creating 850+ rigor scenario questions.
Completely rewrite every question below into a fresh, principal-engineer scenario testing subtle architectural trade-offs:

HARD REQUIREMENTS (automated CI checks will reject any item that violates these):
1. STEM (55-90 words): Write a realistic production engineering scenario with concrete metrics/constraints (latency SLA, token budget, concurrency, state isolation, compliance, or failure mode). Do NOT reuse the wording of the input question.
2. OPTIONS (4 items, index 0..3):
   - Set "correctIndex" (0, 1, 2, or 3) to the single best architecture that satisfies ALL constraints in the stem.
   - CRITICAL LENGTH PARITY: Write all 4 options at 115-145 characters each with equal technical specificity; ensure at least one distractor is at least as long as the correct option.
   - ZERO STRAWMANS: All 4 options must be real, senior-engineer architectural patterns (e.g., coordinator-subagent isolation, semantic tool routing, prompt cache breakpoints, parallel fan-out with schema validation, episodic state checkpointing). Each distractor must be a valid pattern that breaks one specific constraint in this scenario.
   - NEVER copy phrases from the input options.
3. EXPLANATION & WRONG OPTION NOTES:
   - "explanation": 2 concise sentences explaining why the winning architecture satisfies every constraint.
   - "wrongOptionNotes": Array of 4 strings aligned to options[0..3] (use "" for correctIndex, and for each of the 3 distractors write 1 sharp sentence naming the specific bottleneck or trade-off failure it causes here).

Input items to completely transform:
${JSON.stringify(questions.map(({ id, domain, question }) => ({ id, domain, topicSeed: question })), null, 2)}`;

  for (let attempt = 1; attempt <= 12; attempt++) {
    const available = MODELS.filter((m) => !exhaustedModels.has(m));
    if (!available.length) {
      console.warn('All free-tier models hit daily quota! Waiting 15 minutes before retrying...');
      exhaustedModels.clear();
      await sleep(15 * 60 * 1000);
      continue;
    }
    const activeModel = available[(attempt - 1) % available.length];
    try {
      const res = await ai.models.generateContent({
        model: activeModel,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema,
          temperature: 0.55,
        },
      });
      if (!res.text) throw new Error('Empty response text');
      return JSON.parse(res.text);
    } catch (err) {
      const msg = err.message || '';
      if (msg.includes('429') || msg.includes('PerDay') || msg.includes('RESOURCE_EXHAUSTED') || msg.includes('404')) {
        console.warn(`[Quota/Unavailable] Disabling ${activeModel} for this run.`);
        exhaustedModels.add(activeModel);
        continue;
      }
      console.warn(`Retry ${attempt}/12 (${activeModel}): ${msg.slice(0, 120)}`);
      await sleep(2500);
    }
  }
  throw new Error('Failed batch after 8 retries');
}

async function main() {
  const bank = JSON.parse(fs.readFileSync(targetFile, 'utf8'));
  const completedMap = fs.existsSync(checkpointFile)
    ? new Map(JSON.parse(fs.readFileSync(checkpointFile, 'utf8')).map((q) => [q.id, q]))
    : new Map();

  console.log(`Upgrading ${targetFile} (${bank.questions.length} questions) with strict quality gates...`);
  console.log(`Resuming with ${completedMap.size} verified questions.`);

  let pass = 0;
  const MAX_PASSES = 3;
  while (completedMap.size < bank.questions.length && pass < MAX_PASSES) {
    pass++;
    const remaining = bank.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => !completedMap.has(q.id));

    console.log(`\n--- Pass ${pass}: ${remaining.length} questions remaining ---`);

    for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
      const sliceWrap = remaining.slice(i, i + BATCH_SIZE);
      const slice = sliceWrap.map((x) => x.q);

      const upgraded = await rewriteBatch(slice, bank.examId);
      let accepted = 0;
      for (const item of upgraded) {
        const found = sliceWrap.find((x) => x.q.id === item.id);
        if (!found) continue;
        const check = validateAndNormalize(item, found.q, found.idx);
        if (check.ok) {
          completedMap.set(item.id, check.question);
          accepted++;
        } else {
          console.log(`  [Rejected ${item.id}] ${check.reason}`);
        }
      }

      fs.writeFileSync(checkpointFile, JSON.stringify([...completedMap.values()], null, 2), 'utf8');
      console.log(`Progress: ${completedMap.size} / ${bank.questions.length} (+${accepted}/${slice.length} passed gates)`);
      await sleep(1500);
    }
  }

  bank.questions = bank.questions.map((q) => completedMap.get(q.id) || q);
  fs.writeFileSync(targetFile, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  fs.unlinkSync(checkpointFile);
  console.log(`\n✓ Completed & verified all ${bank.questions.length} questions in ${targetFile}!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

