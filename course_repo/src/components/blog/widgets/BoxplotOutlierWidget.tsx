import { useState } from 'react';

const BASE_DATA = [18, 20, 22, 23, 25, 26, 28, 30, 32, 35];

function percentile(sorted: number[], p: number): number {
  const pos = (sorted.length - 1) * p;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

export function BoxplotOutlierWidget() {
  const [spike, setSpike] = useState(38);
  const [includeSpike, setIncludeSpike] = useState(true);

  const data = includeSpike ? [...BASE_DATA, spike].sort((a, b) => a - b) : [...BASE_DATA];
  const n = data.length;
  const mean = data.reduce((a, b) => a + b, 0) / n;
  const q1 = percentile(data, 0.25);
  const median = percentile(data, 0.5);
  const q3 = percentile(data, 0.75);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;

  const inliers = data.filter((x) => x >= lowerFence && x <= upperFence);
  const outliers = data.filter((x) => x < lowerFence || x > upperFence);
  const wMin = Math.min(...inliers);
  const wMax = Math.max(...inliers);

  const scaleMin = 10;
  const scaleMax = 110;
  const pct = (v: number) => Math.max(0, Math.min(100, ((v - scaleMin) / (scaleMax - scaleMin)) * 100));

  return (
    <div className="blog-widget" aria-label="Interactive boxplot, IQR fences, and Mean vs Median tug-of-war">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Five-Number Summary & IQR Fences</span>
          <h3 className="blog-widget__title">
            Drag the top value to watch Mean pull away while Median holds steady
          </h3>
        </div>
        <button
          type="button"
          className={`blog-preset-btn ${includeSpike ? 'is-active' : ''}`}
          onClick={() => setIncludeSpike((v) => !v)}
        >
          {includeSpike ? 'Hide Extreme Point' : 'Add Extreme Point'}
        </button>
      </div>

      <div className="ds-box-stage" role="img" aria-label="Boxplot with whiskers, IQR box, median, mean, and fences">
        {/* Fences */}
        <div className="ds-fence" style={{ left: `${pct(upperFence)}%` }} title={`Upper fence = ${upperFence.toFixed(1)}`}>
          <span>Fence {upperFence.toFixed(0)}</span>
        </div>

        {/* Whisker line */}
        <div className="ds-whisker" style={{ left: `${pct(wMin)}%`, width: `${pct(wMax) - pct(wMin)}%` }} />
        <div className="ds-cap" style={{ left: `${pct(wMin)}%` }} />
        <div className="ds-cap" style={{ left: `${pct(wMax)}%` }} />

        {/* IQR Box */}
        <div className="ds-iqr-box" style={{ left: `${pct(q1)}%`, width: `${Math.max(2, pct(q3) - pct(q1))}%` }} />

        {/* Median line */}
        <div className="ds-median-line" style={{ left: `${pct(median)}%` }} title={`Median = ${median.toFixed(1)}`} />

        {/* Mean diamond/dot */}
        <div className="ds-mean-dot" style={{ left: `${pct(mean)}%` }} title={`Mean = ${mean.toFixed(1)}`} />

        {/* Raw data dots */}
        {data.map((x, idx) => {
          const isOut = x < lowerFence || x > upperFence;
          return (
            <div
              key={`${idx}-${x}`}
              className={`ds-dot ${isOut ? 'is-outlier' : ''}`}
              style={{ left: `${pct(x)}%` }}
              title={`${x} ${isOut ? '(OUTLIER!)' : ''}`}
            />
          );
        })}
      </div>

      <div className="token-legend" style={{ marginTop: 8 }}>
        <span><i style={{ background: 'var(--role-b)' }} />IQR Box (Q1={q1.toFixed(1)} → Q3={q3.toFixed(1)})</span>
        <span><i style={{ background: 'var(--ink)' }} />Median = {median.toFixed(1)}</span>
        <span><i style={{ background: 'var(--role-c)' }} />Mean = {mean.toFixed(1)}</span>
        <span><i style={{ background: 'var(--accent)' }} />Outlier (&gt; {upperFence.toFixed(1)})</span>
      </div>

      {includeSpike && (
        <label className="blog-slider" style={{ marginTop: 12 }}>
          <span>Extreme delivery latency (ms)</span>
          <strong>{spike} ms</strong>
          <input type="range" min={30} max={105} step={1} value={spike} onChange={(e) => setSpike(Number(e.target.value))} />
        </label>
      )}

      <div className={`blog-widget__status ${outliers.length > 0 ? 'is-neutral' : 'is-ok'}`}>
        <span>
          IQR = <strong>{iqr.toFixed(1)}</strong> · Fences: <code>[{lowerFence.toFixed(1)}, {upperFence.toFixed(1)}]</code>
        </span>
        <span>
          Outliers: <strong>{outliers.length > 0 ? outliers.join(', ') : 'None'}</strong> · Mean−Median drift: <strong>{(mean - median).toFixed(1)}</strong>
        </span>
      </div>
    </div>
  );
}
