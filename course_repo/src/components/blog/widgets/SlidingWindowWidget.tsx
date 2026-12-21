import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const ARR = [2, 1, 5, 1, 3, 2];
const K = 3;

export function SlidingWindowWidget() {
  const [left, setLeft] = useState(0);
  const maxLeft = ARR.length - K;
  const right = left + K - 1;
  const windowSum = ARR.slice(left, right + 1).reduce((a, b) => a + b, 0);

  return (
    <div className="blog-widget" aria-label="Interactive sliding window visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Fixed Window (k = {K})</span>
          <h3 className="blog-widget__title">Slide the window right — subtract outgoing, add incoming</h3>
        </div>
        <div className="blog-btn-row">
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={left >= maxLeft}
            onClick={() => setLeft((l) => Math.min(maxLeft, l + 1))}
          >
            Slide right <ArrowRight size={12} />
          </button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setLeft(0)}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <div className="dsa-cells">
        {ARR.map((val, idx) => {
          const inWin = idx >= left && idx <= right;
          return (
            <div key={idx} className={`dsa-cell ${inWin ? 'is-win' : ''}`}>
              <span className="dsa-cell__idx">{idx}</span>
              <strong className="dsa-cell__val">{val}</strong>
              {idx === left && <span className="dsa-ptr is-l">L</span>}
              {idx === right && <span className="dsa-ptr is-r">R</span>}
            </div>
          );
        })}
      </div>

      <div className={`blog-widget__status ${windowSum === 9 ? 'is-ok' : 'is-neutral'}`}>
        <span>
          Window <code>[{left}..{right}]</code> sum = <strong>{windowSum}</strong>
        </span>
        <span>{windowSum === 9 ? 'Maximum subarray sum found (9)!' : 'Reuses overlap instead of recounting'}</span>
      </div>
    </div>
  );
}
