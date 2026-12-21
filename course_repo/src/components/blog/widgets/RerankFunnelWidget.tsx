import { useState } from 'react';

export function RerankFunnelWidget() {
  const [chunkSize, setChunkSize] = useState(512);
  const [candidateK, setCandidateK] = useState(30);
  const [finalK, setFinalK] = useState(5);

  const clampedFinal = Math.min(finalK, candidateK);
  const contextTokens = clampedFinal * chunkSize;
  const rerankPairs = candidateK;

  return (
    <div className="blog-widget" aria-label="Interactive chunk size and top-K rerank funnel">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Two-Stage Retrieval Funnel</span>
          <h3 className="blog-widget__title">Balance candidate coverage against rerank cost & prompt tokens</h3>
        </div>
        <div className="blog-preset-row">
          {[256, 512, 1024].map((sz) => (
            <button
              key={sz}
              type="button"
              className={`blog-preset-btn ${chunkSize === sz ? 'is-active' : ''}`}
              onClick={() => setChunkSize(sz)}
            >
              {sz} tok
            </button>
          ))}
        </div>
      </div>

      <div className="funnel-visual">
        <div className="funnel-step" style={{ width: '100%' }}>
          <span>Corpus Index</span>
          <strong>Bi-encoder fast search</strong>
        </div>
        <div className="funnel-step is-mid" style={{ width: `${Math.max(46, Math.min(92, 42 + candidateK))}%` }}>
          <span>Candidate K = {candidateK}</span>
          <strong>{rerankPairs} cross-encoder pairs</strong>
        </div>
        <div className="funnel-step is-end" style={{ width: `${Math.max(30, Math.min(72, 24 + clampedFinal * 4))}%` }}>
          <span>Final K = {clampedFinal}</span>
          <strong>{contextTokens.toLocaleString()} ctx tokens</strong>
        </div>
      </div>

      <div className="blog-sliders-grid" style={{ marginTop: 14 }}>
        <label className="blog-slider">
          <span>First-stage candidate K</span>
          <strong>{candidateK}</strong>
          <input type="range" min={10} max={50} step={5} value={candidateK} onChange={(e) => setCandidateK(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Final context K (after rerank)</span>
          <strong>{clampedFinal}</strong>
          <input type="range" min={1} max={12} step={1} value={clampedFinal} onChange={(e) => setFinalK(Number(e.target.value))} />
        </label>
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          LLM context cost: <strong>{contextTokens.toLocaleString()} tokens</strong> ({clampedFinal} × {chunkSize})
        </span>
        <span>Reranking cannot recover passages missed in the top {candidateK}</span>
      </div>
    </div>
  );
}
