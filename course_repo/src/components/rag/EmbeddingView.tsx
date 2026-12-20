import { Cpu, Download, Loader2, Zap } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useRagPlayground } from '../../hooks/useRagPlayground';
import { projectChunks2D } from '../../utils/rag/projection2d';
import { Scatter2D } from './Scatter2D';

export function EmbeddingView() {
  const {
    chunks,
    engineMode,
    setEngineMode,
    arcticStatus,
    arcticError,
    arcticFiles,
    arcticEmbedProgress,
    loadArcticModel,
    chunkVectors,
    vectorDimensions,
    tfidfVocab,
    vectorsAreStale,
  } = useRagPlayground();

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const scrollChunkToCenter = (idx: number) => {
    const container = listRef.current;
    const card = cardRefs.current.get(idx);
    if (!container || !card) return;
    const cRect = container.getBoundingClientRect();
    const kRect = card.getBoundingClientRect();
    const targetTop =
      container.scrollTop +
      (kRect.top - cRect.top) -
      (container.clientHeight - kRect.height) / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  };

  const handlePointClick = (idx: number) => {
    setSelectedIdx(idx);
    scrollChunkToCenter(idx);
  };

  const plotPoints = useMemo(() => {
    if (chunkVectors.length < 3 || vectorsAreStale) return [];
    return projectChunks2D(chunkVectors);
  }, [chunkVectors, vectorsAreStale]);

  return (
    <div className="rag-panel">
      {/* Engine Selector */}
      <div className="rag-controls-grid">
        <div className="rag-field">
          <span className="rag-field__label">Embedding Engine</span>
          <div className="rag-chip-row">
            <button
              type="button"
              className={`rag-pill-btn ${engineMode === 'tfidf' ? 'is-active' : ''}`}
              onClick={() => setEngineMode('tfidf')}
            >
              <Zap size={13} /> Local TF-IDF (instant)
            </button>
            <button
              type="button"
              className={`rag-pill-btn ${engineMode === 'arctic-embed' ? 'is-active' : ''}`}
              onClick={() => setEngineMode('arctic-embed')}
            >
              <Cpu size={13} /> Arctic-Embed XS (Web Worker)
            </button>
          </div>
          <span className="rag-field__hint">
            {engineMode === 'tfidf'
              ? `Instant sparse TF-IDF vectors (${vectorDimensions} dims) — cards show each chunk's top non-zero term weights.`
              : 'Real dense neural embeddings via Snowflake/snowflake-arctic-embed-xs (~25 MB one-time browser download).'}
          </span>
        </div>

        <div className="rag-field rag-stats-strip">
          <div className="rag-stat-box">
            <span className="rag-stat-box__k">Chunks</span>
            <span className="rag-stat-box__v">{chunks.length}</span>
          </div>
          <div className="rag-stat-box">
            <span className="rag-stat-box__k">Dimensions</span>
            <span className="rag-stat-box__v">{vectorDimensions || '—'}</span>
          </div>
          <div className="rag-stat-box">
            <span className="rag-stat-box__k">Status</span>
            <span className="rag-stat-box__v">
              {engineMode === 'tfidf'
                ? 'Ready'
                : arcticStatus === 'loading'
                  ? 'Loading…'
                  : arcticStatus === 'embedding'
                    ? 'Embedding…'
                    : arcticStatus === 'error'
                      ? 'Error'
                      : vectorsAreStale
                        ? 'Updating…'
                        : 'Ready'}
            </span>
          </div>
        </div>
      </div>

      {/* Arctic-Embed Loader / Progress */}
      {engineMode === 'arctic-embed' && (arcticStatus === 'loading' || arcticStatus === 'embedding' || arcticStatus === 'error' || arcticStatus === 'idle') && (
        <div className={`rag-status-card ${arcticStatus === 'error' ? 'is-err' : ''}`}>
          <div className="rag-status-card__head">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              {arcticStatus === 'loading' || arcticStatus === 'embedding' ? (
                <Loader2 size={14} className="rag-spin" />
              ) : (
                <Download size={14} />
              )}
              {arcticStatus === 'loading'
                ? 'Downloading Snowflake/snowflake-arctic-embed-xs into browser Cache Storage…'
                : arcticStatus === 'embedding'
                  ? arcticEmbedProgress
                    ? `Computing neural embeddings (${arcticEmbedProgress.completed}/${arcticEmbedProgress.total} chunks · ${Math.round(
                        (arcticEmbedProgress.completed / Math.max(1, arcticEmbedProgress.total)) * 100
                      )}%)…`
                    : 'Computing neural embeddings for current chunks…'
                  : arcticStatus === 'error'
                    ? `Model error: ${arcticError}`
                    : 'Click below to load the in-browser embedding model.'}
            </span>
            {arcticStatus === 'error' && (
              <button type="button" className="btn-secondary rag-reset-btn" onClick={loadArcticModel}>
                Retry
              </button>
            )}
          </div>
          {arcticStatus === 'embedding' && arcticEmbedProgress && (
            <div className="rag-file-bar">
              <span className="rag-file-bar__name">Batch progress (4 chunks/batch)</span>
              <div className="rag-file-bar__track">
                <div
                  className="rag-file-bar__fill"
                  style={{
                    width: `${Math.round(
                      (arcticEmbedProgress.completed / Math.max(1, arcticEmbedProgress.total)) * 100
                    )}%`,
                  }}
                />
              </div>
              <span className="rag-mono-val">
                {Math.round(
                  (arcticEmbedProgress.completed / Math.max(1, arcticEmbedProgress.total)) * 100
                )}
                %
              </span>
            </div>
          )}
          {arcticFiles.length > 0 && arcticStatus === 'loading' && (
            <div className="rag-file-bars">
              {arcticFiles.slice(0, 4).map((f) => (
                <div key={f.file} className="rag-file-bar">
                  <span className="rag-file-bar__name">{f.file}</span>
                  <div className="rag-file-bar__track">
                    <div className="rag-file-bar__fill" style={{ width: `${f.progress}%` }} />
                  </div>
                  <span className="rag-mono-val">{f.progress}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Dual Pane: Vector List <-> Bigger UMAP 2D Map */}
      <div className="rag-split-grid rag-split-grid--graph">
        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span>Chunk Vectors</span>
            <span className="rag-mono-badge">{vectorsAreStale ? 'stale · waiting' : `${chunkVectors.length} vectors`}</span>
          </div>
          <div ref={listRef} className="rag-chunks-scroll">
            {chunks.length === 0 ? (
              <div className="rag-empty-inline">Split a document in Text Splitting first.</div>
            ) : (
              chunks.map((chunk, idx) => {
                const vec = chunkVectors[idx];
                let dimLabel = 'pending';
                let preview = 'waiting for vectors…';
                if (vec) {
                  if (engineMode === 'tfidf') {
                    const nonZero = vec
                      .map((val, d) => ({ val, term: tfidfVocab[d] ?? `d${d}` }))
                      .filter((item) => item.val > 0)
                      .sort((a, b) => b.val - a.val);
                    dimLabel = `${nonZero.length}/${vec.length} active`;
                    preview =
                      nonZero.length > 0
                        ? nonZero
                            .map((item) => `${item.term}: ${item.val.toFixed(3)}`)
                            .join(', ')
                        : '[all zero — no vocab terms matched]';
                  } else {
                    dimLabel = `${vec.length} dense dims`;
                    preview = `[${vec.map((v) => v.toFixed(3)).join(', ')}]`;
                  }
                }
                return (
                  <button
                    key={chunk.index}
                    ref={(el) => {
                      if (el) cardRefs.current.set(idx, el);
                      else cardRefs.current.delete(idx);
                    }}
                    type="button"
                    className={`rag-vec-card ${selectedIdx === idx ? 'is-hi' : ''}`}
                    onClick={() => {
                      const next = selectedIdx === idx ? null : idx;
                      setSelectedIdx(next);
                      if (next !== null) scrollChunkToCenter(next);
                    }}
                  >
                    <div className="rag-chunk-card__meta">
                      <strong>Chunk {idx + 1}</strong>
                      <span>{dimLabel}</span>
                    </div>
                    <p className="rag-vec-snippet">{chunk.text.slice(0, 90)}{chunk.text.length > 90 ? '…' : ''}</p>
                    <code className="rag-vec-preview">{preview}</code>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span>2D Vector Space (UMAP)</span>
            <span className="rag-mono-badge">n_components=2</span>
          </div>
          <Scatter2D
            points={plotPoints}
            highlightedChunkIndex={selectedIdx}
            onPointClick={handlePointClick}
            emptyMessage={
              vectorsAreStale
                ? 'Computing fresh vectors in the browser…'
                : 'Need at least 3 chunks to project a 2D UMAP map.'
            }
          />
          <p className="rag-plot-note">
            Click any point (C1, C2, …) to highlight its chunk vector card. Nearby points share more meaning.
          </p>
        </div>
      </div>
    </div>
  );
}
