import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const TEMPS = [73, 74, 75, 71, 69, 72, 76, 73];
const STEPS = [
  { idx: 0, stack: [0], note: 'Push day 0 (73°). Stack waits for a warmer day.' },
  { idx: 1, stack: [1], note: '74° > 73° → pop day 0 (wait 1d), push day 1.' },
  { idx: 2, stack: [2], note: '75° > 74° → pop day 1 (wait 1d), push day 2.' },
  { idx: 3, stack: [2, 3], note: '71° ≤ 75° → push day 3 (decreasing stack).' },
  { idx: 4, stack: [2, 3, 4], note: '69° ≤ 71° → push day 4.' },
  { idx: 5, stack: [2, 3, 5], note: '72° > 69° → pop day 4 (wait 1d); push day 5.' },
  { idx: 6, stack: [6], note: '76° pops 72°, 71°, and 75° in one sweep! Push day 6.' },
  { idx: 7, stack: [6, 7], note: '73° ≤ 76° → push day 7. Done in O(n) total ops.' },
];

export function MonotonicStackWidget() {
  const [step, setStep] = useState(0);
  const s = STEPS[step];

  return (
    <div className="blog-widget" aria-label="Interactive monotonic stack visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Decreasing Stack (Daily Temperatures)</span>
          <h3 className="blog-widget__title">Pop waiting indices as soon as a warmer value arrives</h3>
        </div>
        <div className="blog-btn-row">
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={step >= STEPS.length - 1}
            onClick={() => setStep((x) => Math.min(STEPS.length - 1, x + 1))}
          >
            Next day <ArrowRight size={12} />
          </button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setStep(0)}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <div className="dsa-cells">
        {TEMPS.map((t, i) => {
          const isCur = i === s.idx;
          const inStack = s.stack.includes(i);
          return (
            <div key={i} className={`dsa-cell ${isCur ? 'is-mid' : inStack ? 'is-win' : 'is-dim'}`}>
              <span className="dsa-cell__idx">d{i}</span>
              <strong className="dsa-cell__val">{t}°</strong>
              {inStack && <span className="dsa-prefix-tag">stack</span>}
            </div>
          );
        })}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>Stack indices: <code>[{s.stack.join(', ')}]</code></span>
        <span>{s.note}</span>
      </div>
    </div>
  );
}
