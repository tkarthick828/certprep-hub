import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

src = src
  .replaceAll('key={opt.id}', 'key={`${optId}-${optIdx}`}')
  .replaceAll('onClick={() => handleSelectOption(q, opt.id)}', 'onClick={() => handleSelectOption(q, optId)}')
  .replaceAll(
    'className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition flex items-start gap-3 ${cardStyle}`}',
    'className={`w-full min-w-0 text-left p-3.5 rounded-xl border text-xs leading-relaxed transition flex items-start gap-3 ${cardStyle}`}'
  )
  .replaceAll('<span className="font-bold shrink-0 mt-0.5">{opt.id}.</span>', '<span className="font-bold shrink-0 mt-0.5">{optId}.</span>')
  .replaceAll('<span className="flex-1">{opt.text}</span>', '<span className="flex-1 min-w-0 break-words">{optText}</span>')
  .replaceAll(
    '<p className="text-sm font-medium text-slate-900 leading-relaxed mb-5">',
    '<p className="text-sm font-medium text-slate-900 leading-relaxed mb-5 min-w-0 break-words">'
  )
  .replaceAll(
    'Why {q.correctAnswers.join(\', \')} is correct:',
    'Why {(Array.isArray(q.correctAnswers) ? q.correctAnswers : []).join(\', \')} is correct:'
  )
  .replaceAll(
    '<p className="text-slate-700 leading-relaxed">{q.explanation}</p>',
    '<p className="text-slate-700 leading-relaxed break-words">{q.explanation || \'\'}</p>'
  );

fs.writeFileSync(filePath, src, 'utf8');
console.log('Applied remaining option and text-wrapping fixes to src/App.jsx');
