import { useState } from 'react';

const MAX_SEQ = 16000;
const W = 520;
const H = 190;
const PAD_L = 48;
const PAD_R = 18;
const PAD_T = 18;
const PAD_B = 34;

export function QuadraticCurveWidget() {
  const [seqLen, setSeqLen] = useState(4000);

  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;
  const maxPairs = MAX_SEQ * MAX_SEQ;

  const toX = (n: number) => PAD_L + (n / MAX_SEQ) * innerW;
  const toY = (pairs: number) => PAD_T + innerH - (pairs / maxPairs) * innerH;

  const curvePoints = Array.from({ length: 41 }, (_, i) => {
    const n = (i / 40) * MAX_SEQ;
    return `${toX(n).toFixed(1)},${toY(n * n).toFixed(1)}`;
  }).join(' ');

  const currentPairs = seqLen * seqLen;
  const basePairs = 2000 * 2000;
  const multVs2k = (currentPairs / basePairs).toFixed(1);

  return (
    <div className="blog-widget" aria-label="Interactive attention quadratic complexity chart">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Dense Attention Complexity O(n²)</span>
          <h3 className="blog-widget__title">Doubling sequence length quadruples token pairs</h3>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="quad-svg" role="img" aria-label="Quadratic scaling curve">
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const y = PAD_T + innerH - frac * innerH;
          return (
            <g key={`gy-${frac}`}>
              <line x1={PAD_L} y1={y} x2={W - PAD_R} y2={y} stroke="var(--line)" strokeDasharray="3 3" />
              <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize="10" fill="var(--muted)">
                {frac === 0 ? '0' : `${Math.round((maxPairs * frac) / 1e6)}M`}
              </text>
            </g>
          );
        })}

        {[2000, 4000, 8000, 12000, 16000].map((n) => (
          <text key={`gx-${n}`} x={toX(n)} y={H - 12} textAnchor="middle" fontSize="10" fill="var(--muted)">
            {n / 1000}k
          </text>
        ))}

        {/* Linear reference dashed line */}
        <line
          x1={toX(0)}
          y1={toY(0)}
          x2={toX(MAX_SEQ)}
          y2={toY(maxPairs * 0.25)}
          stroke="var(--role-b)"
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />
        <text x={toX(14200)} y={toY(maxPairs * 0.28)} fontSize="9.5" fill="var(--role-b-ink)">
          O(n) ref
        </text>

        {/* Quadratic curve */}
        <polyline
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={curvePoints}
        />

        {/* Selected point */}
        <line
          x1={toX(seqLen)}
          y1={toY(0)}
          x2={toX(seqLen)}
          y2={toY(currentPairs)}
          stroke="var(--accent)"
          strokeDasharray="3 3"
          opacity="0.65"
        />
        <circle
          cx={toX(seqLen)}
          cy={toY(currentPairs)}
          r="5.5"
          fill="var(--accent)"
          stroke="var(--face)"
          strokeWidth="2"
        />
      </svg>

      <label className="blog-slider" style={{ marginTop: 8 }}>
        <span>Sequence length (tokens)</span>
        <strong>{seqLen.toLocaleString()} tokens</strong>
        <input type="range" min={1000} max={16000} step={500} value={seqLen} onChange={(e) => setSeqLen(Number(e.target.value))} />
      </label>

      <div className="blog-widget__status is-neutral">
        <span>
          Dense token pairs: <strong>{(currentPairs / 1e6).toFixed(1)}M</strong> ({seqLen.toLocaleString()} × {seqLen.toLocaleString()})
        </span>
        <span><strong>{multVs2k}×</strong> pairs vs 2,000-token prompt</span>
      </div>
    </div>
  );
}
