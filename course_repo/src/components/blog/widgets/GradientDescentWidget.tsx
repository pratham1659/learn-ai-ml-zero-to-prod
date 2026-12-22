import { useState } from 'react';

export function GradientDescentWidget() {
  const [alpha, setAlpha] = useState(0.18);
  const [steps, setSteps] = useState(8);

  // Convex quadratic J(theta) = (theta - 2)^2 + 0.5 -> dJ/dtheta = 2*(theta - 2)
  const trajectory: { theta: number; cost: number }[] = [];
  let t = -2.2;
  for (let i = 0; i <= steps; i += 1) {
    const cost = (t - 2) ** 2 + 0.5;
    trajectory.push({ theta: t, cost });
    t = t - alpha * 2 * (t - 2);
    if (Math.abs(t) > 12) break;
  }

  const last = trajectory[trajectory.length - 1];
  const diverging = alpha > 1.0 || Math.abs(last.theta) > 8;
  const status =
    diverging
      ? 'Overshoots & diverges! Lower learning rate α.'
      : alpha < 0.08
        ? 'Converging smoothly, but very slowly.'
        : 'Sweet spot — drops cleanly toward minimum θ* = 2.0!';

  const W = 420;
  const H = 175;
  const padX = 28;
  const padY = 20;
  const xMin = -3;
  const xMax = 7;
  const yMin = 0;
  const yMax = 24;
  const sx = (v: number) => padX + ((v - xMin) / (xMax - xMin)) * (W - padX * 2);
  const sy = (v: number) => H - padY - ((Math.min(v, yMax) - yMin) / (yMax - yMin)) * (H - padY * 2);

  const curvePts = Array.from({ length: 81 }, (_, i) => {
    const x = xMin + (i / 80) * (xMax - xMin);
    const y = (x - 2) ** 2 + 0.5;
    return `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
  }).join(' L ');

  return (
    <div className="blog-widget" aria-label="Interactive gradient descent learning rate explorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Gradient Descent on J(θ) = (θ − 2)² + 0.5</span>
          <h3 className="blog-widget__title">
            α = {alpha.toFixed(2)} · after {trajectory.length - 1} steps → θ = {last.theta.toFixed(2)} (cost {last.cost.toFixed(2)})
          </h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className={`blog-preset-btn ${Math.abs(alpha - 0.04) < 0.01 ? 'is-active' : ''}`} onClick={() => setAlpha(0.04)}>Too Small</button>
          <button type="button" className={`blog-preset-btn ${Math.abs(alpha - 0.18) < 0.01 ? 'is-active' : ''}`} onClick={() => setAlpha(0.18)}>Balanced</button>
          <button type="button" className={`blog-preset-btn ${Math.abs(alpha - 0.85) < 0.01 ? 'is-active' : ''}`} onClick={() => setAlpha(0.85)}>Zig-Zag</button>
          <button type="button" className={`blog-preset-btn ${alpha >= 1.05 ? 'is-active' : ''}`} onClick={() => setAlpha(1.08)}>Diverge</button>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="math-plot-svg" role="img" aria-label="Parabola cost curve showing gradient descent step path">
        <path d={`M ${curvePts}`} fill="none" stroke="var(--role-b)" strokeWidth="2.4" />
        <line x1={sx(2)} y1={padY} x2={sx(2)} y2={sy(0)} stroke="var(--ink)" strokeDasharray="3 3" opacity="0.35" />
        <text x={sx(2)} y={H - 4} textAnchor="middle" fontSize="10" fill="var(--muted)" fontFamily="var(--font-mono)">θ*=2.0</text>

        {trajectory.slice(0, -1).map((p, i) => {
          const next = trajectory[i + 1];
          return (
            <line
              key={i}
              x1={sx(Math.max(xMin, Math.min(xMax, p.theta)))}
              y1={sy(p.cost)}
              x2={sx(Math.max(xMin, Math.min(xMax, next.theta)))}
              y2={sy(next.cost)}
              stroke="var(--accent)"
              strokeWidth="1.8"
              opacity="0.75"
            />
          );
        })}

        {trajectory.map((p, i) => (
          <circle
            key={i}
            cx={sx(Math.max(xMin, Math.min(xMax, p.theta)))}
            cy={sy(p.cost)}
            r={i === trajectory.length - 1 ? 5.5 : 3.5}
            fill={i === trajectory.length - 1 ? 'var(--accent)' : 'var(--ink)'}
            stroke="var(--paper)"
            strokeWidth="1.5"
          />
        ))}
      </svg>

      <div className="blog-sliders-grid" style={{ marginTop: 10 }}>
        <label className="blog-slider">
          <span>Learning rate α</span>
          <strong>{alpha.toFixed(2)}</strong>
          <input type="range" min={0.02} max={1.15} step={0.02} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Iterations</span>
          <strong>{steps}</strong>
          <input type="range" min={1} max={18} step={1} value={steps} onChange={(e) => setSteps(Number(e.target.value))} />
        </label>
      </div>

      <div className={`blog-widget__status ${diverging ? 'is-neutral' : 'is-ok'}`}>
        <span>{status}</span>
        <span><code>θ ← θ − α · ∇J(θ)</code></span>
      </div>
    </div>
  );
}
