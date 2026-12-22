import { useState } from 'react';

function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i += 1) r *= i;
  return r;
}

function nCr(n: number, k: number): number {
  return factorial(n) / (factorial(k) * factorial(n - k));
}

export function DiscreteDistWidget() {
  const [dist, setDist] = useState<'binomial' | 'poisson'>('binomial');
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const [lam, setLam] = useState(3.5);

  const items: { k: number; prob: number }[] =
    dist === 'binomial'
      ? Array.from({ length: n + 1 }, (_, k) => ({
          k,
          prob: nCr(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k),
        }))
      : Array.from({ length: 13 }, (_, k) => ({
          k,
          prob: (Math.pow(lam, k) * Math.exp(-lam)) / factorial(k),
        }));

  const maxP = Math.max(...items.map((x) => x.prob), 0.01);
  const mean = dist === 'binomial' ? n * p : lam;
  const variance = dist === 'binomial' ? n * p * (1 - p) : lam;

  return (
    <div className="blog-widget" aria-label="Interactive discrete probability distributions">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Discrete PMF</span>
          <h3 className="blog-widget__title">
            {dist === 'binomial' ? `Binomial(n=${n}, p=${p.toFixed(2)})` : `Poisson(λ=${lam.toFixed(1)})`}
          </h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className={`blog-preset-btn ${dist === 'binomial' ? 'is-active' : ''}`} onClick={() => setDist('binomial')}>Binomial</button>
          <button type="button" className={`blog-preset-btn ${dist === 'poisson' ? 'is-active' : ''}`} onClick={() => setDist('poisson')}>Poisson</button>
        </div>
      </div>

      <div className="dist-bars">
        {items.map((it) => (
          <div key={it.k} className="dist-col" title={`P(X=${it.k}) = ${(it.prob * 100).toFixed(1)}%`}>
            <div className="dist-track">
              <div className="dist-fill" style={{ height: `${(it.prob / maxP) * 100}%` }} />
            </div>
            <span className="dist-k">{it.k}</span>
          </div>
        ))}
      </div>

      {dist === 'binomial' ? (
        <div className="blog-sliders-grid" style={{ marginTop: 12 }}>
          <label className="blog-slider">
            <span>Trials (n)</span>
            <strong>{n}</strong>
            <input type="range" min={4} max={14} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>
          <label className="blog-slider">
            <span>Success probability (p)</span>
            <strong>{p.toFixed(2)}</strong>
            <input type="range" min={0.1} max={0.9} step={0.05} value={p} onChange={(e) => setP(Number(e.target.value))} />
          </label>
        </div>
      ) : (
        <label className="blog-slider" style={{ marginTop: 12 }}>
          <span>Average event rate (λ)</span>
          <strong>{lam.toFixed(1)}</strong>
          <input type="range" min={0.5} max={8} step={0.5} value={lam} onChange={(e) => setLam(Number(e.target.value))} />
        </label>
      )}

      <div className="blog-widget__status is-neutral">
        <span>Mean <code>E[X]</code> = <strong>{mean.toFixed(2)}</strong></span>
        <span>Variance <code>Var(X)</code> = <strong>{variance.toFixed(2)}</strong></span>
      </div>
    </div>
  );
}
