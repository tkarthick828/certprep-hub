import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

const brokenMapPattern = /\{(Array\.isArray\(q\.options\)\s*\?\s*q\.options\s*:\s*\[\]|q\.options)\.map\(\(opt\)\s*=>\s*\{[\s\S]*?const isCorrect = [^\n]+/;

const cleanMapHeader = `{(Array.isArray(q.options) ? q.options : []).map((rawOpt, optIdx) => {
                          const isObj = rawOpt && typeof rawOpt === 'object';
                          const optId = isObj && rawOpt.id ? String(rawOpt.id) : String.fromCharCode(65 + optIdx);
                          const optText = isObj
                            ? String(rawOpt.text ?? rawOpt.label ?? rawOpt.value ?? '')
                            : String(rawOpt ?? '');
                          const correctList = Array.isArray(q.correctAnswers) ? q.correctAnswers : [];
                          const isSelected = userAns === optId;
                          const isCorrect = correctList.includes(optId);`;

if (brokenMapPattern.test(src)) {
  src = src.replace(brokenMapPattern, cleanMapHeader);
  fs.writeFileSync(filePath, src, 'utf8');
  console.log('Fixed optId / optIdx / optText definition in src/App.jsx');
} else {
  console.error('Pattern not found; printing lines around optId:');
  src.split('\n').forEach((line, i) => {
    if (line.includes('optId')) console.log(`${i + 1}: ${line}`);
  });
  process.exit(1);
}
