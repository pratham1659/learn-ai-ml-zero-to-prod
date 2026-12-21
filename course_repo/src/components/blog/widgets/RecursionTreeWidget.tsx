import { useState } from 'react';

type RecId = 'merge' | 'binary' | 'unbal-qs';

const REC_DATA: Record<
  RecId,
  {
    formula: string;
    result: string;
    levels: { lvl: string; calls: string; perCall: string; total: string }[];
    note: string;
  }
> = {
  merge: {
    formula: 'T(n) = 2T(n/2) + n',
    result: 'Θ(n log n)',
    levels: [
      { lvl: 'Level 0', calls: '1', perCall: 'n', total: 'n' },
      { lvl: 'Level 1', calls: '2', perCall: 'n/2', total: 'n' },
      { lvl: 'Level 2', calls: '4', perCall: 'n/4', total: 'n' },
      { lvl: 'Level 3', calls: '8', perCall: 'n/8', total: 'n' },
    ],
    note: 'log₂n levels × n work per level = Θ(n log n).',
  },
  binary: {
    formula: 'T(n) = T(n/2) + 1',
    result: 'Θ(log n)',
    levels: [
      { lvl: 'Level 0', calls: '1', perCall: '1', total: '1' },
      { lvl: 'Level 1', calls: '1', perCall: '1', total: '1' },
      { lvl: 'Level 2', calls: '1', perCall: '1', total: '1' },
      { lvl: 'Level 3', calls: '1', perCall: '1', total: '1' },
    ],
    note: 'Only 1 branch survives each halving → log₂n levels × 1 work = Θ(log n).',
  },
  'unbal-qs': {
    formula: 'T(n) = T(n − 1) + n',
    result: 'Θ(n²)',
    levels: [
      { lvl: 'Level 0', calls: '1', perCall: 'n', total: 'n' },
      { lvl: 'Level 1', calls: '1', perCall: 'n − 1', total: 'n − 1' },
      { lvl: 'Level 2', calls: '1', perCall: 'n − 2', total: 'n − 2' },
      { lvl: 'Level k', calls: '1', perCall: '1', total: '1' },
    ],
    note: 'Chain of n levels summing n + (n−1) + … + 1 = n(n+1)/2 = Θ(n²).',
  },
};

export function RecursionTreeWidget() {
  const [rec, setRec] = useState<RecId>('merge');
  const d = REC_DATA[rec];

  return (
    <div className="blog-widget" aria-label="Interactive recursion tree work breakdown">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Work Per Tree Level</span>
          <h3 className="blog-widget__title">{d.formula} → {d.result}</h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className={`blog-preset-btn ${rec === 'merge' ? 'is-active' : ''}`} onClick={() => setRec('merge')}>
            Merge Sort
          </button>
          <button type="button" className={`blog-preset-btn ${rec === 'binary' ? 'is-active' : ''}`} onClick={() => setRec('binary')}>
            Binary Search
          </button>
          <button type="button" className={`blog-preset-btn ${rec === 'unbal-qs' ? 'is-active' : ''}`} onClick={() => setRec('unbal-qs')}>
            Worst Quick Sort
          </button>
        </div>
      </div>

      <div className="rec-levels">
        {d.levels.map((row) => (
          <div key={row.lvl} className="rec-row">
            <span className="rec-lvl">{row.lvl}</span>
            <span className="rec-detail">{row.calls} call(s) × {row.perCall} work</span>
            <strong className="rec-total">{row.total}</strong>
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-ok">
        <span>Total: <strong>{d.result}</strong></span>
        <span>{d.note}</span>
      </div>
    </div>
  );
}
