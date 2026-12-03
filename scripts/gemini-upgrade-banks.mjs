import fs from 'fs';
import { GoogleGenAI, Type } from '@google/genai';

const API_KEY = process.env.GEMINI_API_KEY;
const isDryRun = process.argv.includes('--dry-run');
if (!API_KEY && !isDryRun) {
  console.error('Set $env:GEMINI_API_KEY="your-ai-studio-key" first.');
  process.exit(1);
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY, httpOptions: { apiVersion: 'v1beta' } }) : null;

// Prioritize fast Flash models first for high throughput; fall back cleanly on 404/quota
const MODELS = [
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
];

const dailyExhaustedModels = new Set();
const modelCooldownUntil = new Map();

const concurrencyArg = process.argv.find((a) => a.startsWith('--concurrency='));
const CONCURRENCY = Math.max(
  1,
  Math.min(8, Number(concurrencyArg?.split('=')[1] || process.env.UPGRADE_CONCURRENCY || 2))
);
const BATCH_SIZE_FULL = 8;
const BATCH_SIZE_PARITY = 12;
const LETTERS = ['A', 'B', 'C', 'D'];

const targetFile = process.argv.slice(2).find((a) => !a.startsWith('--')) || 'public/data/cca-f.json';
const checkpointFile = targetFile.replace(/\.json$/, '.upgraded-progress.json');

const fullRewriteSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING, description: 'Exact input question id' },
      question: {
        type: Type.STRING,
        description: '55-85 word production engineering scenario with concrete SLA, concurrency, or failure constraints. Never reuse input wording.',
      },
      options: {
        type: Type.ARRAY,
        minItems: 4,
        maxItems: 4,
        description: 'Exactly 4 distinct architectural options, each 115-145 characters long. At least one distractor MUST be >= the character length of options[correctIndex].',
        items: { type: Type.STRING },
      },
      correctIndex: {
        type: Type.INTEGER,
        description: '0-based index of the single best option',
      },
      explanation: {
        type: Type.STRING,
        description: '2 concise sentences explaining why options[correctIndex] satisfies every constraint in the stem.',
      },
      wrongOptionNotes: {
        type: Type.ARRAY,
        minItems: 4,
        maxItems: 4,
        description: 'Exactly 4 strings aligned to options[0..3]: empty string "" at correctIndex, and 35-90 char failure reason for each of the 3 distractors.',
        items: { type: Type.STRING },
      },
    },
    required: ['id', 'question', 'options', 'correctIndex', 'explanation', 'wrongOptionNotes'],
  },
};

const paritySchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING, description: 'Exact input question id' },
      correctOption: {
        type: Type.STRING,
        description: 'Concise 105-130 char wording of the exact same winning solution from correctSeed, preserving all technical details.',
      },
      distractors: {
        type: Type.ARRAY,
        minItems: 3,
        maxItems: 3,
        description: 'Exactly 3 senior-engineer distractor options (120-150 chars each). At least one distractor MUST be >= character length of correctOption.',
        items: { type: Type.STRING },
      },
      wrongOptionNotes: {
        type: Type.ARRAY,
        minItems: 3,
        maxItems: 3,
        description: 'Exactly 3 sharp 35-90 char failure reasons aligned 1-to-1 with distractors[0..2].',
        items: { type: Type.STRING },
      },
    },
    required: ['id', 'correctOption', 'distractors', 'wrongOptionNotes'],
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
  const STOP = new Set([
    'amazon', 'bedrock', 'sagemaker', 'azure', 'google', 'vertex', 'claude',
    'anthropic', 'model', 'models', 'using', 'with', 'that', 'from', 'into',
    'data', 'based', 'service', 'services',
  ]);
  const setA = new Set(a.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  const setB = new Set(b.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const w of setA) if (setB.has(w)) inter++;
  return inter / Math.min(setA.size, setB.size);
}

function getOptionStrings(q) {
  if (!Array.isArray(q?.options)) return [];
  return q.options.map((o) => (o && typeof o === 'object' ? String(o.text ?? '') : String(o ?? '')).trim());
}

function deterministicSlot(questionIndex) {
  return (questionIndex * 3 + Math.floor(questionIndex / 4)) % 4;
}

