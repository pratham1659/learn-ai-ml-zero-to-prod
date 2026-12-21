import { useState } from 'react';

const CX = 130;
const CY = 128;
const R = 88;

export function CosineSimilarityWidget() {
  const [angleA, setAngleA] = useState(20);
  const [angleB, setAngleB] = useState(55);

  const radA = (angleA * Math.PI) / 180;
  const radB = (angleB * Math.PI) / 180;

  const ax = Math.cos(radA);
  const ay = Math.sin(radA);
  const bx = Math.cos(radB);
  const by = Math.sin(radB);

  const cosSim = ax * bx + ay * by;
  const diffDeg = Math.abs(angleA - angleB);
  const label =
    cosSim > 0.85
      ? 'Strongly aligned (same topic)'
      : cosSim > 0.25
        ? 'Moderately related'
        : cosSim > -0.25
          ? 'Nearly orthogonal (unrelated)'
          : 'Opposite direction';

  return (
    <div className="blog-widget" aria-label="Interactive cosine similarity 2D vector plot">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Cosine Similarity</span>
          <h3 className="blog-widget__title">Rotate vectors to compare directional alignment</h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className="blog-preset-btn" onClick={() => { setAngleA(0); setAngleB(0); }}>
            0° (1.0)
          </button>
          <button type="button" className="blog-preset-btn" onClick={() => { setAngleA(0); setAngleB(90); }}>
            90° (0.0)
          </button>
          <button type="button" className="blog-preset-btn" onClick={() => { setAngleA(15); setAngleB(165); }}>
            150° (−0.87)
          </button>
        </div>
      </div>

      <div className="cosine-layout">
        <svg viewBox="0 0 260 220" className="cosine-svg" role="img" aria-label="Unit circle vector plot">
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--line-strong)" strokeDasharray="4 4" />
          <line x1={CX - R - 14} y1={CY} x2={CX + R + 14} y2={CY} stroke="var(--line)" />
          <line x1={CX} y1={CY - R - 14} x2={CX} y2={CY + R + 14} stroke="var(--line)" />

          {/* Vector A (Query) */}
          <line
            x1={CX}
            y1={CY}
            x2={CX + ax * R}
            y2={CY - ay * R}
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx={CX + ax * R} cy={CY - ay * R} r="5" fill="var(--accent)" />
          <text x={CX + ax * (R + 16)} y={CY - ay * (R + 16) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-ink)">
            Q
          </text>

          {/* Vector B (Doc) */}
          <line
            x1={CX}
            y1={CY}
            x2={CX + bx * R}
            y2={CY - by * R}
            stroke="var(--role-b)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx={CX + bx * R} cy={CY - by * R} r="5" fill="var(--role-b)" />
          <text x={CX + bx * (R + 16)} y={CY - by * (R + 16) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--role-b-ink)">
            D
          </text>
        </svg>

        <div className="cosine-controls">
          <label className="blog-slider">
            <span>Query vector Q angle</span>
            <strong>{angleA}°</strong>
            <input type="range" min={0} max={180} value={angleA} onChange={(e) => setAngleA(Number(e.target.value))} />
          </label>
          <label className="blog-slider">
            <span>Doc vector D angle</span>
            <strong>{angleB}°</strong>
            <input type="range" min={0} max={180} value={angleB} onChange={(e) => setAngleB(Number(e.target.value))} />
          </label>

          <div className="cosine-readout">
            <span className="cosine-readout__label">cos({diffDeg}°)</span>
            <strong className="cosine-readout__val">{cosSim.toFixed(2)}</strong>
            <span className="cosine-readout__sub">{label}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
