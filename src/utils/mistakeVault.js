const STORAGE_KEY = 'aimockcerts_mistake_vault_v1';
const INTERVALS_DAYS = [1, 3, 7];

function readVault() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function writeVault(vault) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vault));
  } catch {
    // ignore storage quota errors
  }
}

export function recordMistake(certId, question) {
  if (!certId || !question?.id) return;
  const vault = readVault();
  if (!vault[certId]) vault[certId] = {};
  const now = Date.now();
  vault[certId][question.id] = {
    id: question.id,
    domain: question.domain || 'General',
    question: question.question,
    streak: 0,
    nextReviewAt: now + INTERVALS_DAYS[0] * 86400000,
    updatedAt: now,
  };
  writeVault(vault);
}

export function recordVaultCorrect(certId, questionId) {
  if (!certId || !questionId) return;
  const vault = readVault();
  const entry = vault[certId]?.[questionId];
  if (!entry) return;
  const nextStreak = (entry.streak || 0) + 1;
  if (nextStreak >= 2) {
    delete vault[certId][questionId];
  } else {
    const days = INTERVALS_DAYS[Math.min(nextStreak, INTERVALS_DAYS.length - 1)];
    entry.streak = nextStreak;
    entry.nextReviewAt = Date.now() + days * 86400000;
    entry.updatedAt = Date.now();
  }
  writeVault(vault);
}

export function getMistakeVaultStats(certId) {
  const entries = Object.values(readVault()[certId] || {});
  const now = Date.now();
  const due = entries.filter((e) => (e.nextReviewAt || 0) <= now);
  return { total: entries.length, dueCount: due.length, due, entries };
}
