import fs from 'fs';
const LETTERS = ['A', 'B', 'C', 'D'];
const bank = JSON.parse(fs.readFileSync('public/data/cca-f.json', 'utf8'));

const passing = bank.questions.filter((q) => {
  const ansIdx = LETTERS.indexOf(q.correctAnswers[0]);
  const lens = q.options.map((o) => o.length);
  const maxDistractor = Math.max(...lens.filter((_, i) => i !== ansIdx));
  return lens[ansIdx] <= maxDistractor;
});

fs.writeFileSync('public/data/cca-f.upgraded-progress.json', JSON.stringify(passing, null, 2), 'utf8');
console.log(`✓ Kept ${passing.length}/500 strict items; queued ${500 - passing.length} items for length-parity polish`);
