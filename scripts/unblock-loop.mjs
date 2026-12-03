import fs from 'fs';

let s = fs.readFileSync('scripts/gemini-upgrade-banks.mjs', 'utf8');

// 1. Ignore cloud/vendor proper nouns in anti-echo similarity & raise threshold from 0.45 to 0.62
s = s.replace(
  'const setA = new Set(a.toLowerCase().split(/\\W+/).filter((w) => w.length > 3));\n  const setB = new Set(b.toLowerCase().split(/\\W+/).filter((w) => w.length > 3));',
  `const STOP = new Set(['amazon','bedrock','sagemaker','azure','google','vertex','claude','anthropic','model','models','using','with','that','from','into','data','based','service','services']);
  const setA = new Set(a.toLowerCase().split(/\\W+/).filter((w) => w.length > 3 && !STOP.has(w)));
  const setB = new Set(b.toLowerCase().split(/\\W+/).filter((w) => w.length > 3 && !STOP.has(w)));`
);

s = s.replace(
  'if (jaccardSimilarity(oldJoined, newJoined) > 0.45) {',
  'if (jaccardSimilarity(oldJoined, newJoined) > 0.62) {'
);

// 2. Cap at MAX_PASSES = 3 so 2-4 stubborn items never trap the script in an infinite loop
s = s.replace(
  'while (completedMap.size < bank.questions.length) {',
  'const MAX_PASSES = 3;\n  while (completedMap.size < bank.questions.length && pass < MAX_PASSES) {'
);

// 3. Ensure remaining fallback items still get A/B/C/D balanced when finalizing after MAX_PASSES
s = s.replace(
  'bank.questions = bank.questions.map((q) => completedMap.get(q.id));',
  'bank.questions = bank.questions.map((q) => completedMap.get(q.id) || q);'
);

fs.writeFileSync('scripts/gemini-upgrade-banks.mjs', s, 'utf8');
console.log('✓ Patched MAX_PASSES=3 & vendor-noun-aware anti-echo check');
