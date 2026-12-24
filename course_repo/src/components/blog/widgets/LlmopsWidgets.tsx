import { useState } from 'react';

export function TokenCostSimWidget() {
  const [requests, setRequests] = useState(1000);
  const [hitRate, setHitRate] = useState(25);

  const misses = requests * (1 - hitRate / 100);
  const dailyCost = misses * 0.18;
  const uncachedCost = requests * 0.18;
  const saved = uncachedCost - dailyCost;

  return (
    <div className="blog-widget" aria-label="Interactive daily token cost estimator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Daily Token Cost (₹100/M in · ₹400/M out)</span>
          <h3 className="blog-widget__title">Slide volume and response-cache hit rate (1,200 in / 150 out tokens)</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 14 }}>
        <label className="blog-slider">
          <span>Daily requests</span>
          <strong>{requests.toLocaleString()}</strong>
          <input
            type="range"
            min={100}
            max={10000}
            step={100}
            value={requests}
            onChange={(e) => setRequests(Number(e.target.value))}
          />
        </label>
        <label className="blog-slider">
          <span>Response cache hit rate</span>
          <strong>{hitRate}%</strong>
          <input
            type="range"
            min={0}
            max={100}
            value={hitRate}
            onChange={(e) => setHitRate(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Without cache</span>
            <span className="blog-rich__bar-pct">₹{uncachedCost.toFixed(2)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-coral" style={{ width: '100%' }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">With {hitRate}% cache hits</span>
            <span className="blog-rich__bar-pct">₹{dailyCost.toFixed(2)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${Math.max(1, 100 - hitRate)}%` }} />
          </div>
        </div>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <strong>
            {requests} requests · {hitRate}% hits · ₹{dailyCost.toFixed(2)} per day
          </strong>
        </span>
        <span>Saves ₹{saved.toFixed(2)}/day ({Math.round(misses)} uncached model calls).</span>
      </div>
    </div>
  );
}

export function ReleaseGateSimWidget() {
  const [ms, setMs] = useState(240);
  const [fixed, setFixed] = useState(false);

  const statusText = !fixed
    ? 'HOLD · invented Sunday time'
    : ms > 500
      ? 'HOLD · latency budget exceeded'
      : 'PASS · all demo checks met';
  const passed = fixed && ms <= 500;

  return (
    <div className="blog-widget" aria-label="Interactive release gate simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Release Gate (p95 ≤ 500 ms + Grounded Abstention)</span>
          <h3 className="blog-widget__title">Speed alone cannot pass when Sunday abstention fails</h3>
        </div>
        <button
          type="button"
          className={`blog-preset-btn ${fixed ? 'is-active' : ''}`}
          onClick={() => setFixed((v) => !v)}
        >
          {fixed ? '✓ Abstention Fixed' : 'Fix Sunday Abstention'}
        </button>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Simulated p95 latency</span>
        <strong>{ms} ms</strong>
        <input
          type="range"
          min={100}
          max={1000}
          step={20}
          value={ms}
          onChange={(e) => setMs(Number(e.target.value))}
        />
      </label>

      <div className={`blog-widget__status ${passed ? 'is-ok' : 'is-err'}`}>
        <span>
          <strong>
            {ms} ms · {statusText}
          </strong>
        </span>
        <span>
          {passed
            ? 'Safe to advance to a small canary rollout.'
            : 'Retain Release A until both accuracy/abstention and latency gates pass.'}
        </span>
      </div>
    </div>
  );
}
