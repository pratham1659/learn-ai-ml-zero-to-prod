import { useState } from 'react';

const SENTENCES = [
  { id: 1, text: 'Refunds are allowed within 30 days of purchase.', defaultScore: 0.94 },
  { id: 2, text: 'Enterprise plans include dedicated Slack support.', defaultScore: 0.81 },
  { id: 3, text: 'All API quotas double automatically every quarter.', defaultScore: 0.28 },
];

export function GroundednessWidget() {
  const [threshold, setThreshold] = useState(0.7);
  const [scores, setScores] = useState<number[]>(SENTENCES.map((s) => s.defaultScore));

  const supportedCount = scores.filter((sc) => sc >= threshold).length;
  const overall = supportedCount / SENTENCES.length;

  return (
    <div className="blog-widget" aria-label="Interactive groundedness scorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Sentence Groundedness Scorer</span>
          <h3 className="blog-widget__title">Slide support scores & threshold to inspect claim flags</h3>
        </div>
        <div className="blog-preset-row">
          {[0.5, 0.7, 0.85].map((t) => (
            <button
              key={t}
              type="button"
              className={`blog-preset-btn ${Math.abs(threshold - t) < 0.01 ? 'is-active' : ''}`}
              onClick={() => setThreshold(t)}
            >
              ≥ {t.toFixed(2)}
            </button>
          ))}
        </div>
      </div>

      <div className="ground-list">
        {SENTENCES.map((sent, idx) => {
          const ok = scores[idx] >= threshold;
          return (
            <div key={sent.id} className={`ground-item ${ok ? 'is-ok' : 'is-bad'}`}>
              <div className="ground-item__top">
                <span className="ground-item__text">{sent.text}</span>
                <span className="ground-item__badge">{ok ? 'SUPPORTED' : 'UNSUPPORTED'}</span>
              </div>
              <div className="ground-item__ctrl">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={scores[idx]}
                  onChange={(e) =>
                    setScores((prev) => prev.map((v, i) => (i === idx ? Number(e.target.value) : v)))
                  }
                />
                <strong>{scores[idx].toFixed(2)}</strong>
              </div>
            </div>
          );
        })}
      </div>

      <label className="blog-slider" style={{ marginTop: 12 }}>
        <span>Decision threshold</span>
        <strong>{threshold.toFixed(2)}</strong>
        <input type="range" min={0.3} max={0.95} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} />
      </label>

      <div className={`blog-widget__status ${overall >= 0.99 ? 'is-ok' : overall >= 0.6 ? 'is-neutral' : 'is-err'}`}>
        <span>
          Overall groundedness: <strong>{supportedCount}/{SENTENCES.length}</strong> ({Math.round(overall * 100)}%)
        </span>
        <span>{supportedCount === SENTENCES.length ? 'All claims backed by context' : 'Flag unsupported sentences before serving'}</span>
      </div>
    </div>
  );
}