function rebalanceToSlot(question, questionIndex) {
  const opts = getOptionStrings(question);
  const curAns = Array.isArray(question.correctAnswers) ? question.correctAnswers[0] : null;
  const curIdx = LETTERS.indexOf(curAns);
  if (opts.length !== 4 || curIdx < 0) return question;

  const targetSlot = deterministicSlot(questionIndex);
  const order = [0, 1, 2, 3];
  [order[curIdx], order[targetSlot]] = [order[targetSlot], order[curIdx]];

  const shuffledOptions = order.map((oldIdx) => opts[oldIdx]);
  const wrongOptionNotes = {};
  order.forEach((oldIdx, newIdx) => {
    if (newIdx !== targetSlot) {
      wrongOptionNotes[LETTERS[newIdx]] = String(question.wrongOptionNotes?.[LETTERS[oldIdx]] ?? '').trim();
    }
  });

  return {
    ...question,
    options: shuffledOptions,
    correctAnswers: [LETTERS[targetSlot]],
    wrongOptionNotes,
  };
}

function passesStrictGate(q, allowSlack = 0) {
  if (!q || typeof q.question !== 'string' || typeof q.explanation !== 'string') return false;
  const stemWords = q.question.trim().split(/\s+/).length;
  if (stemWords < 35 || q.explanation.trim().length < 25) return false;

  const opts = getOptionStrings(q);
  if (opts.length !== 4) return false;

  const ans = Array.isArray(q.correctAnswers) ? q.correctAnswers[0] : null;
  const cIdx = LETTERS.indexOf(ans);
  if (cIdx < 0) return false;

  const lens = opts.map((o) => o.length);
  const maxLen = Math.max(...lens);
  const minLen = Math.min(...lens);
  const maxDistractorLen = Math.max(...lens.filter((_, idx) => idx !== cIdx));

  if (minLen < 45 || minLen < maxLen * 0.68) return false;
  if (lens[cIdx] > maxDistractorLen + allowSlack) return false;
  if (new Set(opts.map((o) => o.toLowerCase())).size !== 4) return false;
  if (opts.some((o) => BANNED_PATTERNS.some((rx) => rx.test(o)))) return false;

  const notes = q.wrongOptionNotes || {};
  for (let i = 0; i < 4; i++) {
    if (i !== cIdx && String(notes[LETTERS[i]] || '').trim().length < 25) return false;
  }
  return true;
}

function validateAndNormalizeFull(item, orig, questionIndex, allowSlack = 0) {
  if (!orig || !Array.isArray(item.options) || item.options.length !== 4) {
    return { ok: false, reason: 'Invalid structure or option count' };
  }
  const cIdx = Number(item.correctIndex);
  if (![0, 1, 2, 3].includes(cIdx)) {
    return { ok: false, reason: 'Invalid correctIndex' };
  }
  if (!Array.isArray(item.wrongOptionNotes) || item.wrongOptionNotes.length !== 4) {
    return { ok: false, reason: 'wrongOptionNotes must be 4-element array' };
  }

  const stemWords = String(item.question || '').trim().split(/\s+/).length;
  if (stemWords < 35) {
    return { ok: false, reason: `Stem too short (${stemWords} words)` };
  }

  const oldJoined = getOptionStrings(orig).join(' ');
  const newJoined = item.options.join(' ');
  if (jaccardSimilarity(oldJoined, newJoined) > 0.62) {
    return { ok: false, reason: 'Echoed original options too closely' };
  }

  const trimmedOpts = item.options.map((o) => String(o || '').trim());
  if (new Set(trimmedOpts.map((o) => o.toLowerCase())).size !== 4) {
    return { ok: false, reason: 'Duplicate options generated' };
  }

  const lengths = trimmedOpts.map((o) => o.length);
  const maxDistractorLen = Math.max(...lengths.filter((_, idx) => idx !== cIdx));
  if (lengths[cIdx] > maxDistractorLen + allowSlack) {
    return { ok: false, reason: `Correct option too long (${lengths[cIdx]} > max distractor ${maxDistractorLen})` };
  }
  if (Math.min(...lengths) < Math.max(...lengths) * 0.68) {
    return { ok: false, reason: `Option lengths unbalanced (${Math.min(...lengths)}..${Math.max(...lengths)})` };
  }

  for (let i = 0; i < 4; i++) {
    if (trimmedOpts[i].length < 45) return { ok: false, reason: `Option ${i} too brief (${trimmedOpts[i].length})` };
    if (BANNED_PATTERNS.some((rx) => rx.test(trimmedOpts[i]))) {
      return { ok: false, reason: `Banned strawman pattern in option ${i}` };
    }
    if (i !== cIdx && String(item.wrongOptionNotes[i] || '').trim().length < 25) {
      return { ok: false, reason: `Missing/weak wrongOptionNote for option ${i}` };
    }
  }

  const targetSlot = deterministicSlot(questionIndex);
  const order = [0, 1, 2, 3];
  [order[cIdx], order[targetSlot]] = [order[targetSlot], order[cIdx]];

  const shuffledOptions = order.map((oldIdx) => trimmedOpts[oldIdx]);
  const wrongOptionNotes = {};
  order.forEach((oldIdx, newIdx) => {
    if (newIdx !== targetSlot) {
      wrongOptionNotes[LETTERS[newIdx]] = String(item.wrongOptionNotes[oldIdx]).trim();
    }
  });

  return {
    ok: true,
    question: {
      ...orig,
      question: String(item.question).trim(),
      options: shuffledOptions,
      correctAnswers: [LETTERS[targetSlot]],
      explanation: String(item.explanation).trim(),
      wrongOptionNotes,
    },
  };
}

