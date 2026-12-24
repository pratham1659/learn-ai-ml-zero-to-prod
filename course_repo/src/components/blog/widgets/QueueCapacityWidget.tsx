import { useState } from 'react';

export function QueueCapacityWidget() {
  const [rate, setRate] = useState(2);
  const [secs, setSecs] = useState(3);
  const [util, setUtil] = useState(0.75);

  const inFlight = rate * secs;
  const workers = Math.ceil(inFlight / util);
  const toneClass = workers <= 6 ? 'is-ok' : workers <= 16 ? 'is-neutral' : 'is-err';

  return (
    <div className="blog-widget" aria-label="Interactive SQS worker capacity estimator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Queue Capacity Estimator</span>
          <h3 className="blog-widget__title">Estimate concurrent workers before your queue falls behind</h3>
        </div>
        <div className="blog-preset-row">
          {[0.6, 0.75, 0.85].map((target) => (
            <button
              key={target}
              type="button"
              className={`blog-preset-btn ${util === target ? 'is-active' : ''}`}
              onClick={() => setUtil(target)}
            >
              {Math.round(target * 100)}% target
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 14 }}>
        <label className="blog-slider">
          <span>Arrival rate</span>
          <strong>{rate} jobs/s</strong>
          <input
            type="range"
            min={1}
            max={12}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />
        </label>
        <label className="blog-slider">
          <span>Mean job time</span>
          <strong>{secs} seconds</strong>
          <input
            type="range"
            min={1}
            max={15}
            value={secs}
            onChange={(e) => setSecs(Number(e.target.value))}
          />
        </label>
      </div>

      <div className={`blog-widget__status ${toneClass}`}>
        <span>
          <strong>
            {rate} jobs/s × {secs} seconds ÷ {util.toFixed(2)} → {workers} workers (estimate)
          </strong>
        </span>
        <span>
          ~{inFlight} jobs in service simultaneously (Little&apos;s Law). Measure real laptop throughput before scaling.
        </span>
      </div>
    </div>
  );
}
