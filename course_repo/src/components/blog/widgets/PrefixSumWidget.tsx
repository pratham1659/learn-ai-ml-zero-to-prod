import { useState } from 'react';

const NUMS = [3, 1, 4, 2, 5];
const PREFIX = [0, 3, 4, 8, 10, 15];

export function PrefixSumWidget() {
  const [i, setI] = useState(1);
  const [j, setJ] = useState(3);
  const low = Math.min(i, j);
  const high = Math.max(i, j);
  const rangeSum = PREFIX[high + 1] - PREFIX[low];

  return (
    <div className="blog-widget" aria-label="Interactive prefix sum range query calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · O(1) Range Sum Query</span>
          <h3 className="blog-widget__title">Pick start i and end j — subtract two prefix totals</h3>
        </div>
      </div>

      <div className="dsa-cells">
        {NUMS.map((val, idx) => (
          <div key={idx} className={`dsa-cell ${idx >= low && idx <= high ? 'is-win' : ''}`}>
            <span className="dsa-cell__idx">idx {idx}</span>
            <strong className="dsa-cell__val">{val}</strong>
            <span className="dsa-prefix-tag">P[{idx + 1}]={PREFIX[idx + 1]}</span>
          </div>
        ))}
      </div>

      <div className="blog-sliders-grid" style={{ marginTop: 14 }}>
        <label className="blog-slider">
          <span>Start index (i)</span>
          <strong>{low}</strong>
          <input type="range" min={0} max={4} step={1} value={i} onChange={(e) => setI(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>End index (j)</span>
          <strong>{high}</strong>
          <input type="range" min={0} max={4} step={1} value={j} onChange={(e) => setJ(Number(e.target.value))} />
        </label>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <code>P[{high + 1}] - P[{low}]</code> = <code>{PREFIX[high + 1]} - {PREFIX[low]}</code> = <strong>{rangeSum}</strong>
        </span>
        <span>Answered in O(1) after one O(n) prefix pass</span>
      </div>
    </div>
  );
}
