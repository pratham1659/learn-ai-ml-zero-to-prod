import { useState } from 'react';

export function RankingMetricsWidget() {
  const [relevant, setRelevant] = useState<boolean[]>([true, false, true, true, false]);
  const [k, setK] = useState(4);
  const [totalRelevantInCorpus, setTotalRelevantInCorpus] = useState(5);

  const toggle = (idx: number) => {
    setRelevant((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const topK = relevant.slice(0, k);
  const hitsInK = topK.filter(Boolean).length;
  const precisionAtK = hitsInK / k;
  const recallAtK = totalRelevantInCorpus > 0 ? Math.min(1, hitsInK / totalRelevantInCorpus) : 0;

  const firstRelIdx = relevant.findIndex(Boolean);
  const rr = firstRelIdx >= 0 ? 1 / (firstRelIdx + 1) : 0;

  // Binary NDCG@K
  const dcg = topK.reduce((sum, hit, i) => sum + (hit ? 1 / Math.log2(i + 2) : 0), 0);
  const idealHits = Math.min(k, Math.max(hitsInK, totalRelevantInCorpus));
  const idcg = Array.from({ length: idealHits }, (_, i) => 1 / Math.log2(i + 2)).reduce((a, b) => a + b, 0);
  const ndcg = idcg > 0 ? dcg / idcg : 0;

  return (
    <div className="blog-widget" aria-label="Interactive ranking metrics playground">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Retrieval Metrics</span>
          <h3 className="blog-widget__title">Toggle which ranked passages are relevant</h3>
        </div>
        <div className="blog-preset-row">
          {[3, 4, 5].map((val) => (
            <button
              key={val}
              type="button"
              className={`blog-preset-btn ${k === val ? 'is-active' : ''}`}
              onClick={() => setK(val)}
            >
              K={val}
            </button>
          ))}
        </div>
      </div>

      <div className="metrics-docs">
        {relevant.map((isRel, idx) => {
          const inK = idx < k;
          return (
            <button
              key={idx}
              type="button"
              className={`metric-doc ${isRel ? 'is-rel' : ''} ${inK ? '' : 'is-outside'}`}
              onClick={() => toggle(idx)}
              aria-pressed={isRel}
            >
              <span className="metric-doc__rank">#{idx + 1}</span>
              <span className="metric-doc__state">{isRel ? 'Relevant' : 'Noise'}</span>
              {!inK && <span className="metric-doc__cut">outside K</span>}
            </button>
          );
        })}
      </div>

      <label className="blog-slider" style={{ marginTop: 12 }}>
        <span>Total known relevant docs in corpus</span>
        <strong>{totalRelevantInCorpus}</strong>
        <input
          type="range"
          min={Math.max(1, hitsInK)}
          max={10}
          step={1}
          value={Math.max(totalRelevantInCorpus, hitsInK)}
          onChange={(e) => setTotalRelevantInCorpus(Number(e.target.value))}
        />
      </label>

      <div className="metrics-cards">
        <div className="metric-tile">
          <span>Precision@{k}</span>
          <strong>{precisionAtK.toFixed(2)}</strong>
          <small>{hitsInK}/{k} in top {k}</small>
        </div>
        <div className="metric-tile">
          <span>Recall@{k}</span>
          <strong>{recallAtK.toFixed(2)}</strong>
          <small>{hitsInK}/{totalRelevantInCorpus} found</small>
        </div>
        <div className="metric-tile">
          <span>Reciprocal Rank</span>
          <strong>{rr.toFixed(2)}</strong>
          <small>{firstRelIdx >= 0 ? `first hit #${firstRelIdx + 1}` : 'no hit'}</small>
        </div>
        <div className="metric-tile">
          <span>NDCG@{k}</span>
          <strong>{ndcg.toFixed(2)}</strong>
          <small>position-weighted</small>
        </div>
      </div>
    </div>
  );
}
