import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Set GEMINI_API_KEY first.');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: API_KEY, httpOptions: { apiVersion: 'v1beta' } });

// Fastest responsive Flash models first; overloaded models get cooled down cleanly
const MODELS = [
  'gemini-3.6-flash',
  'gemini-3.5-flash',
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-3.7-flash',
  'gemini-3.8-flash',
  'gemini-3-flash-preview',
  'gemini-3.1-flash-lite-preview',
  'gemini-flash-latest',
  'gemini-4-hydrogen',
  'gemini-4-carbon',
  'gemini-4-neon',
];

const dailyExhaustedModels = new Set();
const modelCooldownUntil = new Map();

const LETTERS = ['A', 'B', 'C', 'D'];
const BATCH_SIZE = 20;
const CONCURRENCY = Number(process.env.GEN_CONCURRENCY || 3);
const TARGET_COUNT = Number(process.env.GEN_TARGET || 500);

const SCENARIO_ANGLES = [
  'real-world architecture tradeoffs and service selection',
  'production troubleshooting, failure isolation, and error recovery',
  'security hardening, RBAC/least-privilege access, and governance compliance',
  'cost optimization, throttling, quotas, and performance tuning at scale',
  'configuration edge cases, subtle feature limits, and anti-pattern remediation',
  'deployment pipelines, monitoring, testing, and multi-environment promotion',
];

const batchSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: {
        type: Type.STRING,
        description:
          '48-85 word applied production scenario exam stem with realistic constraints.',
      },
      options: {
        type: Type.ARRAY,
        minItems: 4,
        maxItems: 4,
        description:
          'Exactly 4 distinct technical options, NO A./1. prefixes, each 110-145 characters long. At least one distractor MUST be >= the character length of options[correctIndex].',
        items: { type: Type.STRING },
      },
      correctIndex: {
        type: Type.INTEGER,
        description: '0-based index (0..3) of the ONLY correct option.',
      },
      explanation: {
        type: Type.STRING,
        description: '2 crisp sentences explaining why options[correctIndex] satisfies all scenario constraints.',
      },
      wrongOptionNotes: {
        type: Type.ARRAY,
        minItems: 4,
        maxItems: 4,
        description:
          '4 strings aligned to options[0..3]: empty string "" at correctIndex, and concise 35-95 char failure reason for each of the 3 distractors.',
        items: { type: Type.STRING },
      },
    },
    required: ['question', 'options', 'correctIndex', 'explanation', 'wrongOptionNotes'],
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BANNED_PATTERNS = [
  /all of the above/i,
  /none of the above/i,
  /both a and b/i,
  /disable.*security/i,
  /ignore.*compliance/i,
];

