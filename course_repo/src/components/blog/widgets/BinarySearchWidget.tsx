import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const SORTED = [2, 5, 8, 12, 16, 23, 38, 56, 72];
const TARGET = 23;

const BS_STEPS = [
  { lo: 0, hi: 8, mid: 4, msg: 'arr[4] = 16 < 23 → discard left half [0..4]' },
  { lo: 5, hi: 8, mid: 6, msg: 'arr[6] = 38 > 23 → discard right half [6..8]' },
  { lo: 5, hi: 5, mid: 5, msg: 'arr[5] = 23 == target → FOUND in 3 checks!' },
];

export function BinarySearchWidget() {
  const [step, setStep] = useState(0);
  const { lo, hi, mid, msg } = BS_STEPS[step];
  const found = SORTED[mid] === TARGET;

  return (
    <div className="blog-widget" aria-label="Interactive binary search visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Binary Search (target = {TARGET})</span>
          <h3 className="blog-widget__title">Cut the sorted search space in half every step</h3>
        </div>
        <div className="blog-btn-row">
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={found}
            onClick={() => setStep((s) => Math.min(BS_STEPS.length - 1, s + 1))}
          >
            Next split <ArrowRight size={12} />
          </button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setStep(0)}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <div className="dsa-cells">
        {SORTED.map((val, idx) => {
          const active = idx >= lo && idx <= hi;
          const isMid = idx === mid;
          return (
            <div key={idx} className={`dsa-cell ${isMid ? 'is-mid' : active ? 'is-win' : 'is-dim'}`}>
              <span className="dsa-cell__idx">{idx}</span>
              <strong className="dsa-cell__val">{val}</strong>
              {isMid && <span className="dsa-ptr is-m">M</span>}
            </div>
          );
        })}
      </div>

      <div className={`blog-widget__status ${found ? 'is-ok' : 'is-neutral'}`}>
        <span>
          Range <code>[{lo}..{hi}]</code> · mid = <code>{mid}</code>
        </span>
        <span>{msg}</span>
      </div>
    </div>
  );
}
