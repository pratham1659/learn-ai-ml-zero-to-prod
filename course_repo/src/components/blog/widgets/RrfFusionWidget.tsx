import { useState } from 'react';

interface CandidateDoc {
  id: string;
  label: string;
  bm25Rank: number | null;
  denseRank: number | null;
}

const INITIAL_DOCS: CandidateDoc[] = [
  { id: 'doc-a', label: 'Retry Policy (429)', bm25Rank: 1, denseRank: 3 },
  { id: 'doc-b', label: 'Rate Limit Guide', bm25Rank: 1, denseRank: null },
  { id: 'doc-c', label: 'Backoff Overview', bm25Rank: null, denseRank: 1 },
  { id: 'doc-d', label: 'Gateway FAQ', bm25Rank: 4, denseRank: 2 },
];

export function RrfFusionWidget() {
  const [k, setK] = useState(60);
  const [docs, setDocs] = useState<CandidateDoc[]>(INITIAL_DOCS);

  const cycleRank = (docId: string, field: 'bm25Rank' | 'denseRank') => {
    setDocs((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        const curr = d[field];
        const next = curr === null ? 1 : curr >= 5 ? null : curr + 1;
        return { ...d, [field]: next };
      })
    );
  };

  const scored = docs
    .map((d) => {
      const bm = d.bm25Rank ? 1 / (k + d.bm25Rank) : 0;
      const dn = d.denseRank ? 1 / (k + d.denseRank) : 0;
      return { ...d, score: bm + dn };
    })
    .sort((a, b) => b.score - a.score);

  const maxScore = Math.max(...scored.map((s) => s.score), 0.001);

  return (
    <div className="blog-widget" aria-label="Interactive Reciprocal Rank Fusion calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · RRF Score Fusion</span>
          <h3 className="blog-widget__title">Click retriever ranks to watch agreeing docs climb</h3>
        </div>
        <div className="blog-preset-row">
          {[20, 60, 100].map((val) => (
            <button
              key={val}
              type="button"
              className={`blog-preset-btn ${k === val ? 'is-active' : ''}`}
              onClick={() => setK(val)}
            >
              k={val}
            </button>
          ))}
        </div>
      </div>

      <div className="rrf-list">
        {scored.map((doc, idx) => (
          <div key={doc.id} className="rrf-row">
            <span className="rrf-rank">#{idx + 1}</span>
            <div className="rrf-info">
              <span className="rrf-label">{doc.label}</span>
              <div className="rrf-bar-track">
                <div className="rrf-bar-fill" style={{ width: `${(doc.score / maxScore) * 100}%` }} />
              </div>
            </div>
            <button
              type="button"
              className={`rrf-chip ${doc.bm25Rank ? 'is-amber' : ''}`}
              onClick={() => cycleRank(doc.id, 'bm25Rank')}
              title="Click to cycle BM25 rank"
            >
              BM25: {doc.bm25Rank ?? '—'}
            </button>
            <button
              type="button"
              className={`rrf-chip ${doc.denseRank ? 'is-sky' : ''}`}
              onClick={() => cycleRank(doc.id, 'denseRank')}
              title="Click to cycle Dense Vector rank"
            >
              Vec: {doc.denseRank ?? '—'}
            </button>
            <span className="rrf-score">{doc.score.toFixed(5)}</span>
          </div>
        ))}
      </div>

      <label className="blog-slider" style={{ marginTop: 12 }}>
        <span>Smoothing constant (k)</span>
        <strong>k = {k}</strong>
        <input type="range" min={10} max={100} step={5} value={k} onChange={(e) => setK(Number(e.target.value))} />
      </label>

      <div className="blog-widget__status is-neutral">
        <span>
          Formula: <code>Σ 1 / (k + rank)</code> — no score normalization required
        </span>
        <span>Docs appearing in both lists receive an additive boost</span>
      </div>
    </div>
  );
}
