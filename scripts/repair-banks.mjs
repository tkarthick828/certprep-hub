import fs from 'fs';
import path from 'path';

const dataDir = path.resolve('public/data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && f !== 'catalog.json');

let totalFixed = 0;

for (const file of files) {
  const fullPath = path.join(dataDir, file);
  const raw = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const isArray = Array.isArray(raw);
  const questions = isArray ? raw : Array.isArray(raw?.questions) ? raw.questions : [];
  let fixedInFile = 0;

  questions.forEach((q, idx) => {
    if (!q || typeof q !== 'object') {
      questions[idx] = {
        id: `${file}-${idx}`,
        question: 'Sample scenario question could not be loaded for this item.',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        answer: 0,
        explanation: 'Review the domain guide for this topic.'
      };
      fixedInFile++;
      return;
    }

    const qText = q.question ?? q.prompt ?? q.text ?? '';
    if (!q.question && qText) {
      q.question = String(qText);
      fixedInFile++;
    } else if (!q.question) {
      q.question = `Question ${idx + 1}`;
      fixedInFile++;
    }

    if (!Array.isArray(q.options) || q.options.length < 2) {
      if (q.options && typeof q.options === 'object') {
        q.options = Object.values(q.options).map(v => String(v ?? ''));
      } else {
        q.options = ['Option A', 'Option B', 'Option C', 'Option D'];
      }
      fixedInFile++;
    } else {
      const normalizedOpts = q.options.map(opt => {
        if (typeof opt === 'string' || typeof opt === 'number') return String(opt);
        if (opt && typeof opt === 'object') return String(opt.text ?? opt.label ?? opt.value ?? JSON.stringify(opt));
        return 'Option';
      });
      if (normalizedOpts.some((v, i) => v !== q.options[i])) {
        q.options = normalizedOpts;
        fixedInFile++;
      }
    }

    if (typeof q.explanation !== 'string') {
      q.explanation = q.explanation == null ? '' : String(q.explanation);
      fixedInFile++;
    }
  });

  if (fixedInFile > 0) {
    const outObj = isArray ? questions : { ...raw, questions };
    fs.writeFileSync(fullPath, JSON.stringify(outObj, null, 2) + '\n', 'utf8');
    console.log(`[FIXED] ${file}: repaired ${fixedInFile} field(s) across ${questions.length} questions`);
    totalFixed += fixedInFile;
  } else {
    console.log(`[OK]    ${file}: ${questions.length} questions clean`);
  }
}

console.log(`Total fields repaired across ${files.length} files: ${totalFixed}`);
