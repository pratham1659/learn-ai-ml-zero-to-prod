import { useState } from 'react';

type CaseId = 'row' | 'col-row' | 'scalar' | 'error';

const CASES: Record<CaseId, { label: string; aShape: string; bShape: string; outShape: string; ok: boolean; desc: string; a: number[][]; b: number[][]; out: (number | string)[][] }> = {
  scalar: {
    label: '(2, 3) + scalar',
    aShape: '(2, 3)',
    bShape: '()',
    outShape: '(2, 3)',
    ok: true,
    desc: 'Scalar 10 stretches virtually to match every cell — zero extra memory copied!',
    a: [[1, 2, 3], [4, 5, 6]],
    b: [[10, 10, 10], [10, 10, 10]],
    out: [[11, 12, 13], [14, 15, 16]],
  },
  row: {
    label: '(2, 3) + (3,)',
    aShape: '(2, 3)',
    bShape: '(1, 3)',
    outShape: '(2, 3)',
    ok: true,
    desc: 'Right-aligned: (2, 3) and (1, 3). Dimension 1 stretches to 2 across rows.',
    a: [[1, 2, 3], [4, 5, 6]],
    b: [[10, 20, 30], [10, 20, 30]],
    out: [[11, 22, 33], [14, 25, 36]],
  },
  'col-row': {
    label: '(2, 1) + (1, 3)',
    aShape: '(2, 1)',
    bShape: '(1, 3)',
    outShape: '(2, 3)',
    ok: true,
    desc: 'Both arrays stretch along their size-1 axis to produce a full (2, 3) grid!',
    a: [[1, 1, 1], [10, 10, 10]],
    b: [[1, 2, 3], [1, 2, 3]],
    out: [[2, 3, 4], [11, 12, 13]],
  },
  error: {
    label: '(2, 3) + (2,)',
    aShape: '(2, 3)',
    bShape: '(1, 2)',
    outShape: 'ValueError!',
    ok: false,
    desc: 'Right-aligned trailing dims are 3 vs 2 — neither is 1, so broadcasting FAILS.',
    a: [[1, 2, 3], [4, 5, 6]],
    b: [[10, 20]],
    out: [['ERR', 'ERR', 'ERR'], ['ERR', 'ERR', 'ERR']],
  },
};

export function NumpyBroadcastWidget() {
  const [cid, setCid] = useState<CaseId>('row');
  const c = CASES[cid];

  const renderGrid = (rows: (number | string)[][], tone: 'a' | 'b' | 'out') => (
    <div className={`np-grid tone-${tone}`} style={{ gridTemplateColumns: `repeat(${rows[0].length}, minmax(30px, 1fr))` }}>
      {rows.flat().map((val, idx) => (
        <span key={idx} className={`np-cell ${val === 'ERR' ? 'is-err' : ''}`}>
          {val}
        </span>
      ))}
    </div>
  );

  return (
    <div className="blog-widget" aria-label="Interactive NumPy broadcasting rules explorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · NumPy Broadcasting</span>
          <h3 className="blog-widget__title">
            <code>{c.aShape} + {c.bShape}</code> → <strong>{c.outShape}</strong>
          </h3>
        </div>
        <div className="blog-preset-row">
          {(Object.keys(CASES) as CaseId[]).map((k) => (
            <button key={k} type="button" className={`blog-preset-btn ${cid === k ? 'is-active' : ''}`} onClick={() => setCid(k)}>
              {CASES[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="np-board">
        <div>
          <span className="np-shape-lbl">A {c.aShape}</span>
          {renderGrid(c.a, 'a')}
        </div>
        <span className="np-op">+</span>
        <div>
          <span className="np-shape-lbl">B {c.bShape}</span>
          {renderGrid(c.b, 'b')}
        </div>
        <span className="np-op">=</span>
        <div>
          <span className="np-shape-lbl">Result {c.outShape}</span>
          {renderGrid(c.out, 'out')}
        </div>
      </div>

      <div className={`blog-widget__status ${c.ok ? 'is-ok' : 'is-neutral'}`}>
        <span>{c.desc}</span>
        <span>Rule: compare dims right → left (equal or 1)</span>
      </div>
    </div>
  );
}
