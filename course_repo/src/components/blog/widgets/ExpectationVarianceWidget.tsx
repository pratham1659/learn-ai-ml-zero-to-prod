import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

const PRESETS = {
  fair: [1, 1, 1, 1, 1, 1],
  spread: [4, 0.5, 0.5, 0.5, 0.5, 4],
  skewed: [0.5, 0.5, 1, 1.5, 2.5, 5],
};

export function ExpectationVarianceWidget() {
  const [weights, setWeights] = useState<number[]>(PRESETS.fair);
  const [rolls, setRolls] = useState<number[]>([]);

  const totalW = weights.reduce((a, b) => a + b, 0);
  const probs = weights.map((w) => w / totalW);
  const mean = probs.reduce((acc, p, i) => acc + (i + 1) * p, 0);
  const variance = probs.reduce((acc, p, i) => acc + p * (i + 1 - mean) ** 2, 0);
  const stdDev = Math.sqrt(variance);
  const maxP = Math.max(...probs, 0.01);

  const sampleBatch = (n: number) => {
    const out: number[] = [];
    for (let k = 0; k < n; k += 1) {
      let r = Math.random();
      let picked = 6;
      for (let i = 0; i < 6; i += 1) {
        r -= probs[i];
        if (r <= 0) {
          picked = i + 1;
          break;
        }
      }
      out.push(picked);
    }
    setRolls((prev) => [...prev, ...out]);
  };

  const sampleMean = rolls.length > 0 ? rolls.reduce((a, b) => a + b, 0) / rolls.length : null;

  return (
    <div className="blog-widget" aria-label="Interactive expectation and variance distribution">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Weighted Outcomes (1–6)</span>
          <h3 className="blog-widget__title">Adjust outcome weights to see E[X], Var(X) & σ shift</h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className="blog-preset-btn" onClick={() => { setWeights(PRESETS.fair); setRolls([]); }}>Fair</button>
          <button type="button" className="blog-preset-btn" onClick={() => { setWeights(PRESETS.spread); setRolls([]); }}>High Spread</button>
          <button type="button" className="blog-preset-btn" onClick={() => { setWeights(PRESETS.skewed); setRolls([]); }}>Skewed</button>
        </div>
      </div>

      <div className="ev-bars">
        {probs.map((p, idx) => (
          <div key={idx} className="ev-col">
            <span className="ev-pct">{(p * 100).toFixed(0)}%</span>
            <div className="ev-track">
              <div className="ev-fill" style={{ height: `${(p / maxP) * 100}%` }} />
            </div>
            <input
              type="range"
              min={0.5}
              max={6}
              step={0.5}
              value={weights[idx]}
              aria-label={`Weight for outcome ${idx + 1}`}
              onChange={(e) => {
                const v = Number(e.target.value);
                setWeights((prev) => prev.map((x, i) => (i === idx ? v : x)));
                setRolls([]);
              }}
            />
            <strong className="ev-lbl">{idx + 1}</strong>
          </div>
        ))}
      </div>

      <div className="blog-btn-row" style={{ marginTop: 10 }}>
        <button type="button" className="btn-primary blog-compact-btn" onClick={() => sampleBatch(10)}>Sample +10</button>
        <button type="button" className="btn-secondary blog-compact-btn" onClick={() => sampleBatch(100)}>Sample +100</button>
        <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setRolls([])} title="Reset samples">
          <RotateCcw size={12} /> Clear
        </button>
      </div>

      <div className="metrics-cards" style={{ marginTop: 12 }}>
        <div className="metric-tile">
          <span>E[X] (mean)</span>
          <strong>{mean.toFixed(2)}</strong>
          <small>theoretical center</small>
        </div>
        <div className="metric-tile">
          <span>Var(X)</span>
          <strong>{variance.toFixed(2)}</strong>
          <small>avg squared spread</small>
        </div>
        <div className="metric-tile">
          <span>Std Dev (σ)</span>
          <strong>{stdDev.toFixed(2)}</strong>
          <small>√Var(X)</small>
        </div>
        <div className="metric-tile">
          <span>Sample Mean</span>
          <strong>{sampleMean !== null ? sampleMean.toFixed(2) : '—'}</strong>
          <small>{rolls.length} draw(s)</small>
        </div>
      </div>
    </div>
  );
}
