import type { ReactNode } from 'react';

/**
 * Plain text with small matrices drawn inline: [[1 2; 3 4]] is a bracketed
 * matrix (rows split by ";", entries by spaces), [[1; 2]] a column vector,
 * |[1 2; 3 4]| a determinant. Everything else is shown as written.
 */
const TOKEN = /(\[\[[^[\]]*\]\]|\|\[[^[\]]*\]\|)/g;

export function MathText({ s }: { s: string }) {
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
