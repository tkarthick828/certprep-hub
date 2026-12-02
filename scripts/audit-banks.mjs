import fs from 'fs';

const file = process.argv[2] || 'public/data/cca-f.upgraded-progress.json';
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
const questions = Array.isArray(raw) ? raw : raw.questions;

let longestIsCorrect = 0;
const dist = { A: 0, B: 0, C: 0, D: 0 };
let totalStemWords = 0;

for (const q of questions) {
  totalStemWords += q.question.trim().split(/\s+/).length;
  const ans = q.correctAnswers[0];
  dist[ans] = (dist[ans] || 0) + 1;
  const lens = q.options.map((o) => o.length);
  const maxLen = Math.max(...lens);
  const ansIdx = ['A', 'B', 'C', 'D'].indexOf(ans);
  if (lens[ansIdx] === maxLen) longestIsCorrect++;
}

console.log(`=== Quality Scorecard: ${file} (${questions.length} items) ===`);
console.log(`Avg stem length      : ${(totalStemWords / questions.length).toFixed(1)} words`);
console.log(`Longest option = ans : ${longestIsCorrect}/${questions.length} (${((longestIsCorrect / questions.length) * 100).toFixed(1)}%) [Target: ~25%]`);
console.log(`Answer distribution  :`, dist);
