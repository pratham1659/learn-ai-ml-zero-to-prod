import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface Dot {
  x: number;
  y: number;
  inside: boolean;
}

export function MonteCarloPiWidget() {
  const [dots, setDots] = useState<Dot[]>([]);
  const [insideCount, setInsideCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const drop = (count: number) => {
    const batch: Dot[] = [];
    let ins = 0;
    for (let i = 0; i < count; i += 1) {
      const x = Math.random();
      const y = Math.random();
      const inside = x * x + y * y <= 1;
      if (inside) ins += 1;
      if (dots.length + batch.length < 320) batch.push({ x, y, inside });
    }
    setDots((prev) => [...prev, ...batch].slice(-320));
    setInsideCount((c) => c + ins);
    setTotalCount((c) => c + count);
  };

  const reset = () => {
    setDots([]);
    setInsideCount(0);
    setTotalCount(0);
  };

  const piEst = totalCount > 0 ? (4 * insideCount) / totalCount : 0;

  return (
    <div className="blog-widget" aria-label="Interactive Monte Carlo pi estimator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Point Estimation (π̂ = 4m / n)</span>
          <h3 className="blog-widget__title">Drop random points onto a square + inscribed quarter-circle</h3>
        </div>
        <div className="blog-btn-row">
          <button type="button" className="btn-primary blog-compact-btn" onClick={() => drop(25)}>+25 pts</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => drop(250)}>+250 pts</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={reset} title="Reset">
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div className="mc-wrap">
        <svg viewBox="0 0 180 180" className="mc-svg" role="img" aria-label="Monte Carlo quarter circle">
          <rect x="0" y="0" width="180" height="180" fill="var(--paper-2)" stroke="var(--ink)" strokeWidth="2" />
          <path d="M 0 180 L 0 0 A 180 180 0 0 1 180 180 Z" fill="rgba(46, 147, 135, 0.16)" stroke="var(--role-b)" strokeWidth="2" />
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={d.x * 180}
              cy={180 - d.y * 180}
              r="2.4"
              fill={d.inside ? 'var(--role-b)' : 'var(--accent)'}
              opacity="0.85"
            />
          ))}
        </svg>

        <div className="mc-stats">
          <div className="metric-tile">
            <span>Estimate π̂</span>
            <strong>{totalCount > 0 ? piEst.toFixed(4) : '—'}</strong>
            <small>true π ≈ 3.1416</small>
          </div>
          <div className="metric-tile">
            <span>Inside / Total</span>
            <strong>{insideCount} / {totalCount}</strong>
            <small>4 × (m / n)</small>
          </div>
          <div className="metric-tile">
            <span>Error |π̂ − π|</span>
            <strong>{totalCount > 0 ? Math.abs(piEst - Math.PI).toFixed(4) : '—'}</strong>
            <small>shrinks as n grows</small>
          </div>
        </div>
      </div>
    </div>
  );
}