function validateAndNormalizeParity(item, orig, questionIndex, allowSlack = 0) {
  if (!orig || !Array.isArray(item.distractors) || item.distractors.length !== 3) {
    return { ok: false, reason: 'Invalid distractors array' };
  }
  if (!Array.isArray(item.wrongOptionNotes) || item.wrongOptionNotes.length !== 3) {
    return { ok: false, reason: 'wrongOptionNotes must have 3 items' };
  }

  const correctText = String(item.correctOption || '').trim();
  const distractorTexts = item.distractors.map((d) => String(d || '').trim());
  const allFour = [correctText, ...distractorTexts];

  if (new Set(allFour.map((o) => o.toLowerCase())).size !== 4) {
    return { ok: false, reason: 'Duplicate option text in parity output' };
  }

  const lens = allFour.map((o) => o.length);
  const maxD = Math.max(...lens.slice(1));
  if (lens[0] > maxD + allowSlack) {
    return { ok: false, reason: `Correct option too long (${lens[0]} > max distractor ${maxD})` };
  }
  if (Math.min(...lens) < Math.max(...lens) * 0.68) {
    return { ok: false, reason: `Option lengths unbalanced (${Math.min(...lens)}..${Math.max(...lens)})` };
  }
  if (Math.min(...lens) < 45) {
    return { ok: false, reason: `Option too short (${Math.min(...lens)} chars)` };
  }
  if (allFour.some((o) => BANNED_PATTERNS.some((rx) => rx.test(o)))) {
    return { ok: false, reason: 'Banned strawman pattern in parity output' };
  }
  if (item.wrongOptionNotes.some((n) => String(n || '').trim().length < 25)) {
    return { ok: false, reason: 'Weak wrongOptionNote in parity output' };
  }

  const targetSlot = deterministicSlot(questionIndex);
  const options = new Array(4);
  const wrongOptionNotes = {};
  options[targetSlot] = correctText;

  let dCursor = 0;
  for (let slot = 0; slot < 4; slot++) {
    if (slot === targetSlot) continue;
    options[slot] = distractorTexts[dCursor];
    wrongOptionNotes[LETTERS[slot]] = String(item.wrongOptionNotes[dCursor]).trim();
    dCursor++;
  }

  return {
    ok: true,
    question: {
      ...orig,
      options,
      correctAnswers: [LETTERS[targetSlot]],
      wrongOptionNotes,
    },
  };
}

let modelRoundRobin = 0;

function pickAvailableModel() {
  const now = Date.now();
  const nonExhausted = MODELS.filter((m) => !dailyExhaustedModels.has(m));
  if (nonExhausted.length === 0) return { model: null, waitMs: -1 };

  const ready = nonExhausted.filter((m) => (modelCooldownUntil.get(m) || 0) <= now);
  if (ready.length > 0) {
    const chosen = ready[modelRoundRobin % ready.length];
    modelRoundRobin++;
    return { model: chosen, waitMs: 0 };
  }

  const soonest = Math.min(...nonExhausted.map((m) => modelCooldownUntil.get(m) || 0));
  return { model: null, waitMs: Math.max(1000, soonest - now) };
}

