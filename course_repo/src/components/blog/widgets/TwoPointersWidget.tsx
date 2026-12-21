import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const SORTED = [1, 2, 4, 6, 8, 9];
const TARGET = 10;

const STEPS = [
  { l: 0, r: 5, note: '1 + 9 = 10 — match found on the first step!' },
  { l: 1, r: 4, note: '2 + 8 = 10 — another valid pair inside the array.' },
  { l: 2, r: 3, note: '4 + 6 = 10 — pointers meet in the middle (all pairs checked in O(n)).' },
];

export function TwoPointersWidget() {
  const [step, setStep] = useState(0);
  const { l, r, note } = STEPS[step];
  const sum = SORTED[l] + SORTED[r];

  return (
    <div className="blog-widget" aria-label="Interactive two pointers visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Sorted Pair Sum (target = {TARGET})</span>
          <h3 className="blog-widget__title">Move L and R inward instead of nested O(n²) loops</h3>
        </div>
        <div className="blog-btn-row">
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={step >= STEPS.length - 1}
            onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          >
            Next pair <ArrowRight size={12} />
          </button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setStep(0)}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <div className="dsa-cells">
        {SORTED.map((val, idx) => {
          const isL = idx === l;
          const isR = idx === r;
          return (
            <div key={idx} className={`dsa-cell ${isL || isR ? 'is-win' : ''}`}>
              <span className="dsa-cell__idx">{idx}</span>
              <strong className="dsa-cell__val">{val}</strong>
              {isL && <span className="dsa-ptr is-l">L</span>}
              {isR && <span className="dsa-ptr is-r">R</span>}
            </div>
          );
        })}
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <code>{SORTED[l]} + {SORTED[r]} = {sum}</code>
        </span>
        <span>{note}</span>
      </div>
    </div>
  );
}
