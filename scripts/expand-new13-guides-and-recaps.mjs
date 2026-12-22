import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'public', 'data', 'catalog.json'), 'utf-8'));
const recapsPath = path.join(root, 'public', 'data', 'recaps.json');
const recaps = JSON.parse(fs.readFileSync(recapsPath, 'utf-8'));

const TARGETS = [
  'az-204', 'ai-900', 'dp-900', 'ai-102',
  'dp-203', 'sc-900', 'az-700', 'dp-300',
  'sc-300', 'sc-200', 'cka', 'cissp', 'mls-c01',
];

function shortTitleFromStem(stem = '', domain = '') {
  const clean = String(stem).replace(/\s+/g, ' ').trim();
  const words = clean.split(' ').slice(0, 9).join(' ');
  return words.length > 10 ? `${words.replace(/[.,;:]$/, '')}…` : `${domain} Pattern`;
}

for (const id of TARGETS) {
  const cert = catalog.find((c) => c.id === id);
  if (!cert) continue;

  const guidePath = path.join(root, 'src', 'data', 'guides', `${id}.js`);
  const rawGuide = fs.readFileSync(guidePath, 'utf-8');
  const match = rawGuide.match(/export const guide = (\{[\s\S]*\});/);
  if (!match) continue;
  const guide = JSON.parse(match[1]);
  const topics = Array.isArray(guide.topics) ? guide.topics : [];

  const bank = JSON.parse(fs.readFileSync(path.join(root, 'public', 'data', `${id}.json`), 'utf-8'));
  const qs = bank.questions || [];

  // Pull evenly spaced unique questions from the verified 500-Q bank to reach 10 rich postcards
  const needed = Math.max(0, 10 - topics.length);
  if (needed > 0 && qs.length > 0) {
    const step = Math.max(1, Math.floor(qs.length / (needed + 1)));
    let picked = 0;
    for (let i = step; i < qs.length && picked < needed; i += step) {
      const q = qs[i];
      if (!q || !q.question || !Array.isArray(q.options)) continue;
      const ansLetter = Array.isArray(q.correctAnswers) ? q.correctAnswers[0] : 'A';
      const ansIdx = ['A', 'B', 'C', 'D'].indexOf(ansLetter);
      const ansText = String(q.options[ansIdx >= 0 ? ansIdx : 0] || '').trim();
      const firstWrong = Object.values(q.wrongOptionNotes || {})[0] || 'Avoid selecting suboptimal defaults without checking least-privilege and HA constraints.';
      topics.push({
        id: `${id}-t-${topics.length + 1}`,
        domain: q.domain || cert.domains?.[0]?.name || 'Core Architecture',
        title: shortTitleFromStem(q.question, q.domain || cert.code),
        definition: String(q.explanation || ansText).trim(),
        characteristics: [
          `Best Practice: ${ansText}`,
          ...Object.values(q.wrongOptionNotes || {}).slice(0, 2).map((n) => `Why distractors fail: ${n}`),
        ],
        examTip: ansText,
        quickCheck: {
          question: String(q.question).trim(),
          answer: ansText,
        },
        commonTrap: String(firstWrong).trim(),
      });
      picked++;
    }
  }

  guide.topics = topics;
  fs.writeFileSync(
    guidePath,
    `export const guide = ${JSON.stringify(guide, null, 2)};\nexport default guide;\n`,
    'utf-8'
  );

  // Build complete 1-Minute Cheat Sheet recap matching exact schema
  const sortedDomains = [...(cert.domains || [])].sort((a, b) => (b.weight || 0) - (a.weight || 0));
  const topDoms = sortedDomains.slice(0, 2);
  const restDoms = sortedDomains.slice(2);
  const passMark = cert.passMarkDisplay || cert.passScore || '700 / 1000';
  const pacingSec = Math.max(45, Math.round(((cert.durationMinutes || 120) * 60) / Math.max(1, cert.examQuestionCount || 50)));

  recaps[id] = {
    code: cert.code,
    title: cert.title,
    examSnapshot: {
      questions: cert.examQuestionCount,
      durationMinutes: cert.durationMinutes,
      passMark,
      pacingTip: `~${pacingSec}s / question`,
    },
    seconds0to20: [
      `**Exam Format:** ${cert.examQuestionCount} questions in **${cert.durationMinutes} minutes** • Pass Mark: **${passMark}**.`,
      `**Highest-Weight Domains:** ${topDoms.map((d) => `**${d.name}** (${d.weight}%)`).join(' • ')}.`,
      topics[0]?.examTip || `Focus first on ${topDoms[0]?.name || 'core architecture'}.`,
    ],
    seconds20to40: topics.slice(0, 3).map((t) => `**Trap:** ${t.commonTrap}`),
    seconds40to60: [
      restDoms.length
        ? `**Remaining Domains:** ${restDoms.map((d) => `${d.name} (${d.weight}%)`).join(' • ')}.`
        : `**Core Principle:** Always eliminate options that violate least privilege or single-point-of-failure resilience.`,
      topics[3]?.examTip || topics[1]?.examTip || '',
      topics[4]?.examTip || topics[2]?.examTip || '',
    ].filter(Boolean),
    numbersToMemorize: [
      { label: 'Questions', value: `${cert.examQuestionCount} Qs` },
      { label: 'Duration', value: `${cert.durationMinutes} mins` },
      { label: 'Pass Mark', value: passMark },
      { label: `Top Domain (${topDoms[0]?.weight || 0}%)`, value: topDoms[0]?.name || cert.code },
    ],
    decisionMatrix: topics.slice(0, 5).map((t) => ({
      scenario: `${t.domain}: ${t.title}`,
      choice: t.examTip || t.definition,
    })),
    preExamChecklist: [
      `Complete all ${topics.length} study postcards and quick-checks for ${cert.code}.`,
      `Review every Traps & Tricks card so you don't fall for plausible distractors.`,
      `Score 80%+ on a full ${cert.examQuestionCount}-question Timed Mock Exam (${cert.durationMinutes} mins).`,
      `Pace yourself at ~${pacingSec} seconds per question and flag long stems for review.`,
    ],
  };

  console.log(`Updated ${id}: ${topics.length} topics + recap generated`);
}

fs.writeFileSync(recapsPath, JSON.stringify(recaps, null, 2), 'utf-8');

// Update src/data/guides/index.js topicCount for the 13 updated exams
const indexPath = path.join(root, 'src', 'data', 'guides', 'index.js');
let indexRaw = fs.readFileSync(indexPath, 'utf-8');
for (const id of TARGETS) {
  const re = new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"topicCount":\\s*)\\d+`, 'm');
  indexRaw = indexRaw.replace(re, '$110');
}
fs.writeFileSync(indexPath, indexRaw, 'utf-8');
console.log('Synced recaps.json and guides/index.js successfully.');
