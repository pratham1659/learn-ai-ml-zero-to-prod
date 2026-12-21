import { useState } from 'react';

interface PresetDef {
  id: string;
  label: string;
  nText: string;
  maxSafe: string;
  patterns: string;
  checks: { cls: string; ops: string; status: 'ok' | 'warn' | 'bad' }[];
}

const PRESETS: PresetDef[] = [
  {
    id: 'n15',
    label: 'n ≤ 15',
    nText: 'n = 15',
    maxSafe: 'O(2ⁿ) or O(n!)',
    patterns: 'Backtracking, bitmask DP, brute force, subsets, permutations',
    checks: [
      { cls: 'O(n²)', ops: '225', status: 'ok' },
      { cls: 'O(2ⁿ)', ops: '32,768', status: 'ok' },
      { cls: 'O(n!)', ops: '~1.3T (borderline/no)', status: 'warn' },
    ],
  },
  {
    id: 'n20',
    label: 'n ≤ 20',
    nText: 'n = 20',
    maxSafe: 'O(2ⁿ) w/ pruning',
    patterns: 'Backtracking + memoization, meet in the middle, bitmask DP',
    checks: [
      { cls: 'O(n³)', ops: '8,000', status: 'ok' },
      { cls: 'O(2ⁿ)', ops: '~1,000,000', status: 'ok' },
      { cls: 'O(n!)', ops: 'massive', status: 'bad' },
    ],
  },
  {
    id: 'n500',
    label: 'n ≤ 500',
    nText: 'n = 500',
    maxSafe: 'O(n³)',
    patterns: 'Triple nested loops, Floyd–Warshall, interval DP',
    checks: [
      { cls: 'O(n²)', ops: '250,000', status: 'ok' },
      { cls: 'O(n³)', ops: '125,000,000', status: 'warn' },
      { cls: 'O(2ⁿ)', ops: 'overflows', status: 'bad' },
    ],
  },
  {
    id: 'n2000',
    label: 'n ≤ 2,000',
    nText: 'n = 2,000',
    maxSafe: 'O(n²)',
    patterns: '2D DP, nested loops, pair-based counting, LCS',
    checks: [
      { cls: 'O(n log n)', ops: '~22,000', status: 'ok' },
      { cls: 'O(n²)', ops: '4,000,000', status: 'ok' },
      { cls: 'O(n³)', ops: '8,000,000,000', status: 'bad' },
    ],
  },
  {
    id: 'n1e5',
    label: 'n ≤ 10⁵',
    nText: 'n = 100,000',
    maxSafe: 'O(n log n)',
    patterns: 'Sorting, binary search, heap, merge sort, hash map, sliding window, two pointers',
    checks: [
      { cls: 'O(n)', ops: '100,000', status: 'ok' },
      { cls: 'O(n log n)', ops: '~1,700,000', status: 'ok' },
      { cls: 'O(n²)', ops: '10,000,000,000', status: 'bad' },
    ],
  },
  {
    id: 'n1e6',
    label: 'n ≤ 10⁶',
    nText: 'n = 1,000,000',
    maxSafe: 'O(n)',
    patterns: 'Single pass, hashing, prefix sum, two pointers, frequency array (if small domain)',
    checks: [
      { cls: 'O(log n)', ops: '~20', status: 'ok' },
      { cls: 'O(n)', ops: '1,000,000', status: 'ok' },
      { cls: 'O(n log n)', ops: '~20,000,000', status: 'warn' },
    ],
  },
  {
    id: 'n1e9',
    label: 'n ≥ 10⁸',
    nText: 'n = 1,000,000,000',
    maxSafe: 'O(log n) or O(1)',
    patterns: 'Binary search on answer, math formulas, bit manipulation, streaming',
    checks: [
      { cls: 'O(1)', ops: '1', status: 'ok' },
      { cls: 'O(log n)', ops: '~30', status: 'ok' },
      { cls: 'O(n)', ops: '1,000,000,000', status: 'bad' },
    ],
  },
];

export function ConstraintPickerWidget() {
  const [activeId, setActiveId] = useState('n1e5');
  const p = PRESETS.find((x) => x.id === activeId) ?? PRESETS[4];

  return (
    <div className="blog-widget" aria-label="Interactive constraint to Big-O picker">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Constraint → Algorithm Picker</span>
          <h3 className="blog-widget__title">Pick an input constraint to see what survives</h3>
        </div>
      </div>

      <div className="blog-preset-row" style={{ marginBottom: 12 }}>
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`blog-preset-btn ${activeId === item.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="constraint-grid">
        {p.checks.map((c) => (
          <div key={c.cls} className={`constraint-card status-${c.status}`}>
            <span className="constraint-card__cls">{c.cls}</span>
            <strong className="constraint-card__ops">{c.ops}</strong>
            <span className="constraint-card__verdict">
              {c.status === 'ok' ? 'SAFE' : c.status === 'warn' ? 'BORDERLINE' : 'TOO SLOW'}
            </span>
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>Max safe target for <strong>{p.nText}</strong>: <code>{p.maxSafe}</code></span>
        <span><strong>Think:</strong> {p.patterns}</span>
      </div>
    </div>
  );
}
