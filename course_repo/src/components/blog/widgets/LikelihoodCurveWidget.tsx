import { useState } from 'react';

function binomialLikelihood(k: number, n: number, theta: number): number {
  // Normalized shape (drops C(n,k) constant since we rescale peak to 1 for visual clarity)
  if (theta <= 0) return k === 0 ? 1 : 0;
  if (theta >= 1) return k === n ? 1 : 0;
  return Math.pow(theta, k) * Math.pow(1 - theta, n - k);
}

export function LikelihoodCurveWidget() {
  const [n, setN] = useState(12);
  const [k, setK] = useState(8);
  const [theta, setTheta] = useState(0.5);

  const safeK = Math.min(k, n);
  const mle = safeK / n;
  const maxL = Math.max(binomialLikelihood(safeK, n, mle), 1e-12);
  const currentL = binomialLikelihood(safeK, n, theta);
  const relL = currentL / maxL;
  const logL = currentL > 0 ? Math.log(currentL) : -Infinity;

  const W = 420;
  const H = 160;
  const padX = 28;
  const padY = 18;
  const innerW = W - padX * 2;
  const innerH = H - padY * 2;

  const toX = (t: number) => padX + t * innerW;
  const toY = (val: number) => H - padY - val * innerH;

  const pts = Array.from({ length: 101 }, (_, i) => {
    const t = i / 100;
    const y = binomialLikelihood(safeK, n, t) / maxL;
    return `${toX(t).toFixed(1)},${toY(y).toFixed(1)}`;
  });

  const areaPath = `M ${toX(0)},${toY(0)} L ${pts.join(' L ')} L ${toX(1)},${toY(0)} Z`;
  const linePath = `M ${pts.join(' L ')}`;

  const atMle = Math.abs(theta - mle) < 0.03;

  return (
    <div className="blog-widget" aria-label="Interactive likelihood function explorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Likelihood L(θ | data)</span>
          <h3 className="blog-widget__title">
            Slide candidate success rate θ after seeing {safeK} / {n} successes
          </h3>
        </div>
        <button type="button" className="btn-primary blog-compact-btn" onClick={() => setTheta(Number(mle.toFixed(2)))}>
          Snap to MLE ({mle.toFixed(2)})
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="math-plot-svg" role="img" aria-label="Likelihood curve across theta from 0 to 1">
        <line x1={padX} y1={toY(0)} x2={W - padX} y2={toY(0)} stroke="var(--line)" strokeWidth="1.5" />
        <path d={areaPath} fill="var(--role-b)" opacity="0.16" />
        <path d={linePath} fill="none" stroke="var(--role-b)" strokeWidth="2.5" strokeLinejoin="round" />

        {/* MLE dashed marker */}
        <line x1={toX(mle)} y1={toY(1)} x2={toX(mle)} y2={toY(0)} stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.55" />
        <text x={toX(mle)} y={padY - 4} textAnchor="middle" fontSize="10" fill="var(--muted)" fontFamily="var(--font-mono)">
          MLE {mle.toFixed(2)}
        </text>

        {/* Active theta marker */}
        <line x1={toX(theta)} y1={toY(relL)} x2={toX(theta)} y2={toY(0)} stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
        <circle cx={toX(theta)} cy={toY(relL)} r="5.5" fill="var(--accent)" stroke="var(--paper)" strokeWidth="2" />

        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <text key={t} x={toX(t)} y={H - 3} textAnchor="middle" fontSize="10" fill="var(--muted)" fontFamily="var(--font-mono)">
            {t.toFixed(2)}
          </text>
        ))}
      </svg>

      <div className="blog-sliders-grid" style={{ marginTop: 10 }}>
        <label className="blog-slider">
          <span>Candidate parameter θ</span>
          <strong>{theta.toFixed(2)}</strong>
          <input type="range" min={0.01} max={0.99} step={0.01} value={theta} onChange={(e) => setTheta(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Observed successes (k)</span>
          <strong>{safeK}</strong>
          <input type="range" min={0} max={n} step={1} value={safeK} onChange={(e) => setK(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Total trials (n)</span>
          <strong>{n}</strong>
          <input
            type="range"
            min={4}
            max={30}
            step={1}
            value={n}
            onChange={(e) => {
              const nextN = Number(e.target.value);
              setN(nextN);
              if (k > nextN) setK(nextN);
            }}
          />
        </label>
      </div>

      <div className={`blog-widget__status ${atMle ? 'is-ok' : 'is-neutral'}`}>
        <span>
          Relative likelihood: <strong>{(relL * 100).toFixed(1)}%</strong> of peak
        </span>
        <span>
          <code>log L(θ)</code> ∝ <strong>{Number.isFinite(logL) ? logL.toFixed(2) : '−∞'}</strong>
        </span>
      </div>
    </div>
  );
}
