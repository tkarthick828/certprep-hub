import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Safely guard every .includes( call on chained properties (e.g., a.b.includes( -> (a?.b || []).includes()
src = src.replace(
  /([a-zA-Z_$][\w$]*(?:\.[a-zA-Z_$][\w$]*)+)\.includes\(/g,
  (match, expr) => {
    const safeExpr = expr.replace(/\./g, '?.');
    return `(${safeExpr} || []).includes(`;
  }
);

// 2. Wrap the active quiz/exam session in <QuizErrorBoundary> if not yet wrapped
const marker = '{/* ACTIVE PRACTICE OR TIMED EXAM SESSION */}';
const endMarker = '{/* SCORE REPORT */}';
if (!src.includes('<QuizErrorBoundary') && src.includes(marker) && src.includes(endMarker)) {
  src = src.replace(
    marker,
    `<QuizErrorBoundary
              onSkipQuestion={() => {
                setCurrentIndex((prev) =>
                  sessionQuestions.length > 0 ? Math.min(prev + 1, sessionQuestions.length - 1) : 0
                );
              }}
              onExitQuiz={() => {
                setMode(null);
              }}
            >
            ${marker}`
  );
  src = src.replace(
    endMarker,
    `</QuizErrorBoundary>\n\n            ${endMarker}`
  );
  console.log('Wrapped active quiz session in <QuizErrorBoundary>.');
}

fs.writeFileSync(filePath, src, 'utf8');
console.log('Guarded all chained .includes() calls in src/App.jsx.');
