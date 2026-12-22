import { useState } from 'react';

type OpId = 'union' | 'intersect' | 'comp-a' | 'diff' | 'demorgan';

const OPS: Record<
  OpId,
  { label: string; expr: string; meaning: string; formula: string }
> = {
  union: {
    label: 'A ∪ B',
    expr: 'Union (A OR B)',
    meaning: 'Outcome belongs to A, B, or both.',
    formula: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
  },
  intersect: {
    label: 'A ∩ B',
    expr: 'Intersection (A AND B)',
    meaning: 'Outcome belongs to both A and B simultaneously.',
    formula: 'P(A ∩ B) = P(A) · P(B | A)',
  },
  'comp-a': {
    label: 'Aᶜ',
    expr: 'Complement (NOT A)',
    meaning: 'Every outcome in sample space Ω outside A.',
    formula: 'P(Aᶜ) = 1 − P(A)',
  },
  diff: {
    label: 'A \\ B',
    expr: 'Difference (A only)',
    meaning: 'Outcomes inside A that are excluded from B.',
    formula: 'P(A \\ B) = P(A) − P(A ∩ B)',
  },
  demorgan: {
    label: '(A ∪ B)ᶜ',
    expr: 'De Morgan’s Law',
    meaning: 'Neither A nor B occurs — equals Aᶜ ∩ Bᶜ.',
    formula: 'P((A ∪ B)ᶜ) = P(Aᶜ ∩ Bᶜ) = 1 − P(A ∪ B)',
  },
};

export function VennSetWidget() {
  const [op, setOp] = useState<OpId>('union');
  const d = OPS[op];

  // Illustrative disjoint partition probabilities summing to 1.0
  const pAOnly = 0.25;
  const pBoth = 0.15;
  const pBOnly = 0.20;
  const pNeither = 0.40;

  const prob =
    op === 'union'
      ? pAOnly + pBoth + pBOnly
      : op === 'intersect'
        ? pBoth
        : op === 'comp-a'
          ? pBOnly + pNeither
          : op === 'diff'
            ? pAOnly
            : pNeither;

  const outsideFill = op === 'comp-a' || op === 'demorgan' ? 'rgba(232, 113, 79, 0.20)' : 'var(--paper-2)';
  const aFill = op === 'union' || op === 'diff' ? 'rgba(46, 147, 135, 0.42)' : 'transparent';
  const bFill = op === 'union' || op === 'comp-a' ? 'rgba(232, 113, 79, 0.40)' : 'transparent';
  const midFill = op === 'union' || op === 'intersect' ? 'rgba(91, 67, 156, 0.48)' : 'transparent';

  return (
    <div className="blog-widget" aria-label="Interactive Venn diagram set operations">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Sample Space Venn Diagram</span>
          <h3 className="blog-widget__title">{d.expr}</h3>
        </div>
        <div className="blog-preset-row">
          {(Object.keys(OPS) as OpId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`blog-preset-btn ${op === id ? 'is-active' : ''}`}
              onClick={() => setOp(id)}
            >
              {OPS[id].label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 440 190" className="quad-svg" role="img" aria-label={`Venn diagram for ${d.expr}`}>
        <defs>
          <clipPath id="clip-a">
            <circle cx="180" cy="96" r="64" />
          </clipPath>
          <clipPath id="clip-b">
            <circle cx="260" cy="96" r="64" />
          </clipPath>
        </defs>

        {/* Universal set Ω */}
        <rect x="20" y="14" width="400" height="162" rx="12" fill={outsideFill} stroke="var(--ink)" strokeWidth="1.5" />
        <text x="34" y="34" fontSize="11" fontWeight="700" fill="var(--ink)">Ω (1.00)</text>

        {/* Set A fill */}
        <circle cx="180" cy="96" r="64" fill={aFill} />
        {/* Set B fill */}
        <circle cx="260" cy="96" r="64" fill={bFill} />
        {/* Erase A from comp-a fill visually */}
        {op === 'comp-a' && <circle cx="180" cy="96" r="64" fill="var(--paper-2)" />}
        {/* Intersection region clipped to A ∩ B */}
        <g clipPath="url(#clip-a)">
          <circle cx="260" cy="96" r="64" fill={midFill} />
        </g>

        {/* Circle outlines */}
        <circle cx="180" cy="96" r="64" fill="none" stroke="var(--role-b-ink)" strokeWidth="2.2" />
        <circle cx="260" cy="96" r="64" fill="none" stroke="var(--accent-ink)" strokeWidth="2.2" />

        {/* Labels */}
        <text x="150" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">A only</text>
        <text x="150" y="110" textAnchor="middle" fontSize="10.5" fill="var(--ink-2)">0.25</text>

        <text x="220" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">A ∩ B</text>
        <text x="220" y="110" textAnchor="middle" fontSize="10.5" fill="var(--ink-2)">0.15</text>

        <text x="290" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">B only</text>
        <text x="290" y="110" textAnchor="middle" fontSize="10.5" fill="var(--ink-2)">0.20</text>

        <text x="380" y="160" textAnchor="end" fontSize="10.5" fill="var(--muted)">Neither: 0.40</text>
      </svg>

      <div className="blog-widget__status is-neutral">
        <span><code>{d.formula}</code> = <strong>{prob.toFixed(2)}</strong></span>
        <span>{d.meaning}</span>
      </div>
    </div>
  );
}
