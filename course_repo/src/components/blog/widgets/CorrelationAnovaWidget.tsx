import { useMemo, useState } from 'react';

const BASE_Z: Array<[number, number]> = [
  [-1.6, 0.4], [-1.3, -0.8], [-1.0, 1.1], [-0.8, -0.3], [-0.6, 0.2],
  [-0.4, -1.2], [-0.2, 0.9], [0.0, -0.5], [0.1, 0.7], [0.3, -1.0],
  [0.5, 0.4], [0.7, -0.2], [0.9, 1.3], [1.1, -0.9], [1.3, 0.1],
  [1.5, -0.4], [-1.2, -0.1], [-0.3, 0.0], [0.6, 0.9], [1.0, 0.3],
];

export function CorrelationAnovaWidget() {
  const [targetR, setTargetR] = useState(0.8);

  const { pts, r, r2 } = useMemo(() => {
    const s = Math.sqrt(Math.max(0, 1 - targetR * targetR));
    const raw = BASE_Z.map(([z1, z2]) => ({ x: z1, y: targetR * z1 + s * z2 }));
    const n = raw.length;
    const mx = raw.reduce((a, p) => a + p.x, 0) / n;
    const my = raw.reduce((a, p) => a + p.y, 0) / n;
    let num = 0;
    let dx = 0;
    let dy = 0;
    for (const p of raw) {
      num += (p.x - mx) * (p.y - my);
      dx += (p.x - mx) ** 2;
      dy += (p.y - my) ** 2;
    }
    const corr = dx > 0 && dy > 0 ? num / Math.sqrt(dx * dy) : 0;
    return { pts: raw, r: corr, r2: corr * corr };
  }, [targetR]);

  const W = 400;
  const H = 185;
  const pad = 26;
  const sx = (x: number) => pad + ((x + 2.2) / 4.4) * (W - pad * 2);
  const sy = (y: number) => H - pad - ((y + 2.2) / 4.4) * (H - pad * 2);

  return (
    <div className="blog-widget" aria-label="Interactive correlation and ANOVA variance breakdown">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Correlation (r) & ANOVA (R²)</span>
          <h3 className="blog-widget__title">
            Pearson r = {r.toFixed(2)} · Explained variance R² = {(r2 * 100).toFixed(0)}%
          </h3>
        </div>
        <div className="blog-preset-row">
          {[-0.9, 0, 0.9].map((preset) => (
            <button key={preset} type="button" className={`blog-preset-btn ${Math.abs(targetR - preset) < 0.05 ? 'is-active' : ''}`} onClick={() => setTargetR(preset)}>
              r = {preset}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="math-plot-svg" role="img" aria-label="Scatter plot illustrating correlation strength">
        <line x1={pad} y1={sy(0)} x2={W - pad} y2={sy(0)} stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={sx(0)} y1={pad} x2={sx(0)} y2={H - pad} stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={sx(-1.9)} y1={sy(-1.9 * r)} x2={sx(1.9)} y2={sy(1.9 * r)} stroke="var(--role-b)" strokeWidth="2.2" />
        {pts.map((p, idx) => (
          <circle key={idx} cx={sx(p.x)} cy={sy(p.y)} r="4" fill="var(--ink)" opacity="0.85" />
        ))}
      </svg>

      <label className="blog-slider" style={{ marginTop: 10 }}>
        <span>Target correlation (ρ)</span>
        <strong>{targetR.toFixed(2)}</strong>
        <input type="range" min={-0.98} max={0.98} step={0.02} value={targetR} onChange={(e) => setTargetR(Number(e.target.value))} />
      </label>

      <div className="token-bar" style={{ marginTop: 12 }} role="img" aria-label="Variance decomposition SST = SSR + SSE">
        <div className="token-bar__seg seg-prompt" style={{ width: `${(r2 * 100).toFixed(1)}%` }} title="SSR: Explained by model" />
        <div className="token-bar__seg seg-evidence" style={{ width: `${((1 - r2) * 100).toFixed(1)}%` }} title="SSE: Residual error" />
      </div>

      <div className="token-legend">
        <span><i className="seg-prompt" />SSR (Explained): {(r2 * 100).toFixed(0)}%</span>
        <span><i className="seg-evidence" />SSE (Residual): {((1 - r2) * 100).toFixed(0)}%</span>
      </div>

      <div className="blog-widget__status is-neutral">
        <span><code>SST = SSR + SSE</code> · <code>R² = SSR / SST</code></span>
        <span>Remember: high |r| measures linear fit, not causation</span>
      </div>
    </div>
  );
}