function jaccardSimilarity(a, b) {
  const STOP = new Set([
    'salesforce', 'agentforce', 'azure', 'databricks', 'company', 'enterprise',
    'organization', 'environment', 'using', 'which', 'following', 'solution',
    'should', 'configure', 'administrator', 'engineer', 'team', 'requirements',
    'agent', 'topic', 'action', 'prompt', 'flow', 'cloud', 'vector', 'delta',
    'mlflow', 'unity', 'catalog', 'vnet', 'storage', 'subnet', 'policy',
  ]);
  const setA = new Set(a.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  const setB = new Set(b.toLowerCase().split(/\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const w of setA) if (setB.has(w)) inter++;
  return inter / Math.min(setA.size, setB.size);
}

function deterministicSlot(questionIndex) {
  return (questionIndex * 3 + Math.floor(questionIndex / 4)) % 4;
}

function validateCandidate(item, existingStems, questionIndex, allowAsLongest) {
  if (!item || !Array.isArray(item.options) || item.options.length !== 4) return null;
  const cIdx = Number(item.correctIndex);
  if (![0, 1, 2, 3].includes(cIdx)) return null;
  if (!Array.isArray(item.wrongOptionNotes) || item.wrongOptionNotes.length !== 4) return null;

  const qText = String(item.question || '').trim();
  const expl = String(item.explanation || '').trim();
  if (qText.split(/\s+/).length < 25 || expl.length < 28) return null;

  for (const prev of existingStems) {
    if (jaccardSimilarity(qText, prev) >= 0.78) return null;
  }

  const trimmedOpts = item.options.map((o) =>
    String(o || '')
      .replace(/^[A-D][.):\-\s]+/i, '')
      .trim()
  );
  if (new Set(trimmedOpts.map((o) => o.toLowerCase())).size !== 4) return null;

  const lengths = trimmedOpts.map((o) => o.length);
  const maxLen = Math.max(...lengths);
  const minLen = Math.min(...lengths);
  const maxDistractorLen = Math.max(...lengths.filter((_, i) => i !== cIdx));

  if (minLen < 42 || minLen < maxLen * 0.60) return null;
  // Count ties (>=) just like pipeline/audit_banks.py (`== max(opt_lens)`)
  const isLongest = lengths[cIdx] >= maxDistractorLen;
  if (isLongest && !allowAsLongest) return null;
  if (trimmedOpts.some((o) => BANNED_PATTERNS.some((rx) => rx.test(o)))) return null;

  for (let i = 0; i < 4; i++) {
    if (i !== cIdx && String(item.wrongOptionNotes[i] || '').trim().length < 20) return null;
  }

  const targetSlot = deterministicSlot(questionIndex);
  const order = [0, 1, 2, 3];
  [order[cIdx], order[targetSlot]] = [order[targetSlot], order[cIdx]];

  const finalOptions = order.map((oldIdx) => trimmedOpts[oldIdx]);
  const wrongOptionNotes = {};
  order.forEach((oldIdx, newIdx) => {
    if (newIdx !== targetSlot) {
      wrongOptionNotes[LETTERS[newIdx]] = String(item.wrongOptionNotes[oldIdx]).trim();
    }
  });

  return {
    isLongest,
    formatted: {
      question: qText,
      options: finalOptions,
      correctAnswers: [LETTERS[targetSlot]],
      explanation: expl,
      wrongOptionNotes,
    },
  };
}

const lastSuccessAt = new Map();
function pickAvailableModel() {
  const now = Date.now();
  const candidates = MODELS.filter(
    (m) => !dailyExhaustedModels.has(m) && now >= (modelCooldownUntil.get(m) || 0)
  );
  if (candidates.length === 0) return null;
  // Prefer models that recently succeeded, preserving initial healthy priority order
  candidates.sort((a, b) => (lastSuccessAt.get(b) || 0) - (lastSuccessAt.get(a) || 0));
  return candidates[0];
}

let allModelsExhausted = false;

async function callGeminiWithRetry(prompt, schema) {
  for (let attempt = 0; attempt < 12; attempt++) {
    if (dailyExhaustedModels.size >= MODELS.length) {
      allModelsExhausted = true;
      return { model: 'exhausted', items: [] };
    }

    const model = pickAvailableModel();
    if (!model) {
      const now = Date.now();
      const pendingWaits = MODELS.filter((m) => !dailyExhaustedModels.has(m))
        .map((m) => (modelCooldownUntil.get(m) || 0) - now)
        .filter((ms) => ms > 0);
      const waitMs = pendingWaits.length > 0 ? Math.min(Math.min(...pendingWaits) + 400, 6000) : 3000;
      console.log(`  [rate-limit] All models cooling down, waiting ${Math.ceil(waitMs / 1000)}s...`);
      await sleep(waitMs);
      continue;
    }

    try {
      const apiPromise = ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a senior technical certification exam author. Write authentic, challenging scenario-based single-select questions with balanced option lengths and accurate technical rationales.',
          responseMimeType: 'application/json',
          responseSchema: schema,
          temperature: 0.78,
        },
      });
      const timeoutPromise = new Promise((_, rej) =>
        setTimeout(() => rej(new Error('Request timeout 60s')), 60000)
      );
      const res = await Promise.race([apiPromise, timeoutPromise]);
      const rawText = String(res.text || '').replace(/```json|```/gi, '').replace(/,\s*([}\]])/g, '$1').trim();
      lastSuccessAt.set(model, Date.now());
      await sleep(250);
      return { model, items: JSON.parse(rawText) };
    } catch (err) {
      const msg = String(err?.message || err);
      console.warn(`  [warn|${model}] ${msg.replace(/\s+/g, ' ').slice(0, 150)}`);
      if (msg.includes('404') || msg.includes('NOT_FOUND') || msg.includes('PerDay') || msg.includes('GenerateRequestsPerDay')) {
        dailyExhaustedModels.add(model);
        continue;
      }
      if (!msg.includes('429') && !msg.includes('RESOURCE_EXHAUSTED') && (/"code":\s*(400|401|403)\b/.test(msg) || msg.includes('API_KEY_INVALID') || msg.includes('API key not valid'))) {
        throw new Error(`Fatal Gemini API error on ${model}: ${msg.slice(0, 200)}`);
      }
      // Fast backoff on transient 503 spikes (5s) vs RPM/timeout (15s)
      const cooldownMs = msg.includes('503') || msg.includes('UNAVAILABLE') ? 5000 : 15000;
      modelCooldownUntil.set(model, Date.now() + cooldownMs);
      lastSuccessAt.set(model, 0);
      await sleep(300);
    }
  }
  return { model: 'none', items: [] };
}

