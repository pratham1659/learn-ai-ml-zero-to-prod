import { Search, Shuffle } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { RAG_SAMPLE_PRESETS } from '../../data/ragSamples';
import { useRagPlayground } from '../../hooks/useRagPlayground';
import { projectSearch2D } from '../../utils/rag/projection2d';
import { Scatter2D } from './Scatter2D';

const TOP_MATCHES_LIMIT = 10;
const LINKED_PLOT_TOP_N = 5;

export function SemanticSearchView() {
  const {
    presetId,
    chunks,
    query,
    setQuery,
    queryVector,
    chunkVectors,
    similarities,
    engineMode,
    vectorsAreStale,
  } = useRagPlayground();

  const handleShuffleQuery = () => {
    const preset = RAG_SAMPLE_PRESETS.find((p) => p.id === presetId) ?? RAG_SAMPLE_PRESETS[0];
    const pool = preset.sampleQuestions.filter((q) => q !== query);
    const list = pool.length > 0 ? pool : preset.sampleQuestions;
    const picked = list[Math.floor(Math.random() * list.length)];
    if (picked) {
      setQuery(picked);
      setNotice(null);
      setSelectedIdx(null);
    }
  };

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  const topMatches = useMemo(() => similarities.slice(0, TOP_MATCHES_LIMIT), [similarities]);
  const linkedIndices = useMemo(
    () => similarities.slice(0, LINKED_PLOT_TOP_N).map((hit) => hit.index),
    [similarities]
  );

  const plotPoints = useMemo(() => {
    if (vectorsAreStale || queryVector.length === 0 || chunkVectors.length < 2) return [];
    return projectSearch2D(queryVector, chunkVectors, query, similarities);
  }, [vectorsAreStale, queryVector, chunkVectors, query, similarities]);

  const scrollMatchToCenter = (chunkIdx: number) => {
    const container = listRef.current;
    const card = cardRefs.current.get(chunkIdx);
    if (!container || !card) return;
    const cRect = container.getBoundingClientRect();
    const kRect = card.getBoundingClientRect();
    const targetTop =
      container.scrollTop +
      (kRect.top - cRect.top) -
      (container.clientHeight - kRect.height) / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  };

  const handlePointClick = (chunkIdx: number) => {
    const inTop = topMatches.some((m) => m.index === chunkIdx);
    if (!inTop) {
      setNotice(`Chunk ${chunkIdx + 1} is outside the top ${TOP_MATCHES_LIMIT} matches.`);
      return;
    }
    setNotice(null);
    setSelectedIdx(chunkIdx);
    scrollMatchToCenter(chunkIdx);
  };

  return (
    <div className="rag-panel">
      <div className="rag-search-bar">
        <Search size={15} color="var(--accent)" aria-hidden="true" />
        <input
          type="text"
          className="rag-search-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setNotice(null);
          }}
          placeholder="Type a question to match against your chunks..."
          aria-label="Semantic search query"
        />
        <button
          type="button"
          className="btn-secondary rag-reset-btn rag-shuffle-btn"
          onClick={handleShuffleQuery}
          title="Shuffle sample question"
          aria-label="Shuffle sample question"
        >
          <Shuffle size={13} aria-hidden="true" />
          <span>Shuffle</span>
        </button>
        <span className="rag-mono-badge">
          {engineMode === 'tfidf' ? 'TF-IDF cosine' : 'Arctic-Embed cosine'}
        </span>
      </div>

      {notice && <div className="rag-notice">{notice}</div>}

      <div className="rag-split-grid rag-split-grid--graph">
        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span>Top Matches</span>
            <span className="rag-mono-badge">
              Top {Math.min(topMatches.length, TOP_MATCHES_LIMIT)} of {chunks.length}
            </span>
          </div>

          <div ref={listRef} className="rag-chunks-scroll">
            {vectorsAreStale ? (
              <div className="rag-empty-inline">Waiting for updated Arctic-Embed vectors…</div>
            ) : !query.trim() ? (
              <div className="rag-empty-inline">Type a query above to rank chunks by cosine similarity.</div>
            ) : topMatches.length === 0 ? (
              <div className="rag-empty-inline">Create chunks in Text Splitting first.</div>
            ) : (
              topMatches.map((hit, rank) => {
                const chunk = chunks[hit.index];
                if (!chunk) return null;
                const pct = Math.max(0, Math.min(100, Math.round(hit.score * 100)));
                return (
                  <div
                    key={hit.index}
                    ref={(el) => {
                      if (el) cardRefs.current.set(hit.index, el);
                      else cardRefs.current.delete(hit.index);
                    }}
                    id={`rag-match-${hit.index}`}
                    className={`rag-match-card ${selectedIdx === hit.index ? 'is-hi' : ''}`}
                    onClick={() => {
                      setSelectedIdx(hit.index);
                      scrollMatchToCenter(hit.index);
                    }}
                  >
                    <div className="rag-chunk-card__meta">
                      <strong>
                        #{rank + 1} · Chunk {hit.index + 1}
                      </strong>
                      <span className="rag-score-pill">cos {hit.score.toFixed(3)}</span>
                    </div>
                    <div className="rag-score-track" aria-hidden="true">
                      <div className="rag-score-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="rag-chunk-card__text">{chunk.text}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span>Query ↔ Chunks Map (UMAP)</span>
            <span className="rag-mono-badge">top 5 linked</span>
          </div>
          <Scatter2D
            points={plotPoints}
            linkedChunkIndices={linkedIndices}
            highlightedChunkIndex={selectedIdx}
            onPointClick={handlePointClick}
            emptyMessage={
              vectorsAreStale
                ? 'Embedding chunks and query in Web Worker…'
                : 'Enter a query with at least 2 chunks to view the search map.'
            }
          />
          <p className="rag-plot-note">
            Orange diamond = your query. Dashed lines connect it to the 5 highest cosine matches.
          </p>
        </div>
      </div>
    </div>
  );
}