async function callGeminiWithPool(prompt, schema, label) {
  for (let attempt = 1; attempt <= 14; attempt++) {
    const { model: activeModel, waitMs } = pickAvailableModel();
    if (!activeModel) {
      if (waitMs < 0) {
        const err = new Error('ALL_MODELS_DAILY_EXHAUSTED');
        err.isDailyQuota = true;
        throw err;
      }
      await sleep(waitMs);
      continue;
    }

    const t0 = Date.now();
    try {
      const res = await Promise.race([
        ai.models.generateContent({
          model: activeModel,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: schema,
            temperature: 0.5,
            ...(!activeModel.includes('lite') ? { thinkingConfig: { thinkingLevel: 'low' } } : {}),
          },
        }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout after 45s')), 45000)),
      ]);
      if (!res.text) throw new Error('Empty response text');
      const parsed = JSON.parse(res.text);
      console.log(`  [${label}] ${activeModel} OK (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      return parsed;
    } catch (err) {
      const msg = err.message || '';
      if (msg.includes('404') || /not found/i.test(msg)) {
        console.warn(`  [Unavailable] Disabling ${activeModel}`);
        dailyExhaustedModels.add(activeModel);
        continue;
      }
      if (/PerDay|daily/i.test(msg)) {
        console.warn(`  [Daily Quota] Disabling ${activeModel} for this run`);
        dailyExhaustedModels.add(activeModel);
        continue;
      }
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        console.warn(`  [RPM Limit] Cooling down ${activeModel} for 20s`);
        modelCooldownUntil.set(activeModel, Date.now() + 20000);
        continue;
      }
      console.warn(`  [Retry ${attempt}/14 ${activeModel}] ${msg.slice(0, 100)}`);
      await sleep(Math.min(12000, attempt * 1500));
    }
  }
  throw new Error(`Failed batch (${label}) after 14 attempts`);
}

function buildParityPrompt(questions, examId) {
  const payload = questions.map((q) => {
    const opts = getOptionStrings(q);
    const cIdx = LETTERS.indexOf(q.correctAnswers?.[0]);
    const correctSeed = cIdx >= 0 ? opts[cIdx] : opts[0];
    const wrongSeeds = opts.filter((_, i) => i !== cIdx);
    return { id: q.id, domain: q.domain, stem: q.question, correctSeed, wrongSeeds };
  });

  return `You are a Principal Certification Exam Author for "${examId}".
For each question below, the scenario stem is already strong. Fix ONLY the options so all 4 choices are balanced, plausible, and free of any "longest option = correct answer" tell:

HARD RULES:
1. "correctOption": Rewrite/tighten correctSeed to 105-130 characters, keeping the EXACT same technical solution and constraints.
2. "distractors": Write 3 realistic senior-engineer alternatives (120-150 characters EACH) that fail one constraint in the stem. AT LEAST ONE distractor MUST be strictly longer (>= character count) than "correctOption".
3. ZERO STRAWMANS: Never use "all/none of the above", "disable auth", "ignore security", etc.
4. "wrongOptionNotes": 3 sharp 35-90 character sentences explaining why each distractor fails in this scenario.

Items:
${JSON.stringify(payload, null, 2)}`;
}

function buildFullPrompt(questions, examId) {
  return `You are a Principal Certification Exam Author for "${examId}" creating 850+ rigor scenario questions.
Completely rewrite every question below into a fresh, principal-engineer scenario testing subtle architectural trade-offs:

HARD REQUIREMENTS:
1. STEM (55-85 words): Realistic production scenario with concrete metrics/constraints (latency SLA, token budget, concurrency, compliance, or failure mode). Do NOT reuse input wording.
2. OPTIONS (4 items, index 0..3):
   - "correctIndex" (0..3): single best architecture satisfying ALL constraints.
   - CRITICAL LENGTH PARITY: Write "options[correctIndex]" at 105-130 chars and all 3 distractors at 120-150 chars. At least one distractor MUST be >= the length of options[correctIndex].
   - ZERO STRAWMANS: All 4 options must be real senior-engineer patterns.
3. EXPLANATION & WRONG OPTION NOTES:
   - "explanation": 2 concise sentences explaining why options[correctIndex] wins.
   - "wrongOptionNotes": Array of 4 strings aligned to options[0..3] ("" for correctIndex; 35-90 char failure reason for each distractor).

Items:
${JSON.stringify(questions.map(({ id, domain, question }) => ({ id, domain, topicSeed: question })), null, 2)}`;
}

async function runPool(items, workerFn) {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      await workerFn(items[idx], idx);
    }
  });
  await Promise.all(workers);
}

async function main() {
  const bank = JSON.parse(fs.readFileSync(targetFile, 'utf8'));
  const completedMap = new Map();

  // 1. Load valid items from checkpoint if present
  let loadedCheckpoint = 0;
  if (fs.existsSync(checkpointFile)) {
    const cp = JSON.parse(fs.readFileSync(checkpointFile, 'utf8'));
    cp.forEach((q) => {
      if (passesStrictGate(q, 0)) {
        completedMap.set(q.id, q);
        loadedCheckpoint++;
      }
    });
  }

  // 2. Pre-seed items from the bank that ALREADY pass strict quality + length parity
  let preSeeded = 0;
  bank.questions.forEach((q, idx) => {
    if (!completedMap.has(q.id) && passesStrictGate(q, 0)) {
      completedMap.set(q.id, rebalanceToSlot(q, idx));
      preSeeded++;
    }
  });

  const pendingParity = [];
  const pendingFull = [];
  bank.questions.forEach((q, idx) => {
    if (completedMap.has(q.id)) return;
    const stemWords = String(q.question || '').trim().split(/\s+/).length;
    if (stemWords >= 35 && String(q.explanation || '').trim().length >= 25) {
      pendingParity.push({ q, idx });
    } else {
      pendingFull.push({ q, idx });
    }
  });

  console.log(`=== ${targetFile} (${bank.questions.length} Qs, concurrency=${CONCURRENCY}) ===`);
  console.log(`Already strict-valid: ${completedMap.size} (checkpoint=${loadedCheckpoint}, preSeeded=${preSeeded})`);
  console.log(`Needs distractor-parity pass: ${pendingParity.length} | Needs full rewrite: ${pendingFull.length}`);

  if (isDryRun) return;

  const saveCheckpoint = () => {
    fs.writeFileSync(checkpointFile, JSON.stringify([...completedMap.values()], null, 2), 'utf8');
  };

  let pass = 0;
  const MAX_PASSES = 4;
  while (completedMap.size < bank.questions.length && pass < MAX_PASSES) {
    pass++;
    const allowSlack = pass >= MAX_PASSES ? 10 : 0;

    const remParity = [];
    const remFull = [];
    bank.questions.forEach((q, idx) => {
      if (completedMap.has(q.id)) return;
      const stemWords = String(q.question || '').trim().split(/\s+/).length;
      if (stemWords >= 35 && String(q.explanation || '').trim().length >= 25) {
        remParity.push({ q, idx });
      } else {
        remFull.push({ q, idx });
      }
    });

    console.log(`\n--- Pass ${pass}/${MAX_PASSES}: parity=${remParity.length}, full=${remFull.length} ---`);

    const parityBatches = [];
    for (let i = 0; i < remParity.length; i += BATCH_SIZE_PARITY) {
      parityBatches.push(remParity.slice(i, i + BATCH_SIZE_PARITY));
    }
    const fullBatches = [];
    for (let i = 0; i < remFull.length; i += BATCH_SIZE_FULL) {
      fullBatches.push(remFull.slice(i, i + BATCH_SIZE_FULL));
    }

    const tasks = [
      ...parityBatches.map((sliceWrap, bIdx) => ({ kind: 'parity', sliceWrap, label: `P${pass}-parity-${bIdx + 1}/${parityBatches.length}` })),
      ...fullBatches.map((sliceWrap, bIdx) => ({ kind: 'full', sliceWrap, label: `P${pass}-full-${bIdx + 1}/${fullBatches.length}` })),
    ];

    try {
      await runPool(tasks, async (task) => {
        const slice = task.sliceWrap.map((x) => x.q);
        const result =
          task.kind === 'parity'
            ? await callGeminiWithPool(buildParityPrompt(slice, bank.examId), paritySchema, task.label)
            : await callGeminiWithPool(buildFullPrompt(slice, bank.examId), fullRewriteSchema, task.label);

        let accepted = 0;
        for (const item of result) {
          const found = task.sliceWrap.find((x) => x.q.id === item.id);
          if (!found) continue;
          const check =
            task.kind === 'parity'
              ? validateAndNormalizeParity(item, found.q, found.idx, allowSlack)
              : validateAndNormalizeFull(item, found.q, found.idx, allowSlack);
          if (check.ok) {
            completedMap.set(item.id, check.question);
            accepted++;
          } else {
            console.log(`    [Rejected ${item.id}] ${check.reason}`);
          }
        }
        saveCheckpoint();
        console.log(`  Progress: ${completedMap.size} / ${bank.questions.length} (+${accepted}/${slice.length})`);
      });
    } catch (err) {
      saveCheckpoint();
      if (err.isDailyQuota) {
        console.error('\nAll models exhausted daily RPD quota. Checkpoint saved; re-run after quota reset.');
        process.exit(2);
      }
      throw err;
    }
  }

  bank.questions = bank.questions.map((q, idx) => rebalanceToSlot(completedMap.get(q.id) || q, idx));
  fs.writeFileSync(targetFile, JSON.stringify(bank, null, 2) + '\n', 'utf8');
  if (fs.existsSync(checkpointFile)) fs.unlinkSync(checkpointFile);
  console.log(`\n✓ Finalized ${bank.questions.length} questions in ${targetFile} (${completedMap.size}/${bank.questions.length} passed strict gates)!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
