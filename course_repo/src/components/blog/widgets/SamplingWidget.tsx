import { useState } from 'react';

const CANDIDATES = [
  { token: 'red', logit: 4.2 },
  { token: 'blue', logit: 3.8 },
  { token: 'green', logit: 2.8 },
  { token: 'yellow', logit: 1.9 },
  { token: 'purple', logit: 1.2 },
];

export function SamplingWidget() {
  const [temp, setTemp] = useState(0.7);
  const [topP, setTopP] = useState(0.9);
  const [greedy, setGreedy] = useState(false);

  const effectiveTemp = greedy ? 0.01 : Math.max(0.1, temp);
  const scaled = CANDIDATES.map((c) => c.logit / effectiveTemp);
  const maxS = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - maxS));
  const sumExp = exps.reduce((a, b) => a + b, 0);

  let cumulative = 0;
  const rows = CANDIDATES.map((c, idx) => {
    const prob = exps[idx] / sumExp;
    const included = greedy ? idx === 0 : cumulative < topP || idx === 0;
    cumulative += prob;
    return { ...c, prob, included };
  });

  return (
    <div className="blog-widget" aria-label="Interactive temperature, top-p, and greedy decoding chart">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Decoding & Sampling</span>
          <h3 className="blog-widget__title">Watch probabilities reshape and Top-p trim the tail</h3>
        </div>
        <button
          type="button"
          className={`blog-preset-btn ${greedy ? 'is-active' : ''}`}
          onClick={() => setGreedy((g) => !g)}
        >
          {greedy ? 'Greedy: ON (argmax)' : 'Greedy: OFF (sample)'}
        </button>
      </div>

      <div className="sampling-bars">
        {rows.map((r) => (
          <div key={r.token} className={`sampling-row ${r.included ? 'is-in' : 'is-out'}`}>
            <span className="sampling-tok">{r.token}</span>
            <div className="sampling-track">
              <div className="sampling-fill" style={{ width: `${Math.max(1, r.prob * 100)}%` }} />
            </div>
            <span className="sampling-val">{(r.prob * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>

      <div className="blog-sliders-grid" style={{ marginTop: 14 }}>
        <label className="blog-slider">
          <span>Temperature</span>
          <strong>{greedy ? '0.0 (greedy)' : temp.toFixed(1)}</strong>
          <input
            type="range"
            min={0.1}
            max={1.8}
            step={0.1}
            value={temp}
            disabled={greedy}
            onChange={(e) => setTemp(Number(e.target.value))}
          />
        </label>
        <label className="blog-slider">
          <span>Top-p nucleus cutoff</span>
          <strong>{greedy ? 'top-1' : topP.toFixed(2)}</strong>
          <input
            type="range"
            min={0.4}
            max={1.0}
            step={0.05}
            value={topP}
            disabled={greedy}
            onChange={(e) => setTopP(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          Eligible pool: <strong>{rows.filter((r) => r.included).map((r) => r.token).join(', ')}</strong>
        </span>
        <span>{greedy ? 'Deterministic local argmax' : 'Faded bars fall outside Top-p'}</span>
      </div>
    </div>
  );
}
