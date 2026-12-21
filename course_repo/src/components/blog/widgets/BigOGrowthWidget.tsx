import { useState } from 'react';

const W = 520;
const H = 200;
const PAD_L = 48;
const PAD_R = 20;
const PAD_T = 18;
const PAD_B = 34;

const CURVES = [
  { id: 'const', label: 'O(1)', color: '#3f9a62', fn: (_n: number) => 1 },
  { id: 'log', label: 'O(log n)', color: '#2e9387', fn: (n: number) => Math.log2(Math.max(1, n)) },
  { id: 'lin', label: 'O(n)', color: '#5b439c', fn: (n: number) => n },
  { id: 'nlogn', label: 'O(n log n)', color: '#e0a030', fn: (n: number) => n * Math.log2(Math.max(1, n)) },
  { id: 'quad', label: 'O(n²)', color: '#e8714f', fn: (n: number) => n * n },
];

export function BigOGrowthWidget() {
  const [n, setN] = useState(20);
  const maxN = 40;
  const maxVal = maxN * maxN; // O(n²) ceiling for readable visual scale
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;

  const toX = (x: number) => PAD_L + (x / maxN) * innerW;
  const toY = (v: number) => PAD_T + innerH - Math.min(1, v / maxVal) * innerH;

  const fmt = (val: number) => {
    if (val >= 1000) return `${(val / 1000).toFixed(1)}k`;
    return val < 10 ? val.toFixed(1).replace(/\.0$/, '') : Math.round(val).toString();
  };

  return (
    <div className="blog-widget" aria-label="Interactive Big-O complexity growth chart">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Complexity Growth Ladder</span>
          <h3 className="blog-widget__title">Drag n to compare how each Big-O class scales</h3>
        </div>
        <div className="blog-preset-row">
          {[10, 20, 40].map((val) => (
            <button
              key={val}
              type="button"
              className={`blog-preset-btn ${n === val ? 'is-active' : ''}`}
              onClick={() => setN(val)}
            >
              n={val}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="quad-svg" role="img" aria-label="Big-O growth curves">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => {
          const y = PAD_T + innerH - f * innerH;
          return (
            <g key={`gy-${f}`}>
              <line x1={PAD_L} y1={y} x2={W - PAD_R} y2={y} stroke="var(--line)" strokeDasharray="3 3" />
              <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize="9.5" fill="var(--muted)">
                {fmt(maxVal * f)}
              </text>
            </g>
          );
        })}

        {[0, 10, 20, 30, 40].map((x) => (
          <text key={`gx-${x}`} x={toX(x)} y={H - 12} textAnchor="middle" fontSize="10" fill="var(--muted)">
            {x}
          </text>
        ))}

        {CURVES.map((c) => {
          const pts = Array.from({ length: 41 }, (_, i) => `${toX(i).toFixed(1)},${toY(c.fn(i)).toFixed(1)}`).join(' ');
          return (
            <g key={c.id}>
              <polyline fill="none" stroke={c.color} strokeWidth="2.3" strokeLinecap="round" points={pts} />
              <circle cx={toX(n)} cy={toY(c.fn(n))} r="4.5" fill={c.color} stroke="var(--face)" strokeWidth="1.6" />
            </g>
          );
        })}
        <line x1={toX(n)} y1={PAD_T} x2={toX(n)} y2={PAD_T + innerH} stroke="var(--ink)" strokeDasharray="3 3" opacity="0.28" />
      </svg>

      <label className="blog-slider" style={{ marginTop: 10 }}>
        <span>Input size (n)</span>
        <strong>n = {n}</strong>
        <input type="range" min={2} max={maxN} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </label>

      <div className="bigo-stats">
        {CURVES.map((c) => (
          <div key={c.id} className="bigo-chip" style={{ borderColor: c.color }}>
            <span style={{ color: c.color }}>{c.label}</span>
            <strong>{fmt(c.fn(n))}</strong>
          </div>
        ))}
        <div className="bigo-chip is-exp">
          <span>O(2ⁿ)</span>
          <strong>{n <= 20 ? Math.pow(2, n).toLocaleString() : `>1M`}</strong>
        </div>
      </div>
    </div>
  );
}
