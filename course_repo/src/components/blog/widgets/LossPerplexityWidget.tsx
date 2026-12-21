import { useState } from 'react';

const W = 520;
const H = 185;
const PAD_L = 44;
const PAD_R = 18;
const PAD_T = 16;
const PAD_B = 34;

export function LossPerplexityWidget() {
  const [prob, setProb] = useState(0.8);

  const loss = -Math.log(prob);
  const ppl = Math.exp(loss);
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;
  const maxLoss = 3.2;

  const toX = (p: number) => PAD_L + ((p - 0.05) / 0.95) * innerW;
  const toY = (l: number) => PAD_T + innerH - (Math.min(maxLoss, l) / maxLoss) * innerH;

  const curvePoints = Array.from({ length: 48 }, (_, i) => {
    const p = 0.05 + (i / 47) * 0.95;
    return `${toX(p).toFixed(1)},${toY(-Math.log(p)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="blog-widget" aria-label="Interactive cross-entropy loss and perplexity chart">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Loss & Perplexity</span>
          <h3 className="blog-widget__title">Slide the probability assigned to the true next token</h3>
        </div>
        <div className="blog-preset-row">
          {[0.8, 0.25, 0.1].map((preset) => (
            <button
              key={preset}
              type="button"
              className={`blog-preset-btn ${Math.abs(prob - preset) < 0.01 ? 'is-active' : ''}`}
              onClick={() => setProb(preset)}
            >
              p={preset}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="quad-svg" role="img" aria-label="Negative log likelihood curve">
        {[0, 1, 2, 3].map((v) => (
          <g key={`gy-${v}`}>
            <line x1={PAD_L} y1={toY(v)} x2={W - PAD_R} y2={toY(v)} stroke="var(--line)" strokeDasharray="3 3" />
            <text x={PAD_L - 8} y={toY(v) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">
              {v.toFixed(0)}
            </text>
          </g>
        ))}

        {[0.1, 0.25, 0.5, 0.8, 1.0].map((p) => (
          <text key={`gx-${p}`} x={toX(p)} y={H - 12} textAnchor="middle" fontSize="10" fill="var(--muted)">
            {p.toFixed(p === 0.25 ? 2 : 1)}
          </text>
        ))}

        <polyline fill="none" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" points={curvePoints} />
        <line x1={toX(prob)} y1={toY(0)} x2={toX(prob)} y2={toY(loss)} stroke="var(--accent)" strokeDasharray="3 3" opacity="0.65" />
        <circle cx={toX(prob)} cy={toY(loss)} r="5.5" fill="var(--accent)" stroke="var(--face)" strokeWidth="2" />
      </svg>

      <label className="blog-slider" style={{ marginTop: 10 }}>
        <span>True next-token probability p</span>
        <strong>{(prob * 100).toFixed(0)}%</strong>
        <input type="range" min={0.05} max={0.99} step={0.01} value={prob} onChange={(e) => setProb(Number(e.target.value))} />
      </label>

      <div className="blog-widget__status is-neutral">
        <span>
          Cross-entropy loss <code>-ln({prob.toFixed(2)})</code> = <strong>{loss.toFixed(3)}</strong>
        </span>
        <span>
          Perplexity <code>exp({loss.toFixed(3)})</code> = <strong>{ppl.toFixed(2)}</strong>
        </span>
      </div>
    </div>
  );
}
