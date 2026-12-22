import { useState } from 'react';

interface Point {
  x: number;
  y: number;
}

const DATASETS: Record<'linear' | 'outlier' | 'curved', { label: string; note: string; pts: Point[] }> = {
  linear: {
    label: 'Linear',
    note: 'Clean linear trend — OLS minimizes total squared error.',
    pts: [
      { x: 1, y: 2.1 }, { x: 2, y: 2.9 }, { x: 3, y: 3.8 }, { x: 4, y: 5.1 },
      { x: 5, y: 5.4 }, { x: 6, y: 6.7 }, { x: 7, y: 7.2 }, { x: 8, y: 8.1 },
    ],
  },
  outlier: {
    label: 'Outlier',
    note: 'Anscombe-style warning: one far point pulls the OLS slope hard.',
    pts: [
      { x: 1, y: 2.4 }, { x: 2, y: 3.0 }, { x: 3, y: 3.6 }, { x: 4, y: 4.1 },
      { x: 5, y: 4.7 }, { x: 6, y: 5.3 }, { x: 7, y: 5.8 }, { x: 8, y: 9.2 },
    ],
  },
  curved: {
    label: 'Curved',
    note: 'Anscombe-style warning: high linear R² can still hide a curve.',
    pts: [
      { x: 1, y: 2.0 }, { x: 2, y: 4.2 }, { x: 3, y: 5.9 }, { x: 4, y: 7.0 },
      { x: 5, y: 7.4 }, { x: 6, y: 7.1 }, { x: 7, y: 6.1 }, { x: 8, y: 4.4 },
    ],
  },
};

function fitOls(pts: Point[]) {
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p.x, 0) / n;
  const my = pts.reduce((a, p) => a + p.y, 0) / n;
  let num = 0;
  let den = 0;
  for (const p of pts) {
    num += (p.x - mx) * (p.y - my);
    den += (p.x - mx) * (p.x - mx);
  }
  const slope = den > 0 ? num / den : 0;
  const intercept = my - slope * mx;
  return { slope, intercept, my };
}

export function OlsRegressionWidget() {
  const [kind, setKind] = useState<'linear' | 'outlier' | 'curved'>('linear');
  const ds = DATASETS[kind];
  const ols = fitOls(ds.pts);

  const [slope, setSlope] = useState<number>(Number(ols.slope.toFixed(2)));
  const [intercept, setIntercept] = useState<number>(Number(ols.intercept.toFixed(2)));
  const [showSquares, setShowSquares] = useState(true);

  const selectDataset = (next: 'linear' | 'outlier' | 'curved') => {
    setKind(next);
    const fit = fitOls(DATASETS[next].pts);
    setSlope(Number(fit.slope.toFixed(2)));
    setIntercept(Number(fit.intercept.toFixed(2)));
  };

  const snapOls = () => {
    setSlope(Number(ols.slope.toFixed(2)));
    setIntercept(Number(ols.intercept.toFixed(2)));
  };

  const sse = ds.pts.reduce((sum, p) => sum + Math.pow(p.y - (slope * p.x + intercept), 2), 0);
  const sst = ds.pts.reduce((sum, p) => sum + Math.pow(p.y - ols.my, 2), 0);
  const r2 = sst > 0 ? 1 - sse / sst : 0;
  const minSse = ds.pts.reduce((sum, p) => sum + Math.pow(p.y - (ols.slope * p.x + ols.intercept), 2), 0);

  const W = 400;
  const H = 220;
  const pad = 28;
  const xMin = 0;
  const xMax = 9;
  const yMin = 0;
  const yMax = 10;
  const sx = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (W - pad * 2);
  const sy = (y: number) => H - pad - ((y - yMin) / (yMax - yMin)) * (H - pad * 2);
  const unitX = (W - pad * 2) / (xMax - xMin);
  const unitY = (H - pad * 2) / (yMax - yMin);

  return (
    <div className="blog-widget" aria-label="Interactive Ordinary Least Squares regression explorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Ordinary Least Squares (OLS)</span>
          <h3 className="blog-widget__title">
            ŷ = {slope.toFixed(2)}x {intercept >= 0 ? '+' : '−'} {Math.abs(intercept).toFixed(2)}
          </h3>
        </div>
        <div className="blog-preset-row">
          {(['linear', 'outlier', 'curved'] as const).map((k) => (
            <button key={k} type="button" className={`blog-preset-btn ${kind === k ? 'is-active' : ''}`} onClick={() => selectDataset(k)}>
              {DATASETS[k].label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="math-plot-svg" role="img" aria-label="Scatter plot with regression line and residual squares">
        <line x1={pad} y1={sy(0)} x2={W - pad} y2={sy(0)} stroke="var(--line)" strokeWidth="1.5" />
        <line x1={sx(0)} y1={pad} x2={sx(0)} y2={H - pad} stroke="var(--line)" strokeWidth="1.5" />

        {showSquares &&
          ds.pts.map((p, idx) => {
            const yhat = slope * p.x + intercept;
            const px = sx(p.x);
            const py = sy(p.y);
            const pyh = sy(yhat);
            const hPx = Math.abs(py - pyh);
            const wPx = hPx * (unitX / unitY);
            const topY = Math.min(py, pyh);
            return (
              <rect
                key={idx}
                x={px}
                y={topY}
                width={Math.min(wPx, 52)}
                height={hPx}
                fill="var(--accent)"
                opacity="0.2"
                stroke="var(--accent)"
                strokeWidth="0.9"
              />
            );
          })}

        <line x1={sx(0)} y1={sy(intercept)} x2={sx(9)} y2={sy(slope * 9 + intercept)} stroke="var(--role-b)" strokeWidth="2.4" />

        {ds.pts.map((p, idx) => (
          <circle key={idx} cx={sx(p.x)} cy={sy(p.y)} r="4.5" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.5" />
        ))}
      </svg>

      <div className="blog-sliders-grid" style={{ marginTop: 10 }}>
        <label className="blog-slider">
          <span>Slope β₁</span>
          <strong>{slope.toFixed(2)}</strong>
          <input type="range" min={-0.6} max={1.6} step={0.02} value={slope} onChange={(e) => setSlope(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Intercept β₀</span>
          <strong>{intercept.toFixed(2)}</strong>
          <input type="range" min={-1} max={7} step={0.05} value={intercept} onChange={(e) => setIntercept(Number(e.target.value))} />
        </label>
      </div>

      <div className="blog-btn-row" style={{ marginTop: 8 }}>
        <button type="button" className="btn-primary blog-compact-btn" onClick={snapOls}>
          Snap to OLS Best Fit
        </button>
        <button type="button" className={`blog-preset-btn ${showSquares ? 'is-active' : ''}`} onClick={() => setShowSquares((v) => !v)}>
          {showSquares ? 'Hide Residual Squares' : 'Show Residual Squares'}
        </button>
      </div>

      <div className={`blog-widget__status ${Math.abs(sse - minSse) < 0.25 ? 'is-ok' : 'is-neutral'}`}>
        <span>
          SSE = <strong>{sse.toFixed(2)}</strong> (min {minSse.toFixed(2)}) · R² = <strong>{r2.toFixed(2)}</strong>
        </span>
        <span>{ds.note}</span>
      </div>
    </div>
  );
}
