import type { ReactNode } from 'react';

/**
 * Plain text with small matrices drawn inline: [[1 2; 3 4]] is a bracketed
 * matrix (rows split by ";", entries by spaces), [[1; 2]] a column vector,
 * |[1 2; 3 4]| a determinant. Everything else is shown as written.
 *
 * A text with line breaks (a worked solution) is shown line by line; a line
 * that starts with "Шаг 3." / "Step 3." / "Ответ:" / "Answer:" / "Проверка:" /
 * "Check:" gets that label in bold, so the steps are easy to follow.
 */
const TOKEN = /(\[\[[^[\]]*\]\]|\|\[[^[\]]*\]\|)/g;
const LABEL = /^((?:Шаг|Step) \d+\.|Ответ:|Answer:|Проверка:|Check:)/;

export function MathText({ s }: { s: string }) {
  if (s.includes('\n')) {
    return <>{s.split('\n').map((line, k) => {
      const m = line.match(LABEL);
      return (
        <span key={k} className={`mx-line ${m ? 'mx-step' : ''}`}>
          {m ? <><b>{m[1]}</b><Inline s={line.slice(m[1].length)} /></> : <Inline s={line} />}
        </span>
      );
    })}</>;
  }
  return <Inline s={s} />;
}

function Inline({ s }: { s: string }) {
  return <>{s.split(TOKEN).map((part, k) => {
    const det = part.startsWith('|[');
    if (!det && !part.startsWith('[[')) return part;
    const rows = part.slice(2, -2).split(';').map((r) => r.trim().split(/\s+/));
    const cols = Math.max(...rows.map((r) => r.length));
    return (
      <span key={k} className={`mx ${det ? 'mx-det' : ''}`} role="math" aria-label={part}>
        <span className="mx-grid" style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}>
          {rows.flatMap((r, i) => Array.from({ length: cols }, (_, j) => <span key={`${i}-${j}`}>{r[j] ?? ''}</span>))}
        </span>
      </span>
    );
  })}</>;
}

export const fmtMath = (s: string): ReactNode => <MathText s={s} />;
