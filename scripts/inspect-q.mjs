import fs from 'fs';
import path from 'path';

const dataDir = path.resolve('public/data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && f !== 'catalog.json');

for (const file of files) {
  const raw = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
  const qs = Array.isArray(raw) ? raw : Array.isArray(raw?.questions) ? raw.questions : [];
  const match = qs.find(q => JSON.stringify(q).toLowerCase().includes('multi-agent orchestration')) || qs[0];
  console.log(`=== ${file} (${qs.length} qs) ===`);
  if (match) {
    console.log('Keys:', Object.keys(match));
    console.log('options:', JSON.stringify(match.options, null, 2));
    console.log('explanation:', match.explanation ?? '(none)');
    console.log('correctAnswers:', match.correctAnswers ?? match.answer ?? match.correctAnswer ?? '(none)');
  }
}
