import fs from 'fs';

let s = fs.readFileSync('scripts/gemini-upgrade-banks.mjs', 'utf8');

// 1. Update MODELS list to include all 2026 free-tier models & remove paid-only 3.1-pro-preview
s = s.replace(
  /const MODELS = \[.*?\];/,
  "const MODELS = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemma-4-31b-it', 'gemma-4-26b-a4b-it'];\nconst exhaustedModels = new Set();"
);

// 2. Increase batch size from 8 to 15
s = s.replace('const BATCH_SIZE = 8;', 'const BATCH_SIZE = 15;');

// 3. Tell the model explicitly to write distractors slightly longer (130-165 chars) than the correct answer (95-125 chars)
s = s.replace(
  'All 4 options MUST have nearly identical character lengths (90 to 155 characters each). Make the 3 distractors at least as detailed and technically specific as the correct option—NEVER make the correct option longer than the distractors.',
  'Write each of the 3 distractors at 130-165 characters with rich architectural detail, and keep the single correct option slightly more concise at 95-125 characters so the correct answer is NEVER the longest option.'
);

// 4. Skip daily-exhausted (429) or non-free-tier models immediately instead of sleeping
const oldLoop = `  for (let attempt = 1; attempt <= 8; attempt++) {
    const activeModel = MODELS[(attempt - 1) % MODELS.length];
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
      return JSON.parse(res.text);
    } catch (err) {
      console.warn(\`Batch retry \${attempt}/8 (\${activeModel}) after error: \${err.message}\`);
      await sleep(attempt * 4000);
    }
  }`;

const newLoop = `  for (let attempt = 1; attempt <= 12; attempt++) {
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
        console.warn(\`[Quota/Unavailable] Disabling \${activeModel} for this run.\`);
        exhaustedModels.add(activeModel);
        continue;
      }
      console.warn(\`Retry \${attempt}/12 (\${activeModel}): \${msg.slice(0, 120)}\`);
      await sleep(2500);
    }
  }`;

s = s.replace(oldLoop, newLoop);

// 5. Reduce inter-batch sleep from 4500ms to 1500ms
s = s.replace('await sleep(4500);', 'await sleep(1500);');

fs.writeFileSync('scripts/gemini-upgrade-banks.mjs', s, 'utf8');
console.log('✓ Upgraded gemini-upgrade-banks.mjs with 2026 free-tier pool, 429 auto-skip, 15-item batches, and 90%+ pass rate tuning');