function computeDomainTargets(domains, totalTarget) {
  const targets = domains.map((d) => ({
    name: d.name,
    weight: d.weight,
    target: Math.max(5, Math.round((d.weight / 100) * totalTarget)),
  }));
  const diff = totalTarget - targets.reduce((s, d) => s + d.target, 0);
  if (diff !== 0 && targets.length > 0) {
    const top = [...targets].sort((a, b) => b.weight - a.weight)[0];
    top.target += diff;
  }
  return targets;
}

function countLongest(questions) {
  let n = 0;
  for (const q of questions) {
    const idx = LETTERS.indexOf(q.correctAnswers?.[0]);
    if (idx < 0 || !Array.isArray(q.options)) continue;
    const lens = q.options.map((o) => String(o).length);
    const maxOther = Math.max(...lens.filter((_, i) => i !== idx));
    if (lens[idx] >= maxOther) n++;
  }
  return n;
}

async function generateExamBank(cert) {
  const outPath = path.join(process.cwd(), 'public', 'data', `${cert.id}.json`);
  let questions = [];
  if (fs.existsSync(outPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(outPath, 'utf-8'));
      questions = Array.isArray(existing.questions) ? existing.questions : [];
    } catch {}
  }

  const domainTargets = computeDomainTargets(cert.domains, TARGET_COUNT);
  const existingStems = questions.map((q) => q.question);
  let longestCount = countLongest(questions);
  const prefix = cert.code.toLowerCase().replace(/[^a-z0-9-]/g, '');

  const saveAtomic = () => {
    const tmp = `${outPath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify({ examId: cert.id, questions }, null, 2), 'utf-8');
    fs.renameSync(tmp, outPath);
  };

  console.log(`\n=== [${cert.code}] ${cert.title} (${questions.length}/${TARGET_COUNT}) ===`);

  const domainState = domainTargets.map((d) => ({
    ...d,
    have: questions.filter((q) => q.domain === d.name).length,
    inFlight: 0,
  }));

  let seq = 0;
  const pickNextDomainTask = () => {
    // Pick domain with largest remaining deficit accounting for in-flight batches
    const pending = domainState
      .map((d) => ({ d, rem: d.target - d.have - d.inFlight * (BATCH_SIZE - 2) }))
      .filter((x) => dHasNeed(x.d))
      .sort((a, b) => b.rem - a.rem);
    return pending[0]?.d || null;
  };
  function dHasNeed(d) {
    return d.have < d.target && d.have + d.inFlight * (BATCH_SIZE - 1) < d.target + 10;
  }

  const workers = Array.from({ length: CONCURRENCY }, async (_, wId) => {
    while (true) {
      const dom =
        domainState.find((d) => d.have + d.inFlight * 8 < d.target) ||
        domainState.find((d) => d.have < d.target);
      if (!dom) break;

      dom.inFlight++;
      const mySeq = ++seq;
      const angle = SCENARIO_ANGLES[(mySeq + wId) % SCENARIO_ANGLES.length];
      const count = Math.min(BATCH_SIZE, Math.max(4, dom.target - dom.have));
      const domRecent = questions
        .filter((q) => q.domain === dom.name)
        .slice(-14)
        .map((q) => `- ${q.question.slice(0, 95)}...`)
        .join('\n');

      const prompt = [
        `Certification: ${cert.title} (${cert.code}) by ${cert.provider}`,
        `Domain: ${dom.name} (${dom.weight}% exam weight)`,
        `Scenario Focus: ${angle}`,
        `Unique Seed: w=${wId}-seq=${mySeq}`,
        ``,
        `Generate ${count} unique, realistic exam questions matching current 2026 official exam objectives.`,
        `Strict rules:`,
        `1. Stem: 48-85 words with concrete enterprise constraints, limits, error symptoms, or tradeoffs.`,
        `2. Options: 4 plausible technical choices (95-140 characters each).`,
        `3. CRITICAL LENGTH BALANCE: Keep the correct option crisp (~95-115 chars) and make 2 distractors slightly longer (~118-140 chars) so a distractor is longest.`,
        `4. Single best answer (correctIndex 0..3), 2-sentence explanation, and exact distractor rationales in wrongOptionNotes.`,
        `5. Do NOT repeat any of these existing scenarios:\n${domRecent || 'None yet'}`,
      ].join('\n');

      const { model, items } = await callGeminiWithRetry(prompt, batchSchema);
      dom.inFlight--;

      if (allModelsExhausted) {
        throw new Error('All configured Gemini models exhausted daily RPD quota. Progress saved — resume tomorrow or switch GEMINI_API_KEY.');
      }
      if (!Array.isArray(items) || items.length === 0) {
        console.warn(`  [${cert.code}] Empty/skipped batch (${model}) on ${dom.name.slice(0, 24)}, retrying...`);
        await sleep(2500);
        continue;
      }

      let added = 0;
      for (const item of items) {
        if (dom.have >= dom.target) break;
        const allowLongest = longestCount / Math.max(1, questions.length) < 0.23;
        const idx = questions.length;
        const res = validateCandidate(item, existingStems, idx, allowLongest);
        if (!res) continue;

        questions.push({
          id: `${prefix}-${String(idx + 1).padStart(4, '0')}`,
          domain: dom.name,
          ...res.formatted,
        });
        existingStems.push(res.formatted.question);
        if (res.isLongest) longestCount++;
        dom.have++;
        added++;
      }

      if (added > 0) {
        saveAtomic();
        console.log(
          `  [${cert.code}|${model}] +${added} -> ${dom.name.slice(0, 28)} (${dom.have}/${dom.target}) | Total: ${questions.length}/${TARGET_COUNT}`
        );
      }
    }
  });

  await Promise.all(workers);
  saveAtomic();
  console.log(
    `Finished [${cert.code}]: ${questions.length} Qs | Longest=Ans ${(
      (longestCount / Math.max(1, questions.length)) *
      100
    ).toFixed(1)}%`
  );
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'catalog.json'), 'utf-8'));
  const targetIds = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const certs = catalog.filter((c) => targetIds.includes(c.id));
  if (!certs.length) {
    console.error('Pass cert IDs');
    process.exit(1);
  }
  for (const cert of certs) {
    await generateExamBank(cert);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
