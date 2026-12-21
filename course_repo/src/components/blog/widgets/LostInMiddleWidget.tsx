import { useState } from 'react';

const SLOTS = [
  { idx: 0, label: 'Start', recall: 0.91, note: 'Stronger attention usage — ideal for core instructions and top-ranked evidence.' },
  { idx: 1, label: 'Early', recall: 0.72, note: 'Generally reliable, though competing context begins to dilute focus.' },
  { idx: 2, label: 'Middle', recall: 0.44, note: 'Highest drop-off risk in long windows — critical clauses can be overlooked.' },
  { idx: 3, label: 'Late', recall: 0.69, note: 'Improves as tokens sit closer to the generation boundary.' },
  { idx: 4, label: 'End', recall: 0.88, note: 'Stronger recency usage — helpful for placing the key passage near the question.' },
];

const W = 520;
const H = 175;
const PAD_L = 44;
const PAD_R = 24;
const PAD_T = 20;
const PAD_B = 34;

export function LostInMiddleWidget() {
  const [slotIdx, setSlotIdx] = useState(2);
  const current = SLOTS[slotIdx];

  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;
  const toX = (i: number) => PAD_L + (i / (SLOTS.length - 1)) * innerW;
  const toY = (r: number) => PAD_T + innerH - r * innerH;

  const path = SLOTS.map((s, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(s.recall).toFixed(1)}`).join(' ');

  return (
    <div className="blog-widget" aria-label="Interactive lost-in-the-middle recall curve">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Context Position Effect (Illustrative)</span>
          <h3 className="blog-widget__title">Place the critical chunk at different positions in the prompt</h3>
        </div>
        <div className="blog-preset-row">
          {SLOTS.map((s) => (
            <button
              key={s.label}
              type="button"
              className={`blog-preset-btn ${slotIdx === s.idx ? 'is-active' : ''}`}
              onClick={() => setSlotIdx(s.idx)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="quad-svg" role="img" aria-label="U-shaped recall curve">
        {[0.25, 0.5, 0.75, 1.0].map((v) => (
          <g key={`gy-${v}`}>
            <line x1={PAD_L} y1={toY(v)} x2={W - PAD_R} y2={toY(v)} stroke="var(--line)" strokeDasharray="3 3" />
            <text x={PAD_L - 8} y={toY(v) + 4} textAnchor="end" fontSize="10" fill="var(--muted)">
              {Math.round(v * 100)}%
            </text>
          </g>
        ))}

        <path d={path} fill="none" stroke="var(--role-b)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

        {SLOTS.map((s) => {
          const isSel = s.idx === slotIdx;
          return (
            <g key={s.label} style={{ cursor: 'pointer' }} onClick={() => setSlotIdx(s.idx)}>
              <circle
                cx={toX(s.idx)}
                cy={toY(s.recall)}
                r={isSel ? 8 : 5.5}
                fill={isSel ? 'var(--accent)' : 'var(--face)'}
                stroke={isSel ? 'var(--ink)' : 'var(--role-b)'}
                strokeWidth="2"
              />
              <text x={toX(s.idx)} y={H - 12} textAnchor="middle" fontSize="10.5" fontWeight={isSel ? '700' : '500'} fill={isSel ? 'var(--ink)' : 'var(--muted)'}>
                {s.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className={`blog-widget__status ${slotIdx === 2 ? 'is-err' : 'is-ok'}`}>
        <span>
          Position: <strong>{current.label}</strong> (illustrative effect)
        </span>
        <span>{current.note}</span>
      </div>
    </div>
  );
}
