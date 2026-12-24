import { useState } from 'react';

export function HfLogitSoftmaxWidget() {
  const [logit, setLogit] = useState(3.5);
  const pos = 100 / (1 + Math.exp(-logit));
  const neg = 100 - pos;

  return (
    <div className="blog-widget" aria-label="Interactive two-class softmax logit calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Binary Softmax Shares</span>
          <h3 className="blog-widget__title">Slide the positive logit (negative fixed at 0)</h3>
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Positive logit</span>
        <strong>{logit.toFixed(1)}</strong>
        <input
          type="range"
          min={-5}
          max={5}
          step={0.5}
          value={logit}
          onChange={(e) => setLogit(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Negative</span>
            <span className="blog-rich__bar-pct">{neg.toFixed(1)}%</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-coral" style={{ width: `${neg}%` }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Positive</span>
            <span className="blog-rich__bar-pct">{pos.toFixed(1)}%</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${pos}%` }} />
          </div>
        </div>
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          <strong>Logit {logit.toFixed(1)} · eˣ / (1 + eˣ) = {(pos / 100).toFixed(3)}</strong>
        </span>
        <span>High score means strong preference under two labels — not calibrated accuracy.</span>
      </div>
    </div>
  );
}

export function HfLoraRankWidget() {
  const [rank, setRank] = useState(8);
  const fullCount = 1048576;
  const adapterCount = 2048 * rank;
  const pct = (adapterCount / fullCount) * 100;

  return (
    <div className="blog-widget" aria-label="Interactive LoRA adapter parameter calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · LoRA Parameter Savings (1,024 × 1,024)</span>
          <h3 className="blog-widget__title">Compare frozen full layer vs two low-rank matrices</h3>
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>LoRA rank (r)</span>
        <strong>r = {rank}</strong>
        <input
          type="range"
          min={1}
          max={64}
          step={1}
          value={rank}
          onChange={(e) => setRank(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Full layer · {fullCount.toLocaleString()}</span>
            <span className="blog-rich__bar-pct">100.0%</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-coral" style={{ width: '100%' }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Adapter (2 × 1,024 × {rank}) · {adapterCount.toLocaleString()}</span>
            <span className="blog-rich__bar-pct">{pct.toFixed(2)}%</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${Math.max(1, pct)}%` }} />
          </div>
        </div>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <strong>Rank {rank} · {pct.toFixed(4)}% of the full count</strong>
        </span>
        <span>Freezes 1,048,576 base weights and trains only {adapterCount.toLocaleString()} adapter numbers.</span>
      </div>
    </div>
  );
}

export function HfMemoryCalcWidget() {
  const [millions, setMillions] = useState(135);
  const rows = [
    { bits: 32, gb: (millions * 32) / 8000, tone: 'tone-coral' },
    { bits: 16, gb: (millions * 16) / 8000, tone: 'tone-amber' },
    { bits: 8, gb: (millions * 8) / 8000, tone: 'tone-lavender' },
    { bits: 4, gb: (millions * 4) / 8000, tone: 'tone-teal' },
  ];
  const maxGb = rows[0].gb;

  return (
    <div className="blog-widget" aria-label="Interactive model weight storage estimator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Raw Weight Storage (Decimal GB)</span>
          <h3 className="blog-widget__title">Slide parameter count across 32, 16, 8, and 4 bits</h3>
        </div>
        <div className="blog-preset-row">
          {[135, 1000, 3000, 7000].map((val) => (
            <button
              key={val}
              type="button"
              className={`blog-preset-btn ${millions === val ? 'is-active' : ''}`}
              onClick={() => setMillions(val)}
            >
              {val >= 1000 ? `${val / 1000}B` : `${val}M`}
            </button>
          ))}
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Parameters in millions</span>
        <strong>{millions}M</strong>
        <input
          type="range"
          min={100}
          max={8000}
          step={5}
          value={millions}
          onChange={(e) => setMillions(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        {rows.map((r) => (
          <div key={r.bits} className="blog-rich__bar-row">
            <div className="blog-rich__bar-meta">
              <span className="blog-rich__bar-lbl">{r.bits} bits · {r.gb.toFixed(3)} GB</span>
              <span className="blog-rich__bar-pct">{((r.gb / maxGb) * 100).toFixed(0)}%</span>
            </div>
            <div className="blog-rich__bar-track">
              <div className={`blog-rich__bar-fill ${r.tone}`} style={{ width: `${(r.gb / maxGb) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          <strong>{millions}M parameters · raw weights only</strong>
        </span>
        <span>Add headroom for KV cache, buffers, quant metadata, and OS memory.</span>
      </div>
    </div>
  );
}
