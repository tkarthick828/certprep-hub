import fs from 'fs';
const LETTERS = ['A', 'B', 'C', 'D'];
const file = 'public/data/cca-f.json';
const bank = JSON.parse(fs.readFileSync(file, 'utf8'));

bank.questions = bank.questions.map((q, idx) => {
  const curSlot = LETTERS.indexOf(q.correctAnswers[0]);
  const targetSlot = (idx * 3 + Math.floor(idx / 4)) % 4;
  if (curSlot === targetSlot) return q;

  const order = [0, 1, 2, 3];
  [order[curSlot], order[targetSlot]] = [order[targetSlot], order[curSlot]];

  const newOptions = order.map((oldIdx) => q.options[oldIdx]);
  const newNotes = {};
  order.forEach((oldIdx, newIdx) => {
    if (newIdx !== targetSlot) {
      newNotes[LETTERS[newIdx]] = q.wrongOptionNotes[LETTERS[oldIdx]];
    }
  });

  return {
    ...q,
    options: newOptions,
    correctAnswers: [LETTERS[targetSlot]],
    wrongOptionNotes: newNotes,
  };
});

fs.writeFileSync(file, JSON.stringify(bank, null, 2) + '\n', 'utf8');
console.log('✓ Rebalanced A/B/C/D slots across', bank.questions.length, 'questions in', file);
