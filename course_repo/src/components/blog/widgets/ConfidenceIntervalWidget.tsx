import { useState } from 'react';

interface Interval {
  low: number;
  high: number;
  hit: boolean;
}

const Z_MAP: Record<number, number> = { 80: 1.28, 90: 1.645, 95: 1.96 };

function genIntervals(conf: number): Interval[] {
  const z = Z_MAP[conf];
  const half = z * 0.16;
  return Array.from({ length: 16 }, () => {
    // Box-Muller approx normal sample mean around true mu = 0
    const u1 = Math.max(1e-6, Math.random());
    const u2 = Math.random();
    const g = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const est = g * 0.16;
    const low = est - half;
    const high = est + half;
    return { low, high, hit: low <= 0 && high >= 0 };
  });
}

export function ConfidenceIntervalWidget() {
  const [conf, setConf] = useState(95);
  const [intervals, setIntervals] = useState<Interval[]>(() => genIntervals(95));

  const hits = intervals.filter((x) => x.hit).length;
  const toPct = (v: number) => `${Math.max(2, Math.min(98, ((v + 1) / 2) * 100)).toFixed(1)}%`;

  const resample = (c = conf) => {
    setConf(c);
    setIntervals(genIntervals(c));
  };

  return (
    <div className="blog-widget" aria-label="Interactive confidence interval coverage simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · {conf}% Confidence Intervals</span>
          <h3 className="blog-widget__title">Repeated samples capture true μ about {conf}% of the time</h3>
        </div>
        <div className="blog-btn-row">
          {[80, 90, 95].map((c) => (
            <button key={c} type="button" className={`blog-preset-btn ${conf === c ? 'is-active' : ''}`} onClick={() => resample(c)}>
              {c}%
            </button>
          ))}
          <button type="button" className="btn-primary blog-compact-btn" onClick={() => resample()}>
            Resample
          </button>
        </div>
      </div>

      <div className="ci-plot">
        <div className="ci-true-line" style={{ left: '50%' }} title="True population mean μ" />
        {intervals.map((iv, idx) => (
          <div key={idx} className="ci-row">
            <div
              className={`ci-bar ${iv.hit ? 'is-hit' : 'is-miss'}`}
              style={{ left: toPct(iv.low), width: `calc(${toPct(iv.high)} - ${toPct(iv.low)})` }}
            />
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>Captured true μ: <strong>{hits} / {intervals.length}</strong> ({Math.round((hits / intervals.length) * 100)}%)</span>
        <span>Green intervals cover μ · coral intervals miss</span>
      </div>
    </div>
  );
}
