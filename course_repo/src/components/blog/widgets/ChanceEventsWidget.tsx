import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

const W = 520;
const H = 165;
const PAD_L = 42;
const PAD_R = 16;
const PAD_T = 16;
const PAD_B = 28;

export function ChanceEventsWidget() {
  const [pTrue, setPTrue] = useState(0.5);
  const [hits, setHits] = useState(0);
  const [trials, setTrials] = useState(0);
  const [history, setHistory] = useState<number[]>([]);

  const runTrials = (count: number) => {
    let h = hits;
    let t = trials;
    const nextHist = [...history];
    for (let i = 0; i < count; i += 1) {
      t += 1;
      if (Math.random() < pTrue) h += 1;
      if (count <= 20 || i % Math.ceil(count / 25) === 0 || i === count - 1) {
        nextHist.push(h / t);
      }
    }
    setHits(h);
    setTrials(t);
    setHistory(nextHist.slice(-80));
  };

  const reset = (nextP = pTrue) => {
    setPTrue(nextP);
    setHits(0);
    setTrials(0);
    setHistory([]);
  };

  const emp = trials > 0 ? hits / trials : 0;
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;
  const toY = (v: number) => PAD_T + innerH - v * innerH;
  const linePts = history
    .map((val, i) => {
      const x = PAD_L + (history.length <= 1 ? innerW / 2 : (i / (history.length - 1)) * innerW);
      return `${x.toFixed(1)},${toY(val).toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="blog-widget" aria-label="Interactive chance events and law of large numbers simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Law of Large Numbers</span>
          <h3 className="blog-widget__title">Run trials and watch empirical frequency converge to P(success)</h3>
        </div>
        <div className="blog-btn-row">
          <button type="button" className="btn-primary blog-compact-btn" onClick={() => runTrials(1)}>+1</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => runTrials(10)}>+10</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => runTrials(100)}>+100</button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => reset()} title="Reset">
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="quad-svg" role="img" aria-label="Convergence of empirical probability">
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={`gy-${v}`}>
            <line x1={PAD_L} y1={toY(v)} x2={W - PAD_R} y2={toY(v)} stroke="var(--line)" strokeDasharray="3 3" />
            <text x={PAD_L - 8} y={toY(v) + 4} textAnchor="end" fontSize="9.5" fill="var(--muted)">
              {v.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Theoretical probability line */}
        <line
          x1={PAD_L}
          y1={toY(pTrue)}
          x2={W - PAD_R}
          y2={toY(pTrue)}
          stroke="var(--role-b)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <text x={W - PAD_R - 4} y={Math.max(14, toY(pTrue) - 5)} textAnchor="end" fontSize="9.5" fontWeight="700" fill="var(--role-b-ink)">
          true P = {pTrue.toFixed(2)}
        </text>

        {history.length > 1 && (
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" points={linePts} />
        )}
        {history.length > 0 && (
          <circle
            cx={history.length === 1 ? PAD_L + innerW / 2 : W - PAD_R}
            cy={toY(emp)}
            r="4.5"
            fill="var(--accent)"
            stroke="var(--face)"
            strokeWidth="1.6"
          />
        )}
      </svg>

      <label className="blog-slider" style={{ marginTop: 10 }}>
        <span>True probability P(success) — resets trials when changed</span>
        <strong>{(pTrue * 100).toFixed(0)}%</strong>
        <input type="range" min={0.1} max={0.9} step={0.05} value={pTrue} onChange={(e) => reset(Number(e.target.value))} />
      </label>

      <div className="blog-widget__status is-neutral">
        <span>
          Trials: <strong>{trials.toLocaleString()}</strong> · Hits: <strong>{hits.toLocaleString()}</strong>
        </span>
        <span>
          Empirical rate: <strong>{trials > 0 ? emp.toFixed(3) : '—'}</strong> (gap: {trials > 0 ? Math.abs(emp - pTrue).toFixed(3) : '—'})
        </span>
      </div>
    </div>
  );
}
