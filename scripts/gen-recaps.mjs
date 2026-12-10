import fs from 'node:fs';
import path from 'node:path';
import { STUDY_DECKS } from '../src/studyDecksData.js';

const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'data', 'catalog.json'), 'utf-8'));
const deckById = new Map(STUDY_DECKS.map((d) => [d.id, d]));

const recaps = {};

for (const cert of catalog) {
  const deck = deckById.get(cert.id);
  const topics = deck?.topics || [];
  const domains = [...(cert.domains || [])].sort((a, b) => b.weight - a.weight);
  const top2 = domains.slice(0, 2).map((d) => `**${d.name}** (${d.weight}%)`).join(' • ');
  const rest = domains.slice(2).map((d) => `${d.name} (${d.weight}%)`).join(' • ');

  // Pull real, unique examTips and commonTraps from studyDecksData.js
  const uniqueTips = [...new Set(topics.map((t) => t.examTip).filter(Boolean))].slice(0, 3);
  const uniqueTraps = [...new Set(topics.map((t) => t.commonTrap).filter(Boolean))].slice(0, 4);

  const seconds0to20 = [
    `**Exam Format:** ${cert.examQuestionCount} questions in **${cert.durationMinutes} minutes** • Pass Mark: **${cert.passMarkDisplay}**.`,
    top2 ? `**Highest-Weight Domains:** ${top2}.` : `**Blueprint:** ${cert.blueprintVersion || '2026 Official Guide'}.`,
    uniqueTips[0] || `Prioritize **${cert.provider} native managed services**, least privilege, and automated resilience.`,
  ];

  const seconds20to40 = uniqueTraps.length > 0
    ? uniqueTraps.slice(0, 3).map((trap) => `**Trap:** ${trap}`)
    : [
        `**Trap:** Choosing custom/manual scripts when ${cert.provider} offers a native managed service.`,
        `**Trap:** Granting wildcard permissions instead of scoped least-privilege roles.`,
        `**Trap:** Ignoring cost, quota, or latency constraints stated in the scenario.`,
      ];

  const seconds40to60 = [
    rest ? `**Remaining Domains:** ${rest}.` : `**Scoring:** ${cert.scoringType || 'Scaled'}.`,
    uniqueTips[1] || `Eliminate options that violate security, compliance, or HA constraints first.`,
    uniqueTips[2] || `Target **80%+** in Timed Exam Mode before sitting the live ${cert.code} exam.`,
  ];

  const numbersToMemorize = [
    { label: 'Questions', value: `${cert.examQuestionCount} Qs` },
    { label: 'Duration', value: `${cert.durationMinutes} mins` },
    { label: 'Pass Mark', value: cert.passMarkDisplay },
    ...(domains[0] ? [{ label: `Top Domain (${domains[0].weight}%)`, value: domains[0].name }] : []),
  ];

  // Build unique decisionMatrix rows from topics first, then remaining domains
  const decisionMatrix = [];
  const usedDomains = new Set();
  for (const t of topics) {
    if (decisionMatrix.length >= 5) break;
    if (!t.examTip) continue;
    usedDomains.add(t.domain);
    decisionMatrix.push({
      scenario: `${t.domain}: ${t.title}`,
      choice: t.examTip,
    });
  }
  for (const d of domains) {
    if (decisionMatrix.length >= 5) break;
    if (usedDomains.has(d.name)) continue;
    decisionMatrix.push({
      scenario: `${d.name} (${d.weight}% exam weight)`,
      choice: `Apply ${cert.provider} ${cert.code} best-practice architecture for ${d.name} with least privilege and high availability.`,
    });
  }

  const preExamChecklist = [
    `Complete all ${topics.length} study postcards and quick-checks for ${cert.code}.`,
    `Review every Traps & Tricks card so you don't fall for plausible distractors.`,
    `Score 80%+ on a full ${cert.examQuestionCount}-question Timed Mock Exam (${cert.durationMinutes} mins).`,
    `Pace yourself at ~${Math.floor((cert.durationMinutes * 60) / Math.max(1, cert.examQuestionCount))} seconds per question and flag long stems for review.`,
  ];

  recaps[cert.id] = {
    code: cert.code,
    title: cert.title,
    examSnapshot: {
      questions: cert.examQuestionCount,
      durationMinutes: cert.durationMinutes,
      passMark: cert.passMarkDisplay,
      pacingTip: `~${Math.floor((cert.durationMinutes * 60) / Math.max(1, cert.examQuestionCount))}s / question`,
    },
    seconds0to20,
    seconds20to40,
    seconds40to60,
    numbersToMemorize,
    decisionMatrix,
    preExamChecklist,
  };
}

fs.writeFileSync(path.join(process.cwd(), 'public', 'data', 'recaps.json'), JSON.stringify(recaps, null, 2) + '\n', 'utf-8');
console.log(`✓ Generated rich public/data/recaps.json for ${Object.keys(recaps).length} certifications`);
