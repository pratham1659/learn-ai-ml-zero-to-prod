import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

const BINS = 12;

function drawSkewed(): number {
  // Exponential-like skewed value clipped to [0, 1]
  return Math.pow(Math.random(), 2.2);
}

export function CltSimulatorWidget() {
  const [sampleSize, setSampleSize] = useState(15);
  const [counts, setCounts] = useState<number[]>(() => Array(BINS).fill(0));
  const [totalMeans, setTotalMeans] = useState(0);

  const runBatches = (batches: number) => {
    const next = [...counts];
    for (let b = 0; b < batches; b += 1) {
      let sum = 0;
      for (let i = 0; i < sampleSize; i += 1) sum += drawSkewed();
      const mean = sum / sampleSize;
      const idx = Math.min(BINS - 1, Math.floor(mean * BINS));
      next[idx] += 1;
    }
    setCounts(next);
    setTotalMeans((t) => t + batches);
  };

  const reset = (nextN = sampleSize) => {
    setSampleSize(nextN);
    setCounts(Array(BINS).fill(0));
    setTotalMeans(0);
  };

  const maxC = Math.max(...counts, 1);

  return (
    <div className="blog-widget" aria-label="Interactive Central Limit Theorem simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Central Limit Theorem</span>
          <h3 className="blog-widget__title">Average skewed draws — watch a bell curve emerge as n grows</h3>
        </div>
        <div className="blog-btn-row">
          <button type="button" className="btn-primary blog-compact-btn" onClick={() => runBatches(100)}>+100 means</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => runBatches(500)}>+500</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => reset()} title="Reset">
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div className="blog-preset-row" style={{ marginBottom: 10 }}>
        {[1, 5, 15, 30].map((val) => (
          <button key={val} type="button" className={`blog-preset-btn ${sampleSize === val ? 'is-active' : ''}`} onClick={() => reset(val)}>
            n = {val} {val === 1 ? '(skewed source)' : ''}
          </button>
        ))}
      </div>

      <div className="dist-bars">
        {counts.map((c, idx) => (
          <div key={idx} className="dist-col">
            <div className="dist-track">
              <div className="dist-fill is-accent" style={{ height: `${totalMeans > 0 ? (c / maxC) * 100 : 0}%` }} />
            </div>
            <span className="dist-k">{((idx + 0.5) / BINS).toFixed(1)}</span>
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>Sample means plotted: <strong>{totalMeans.toLocaleString()}</strong></span>
        <span>{sampleSize === 1 ? 'Raw source is heavily skewed right' : 'Try n = 1 vs n = 30 — shape tightens & becomes Gaussian!'}</span>
      </div>
    </div>
  );
}
