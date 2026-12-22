import { useState } from 'react';

function betaShape(x: number, a: number, b: number): number {
  if (x <= 0) return a === 1 ? 1 : 0;
  if (x >= 1) return b === 1 ? 1 : 0;
  // Unnormalized Beta kernel; we normalize numerically by max/area so we never overflow Gamma
  return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x));
}

function buildNormalizedCurve(a: number, b: number, steps = 100): number[] {
  const raw = Array.from({ length: steps + 1 }, (_, i) => {
    const x = Math.min(0.995, Math.max(0.005, i / steps));
    return betaShape(x, a, b);
  });
  // Trapezoidal area ≈ integral so Prior & Posterior share true density scale
  let area = 0;
  const dx = 1 / steps;
  for (let i = 0; i < steps; i += 1) {
    area += ((raw[i] + raw[i + 1]) / 2) * dx;
  }
  return raw.map((v) => v / Math.max(area, 1e-12));
}

const PRESETS = [
  { id: 'flat', label: 'Flat (1, 1)', a: 1, b: 1 },
  { id: 'high', label: 'Optimistic (8, 2)', a: 8, b: 2 },
  { id: 'low', label: 'Skeptical (2, 8)', a: 2, b: 8 },
] as const;

export function BayesUpdaterWidget() {
  const [prior, setPrior] = useState<{ a: number; b: number }>({ a: 2, b: 2 });
  const [successes, setSuccesses] = useState(0);
  const [failures, setFailures] = useState(0);

  const postA = prior.a + successes;
  const postB = prior.b + failures;

  const priorCurve = buildNormalizedCurve(prior.a, prior.b);
  const postCurve = buildNormalizedCurve(postA, postB);
  const maxY = Math.max(...priorCurve, ...postCurve, 1.5);

  const W = 420;
  const H = 165;
  const padX = 28;
  const padY = 18;
  const innerW = W - padX * 2;
  const innerH = H - padY * 2;
  const toX = (t: number) => padX + t * innerW;
  const toY = (v: number) => H - padY - (v / maxY) * innerH;

  const pathFor = (vals: number[]) =>
    `M ${vals.map((v, i) => `${toX(i / (vals.length - 1)).toFixed(1)},${toY(v).toFixed(1)}`).join(' L ')}`;

  const postArea = `${pathFor(postCurve)} L ${toX(1)},${toY(0)} L ${toX(0)},${toY(0)} Z`;

  const priorMean = prior.a / (prior.a + prior.b);
  const postMean = postA / (postA + postB);

  const applyPreset = (a: number, b: number) => {
    setPrior({ a, b });
    setSuccesses(0);
    setFailures(0);
  };

  return (
    <div className="blog-widget" aria-label="Interactive Bayesian Beta-Binomial updater">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Prior → Posterior (Beta-Binomial)</span>
          <h3 className="blog-widget__title">
            Posterior Beta({postA}, {postB}) after {successes} pass / {failures} fail
          </h3>
        </div>
        <div className="blog-preset-row">
          {PRESETS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              className={`blog-preset-btn ${prior.a === pr.a && prior.b === pr.b ? 'is-active' : ''}`}
              onClick={() => applyPreset(pr.a, pr.b)}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="math-plot-svg" role="img" aria-label="Prior and Posterior Beta density curves">
        <line x1={padX} y1={toY(0)} x2={W - padX} y2={toY(0)} stroke="var(--line)" strokeWidth="1.5" />
        <path d={postArea} fill="var(--role-b)" opacity="0.2" />
        <path d={pathFor(priorCurve)} fill="none" stroke="var(--muted)" strokeWidth="2" strokeDasharray="5 4" />
        <path d={pathFor(postCurve)} fill="none" stroke="var(--role-b)" strokeWidth="2.5" strokeLinejoin="round" />

        <line x1={toX(postMean)} y1={padY} x2={toX(postMean)} y2={toY(0)} stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x={toX(postMean)} y={padY - 4} textAnchor="middle" fontSize="10" fill="var(--accent)" fontFamily="var(--font-mono)">
          μ={postMean.toFixed(2)}
        </text>

        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <text key={t} x={toX(t)} y={H - 3} textAnchor="middle" fontSize="10" fill="var(--muted)" fontFamily="var(--font-mono)">
            {t.toFixed(2)}
          </text>
        ))}
      </svg>

      <div className="token-legend" style={{ marginTop: 6 }}>
        <span><i style={{ background: 'var(--muted)' }} />Prior Beta({prior.a}, {prior.b}) · mean {priorMean.toFixed(2)}</span>
        <span><i style={{ background: 'var(--role-b)' }} />Posterior Beta({postA}, {postB}) · mean {postMean.toFixed(2)}</span>
      </div>

      <div className="blog-btn-row" style={{ marginTop: 10 }}>
        <button type="button" className="btn-primary blog-compact-btn" onClick={() => setSuccesses((s) => s + 1)}>
          +1 Pass
        </button>
        <button type="button" className="blog-preset-btn" onClick={() => setFailures((f) => f + 1)}>
          +1 Fail
        </button>
        <button type="button" className="blog-preset-btn" onClick={() => { setSuccesses((s) => s + 8); setFailures((f) => f + 2); }}>
          +10 (8 pass / 2 fail)
        </button>
        <button type="button" className="blog-preset-btn" onClick={() => { setSuccesses(0); setFailures(0); }}>
          Reset data
        </button>
      </div>

      <div className="blog-widget__status is-ok">
        <span>Posterior mean: <strong>{(postMean * 100).toFixed(1)}%</strong></span>
        <span>As observations grow, the posterior sharpens and outweighs the prior</span>
      </div>
    </div>
  );
}
