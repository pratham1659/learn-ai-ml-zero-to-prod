import { Lightbulb, Plus, RotateCcw, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { RAG_SAMPLE_PRESETS } from '../../data/ragSamples';
import { useRagPlayground } from '../../hooks/useRagPlayground';
import type { SplitStrategy } from '../../types/rag';
import { createCustomSeparator, FIXED_SEPARATOR_PRESETS } from '../../utils/rag/separators';

const STRATEGIES: { key: SplitStrategy; label: string; desc: string }[] = [
  {
    key: 'character',
    label: 'Fixed Character',
    desc: 'Cuts at a single separator (default: every N chars, even mid-word).',
  },
  {
    key: 'recursive-character',
    label: 'Recursive Character',
    desc: 'Tries separators in order so chunks break cleanly at paragraphs and lines.',
  },
  {
    key: 'parent-child',
    label: 'Parent-Child',
    desc: 'Indexes small child chunks for precision search, answers with larger parent context.',
  },
];

const CHUNK_TONES = ['coral', 'sky', 'sage', 'amber', 'lavender', 'mint'] as const;

export function TextSplittingView() {
  const {
    presetId,
    selectPreset,
    sourceText,
    setSourceText,
    strategy,
    setStrategy,
    chunkSize,
    setChunkSize,
    overlap,
    setOverlap,
    parentChunkSize,
    setParentChunkSize,
    fixedSeparator,
    setFixedSeparator,
    resetFixedSeparator,
    recursiveSeparators,
    addRecursiveSeparator,
    removeRecursiveSeparator,
    resetRecursiveSeparators,
    chunks,
    hoveredChunkIndex,
    setHoveredChunkIndex,
  } = useRagPlayground();

  const [customSepInput, setCustomSepInput] = useState('');
  const sourceScrollRef = useRef<HTMLDivElement>(null);
  const activeMarkRef = useRef<HTMLElement>(null);
  const isFixed = strategy === 'character';

  const handleAddCustomSep = () => {
    if (!customSepInput) return;
    const sep = createCustomSeparator(customSepInput);
    if (isFixed) setFixedSeparator(sep);
    else addRecursiveSeparator(sep);
    setCustomSepInput('');
  };

  const handleSepKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    handleAddCustomSep();
  };

  // Group chunks by parentId when in parent-child strategy
  const parentGroups = useMemo(() => {
    if (strategy !== 'parent-child') return null;
    const map = new Map<number, { parentId: number; parentText: string; children: typeof chunks }>();
    for (const chunk of chunks) {
      const pid = chunk.parentId ?? 0;
      const existing = map.get(pid);
      if (existing) existing.children.push(chunk);
      else map.set(pid, { parentId: pid, parentText: chunk.parentText ?? '', children: [chunk] });
    }
    return Array.from(map.values());
  }, [chunks, strategy]);

  const activeChunk = hoveredChunkIndex !== null ? chunks[hoveredChunkIndex] : null;
  const activeTone = activeChunk ? CHUNK_TONES[activeChunk.index % CHUNK_TONES.length] : 'coral';

  // Auto-scroll only the internal Source Document pane to center the hovered chunk
  useEffect(() => {
    const container = sourceScrollRef.current;
    const mark = activeMarkRef.current;
    if (!activeChunk || !container || !mark) return;
    const cRect = container.getBoundingClientRect();
    const mRect = mark.getBoundingClientRect();
    const targetTop =
      container.scrollTop +
      (mRect.top - cRect.top) -
      (container.clientHeight - Math.min(mRect.height, container.clientHeight)) / 2;
    container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activeChunk?.index]);

  const highlightedParts = useMemo(() => {
    if (!activeChunk) return null;
    const start = Math.max(0, Math.min(sourceText.length, activeChunk.startIndex));
    const end = Math.max(start, Math.min(sourceText.length, activeChunk.endIndex));
    const overlapLen =
      activeChunk.overlapText && end - start >= activeChunk.overlapText.length
        ? activeChunk.overlapText.length
        : 0;

    return {
      before: sourceText.slice(0, start),
      overlap: overlapLen > 0 ? sourceText.slice(start, start + overlapLen) : '',
      main: sourceText.slice(start + overlapLen, end),
      after: sourceText.slice(end),
    };
  }, [activeChunk, sourceText]);

  const fixedOptions = FIXED_SEPARATOR_PRESETS.some((p) => p.char === fixedSeparator.char)
    ? FIXED_SEPARATOR_PRESETS
    : [...FIXED_SEPARATOR_PRESETS, fixedSeparator];

  return (
    <div className="rag-panel">
      {/* Sample Preset Picker + Strategy Selector */}
      <div className="rag-controls-grid">
        <div className="rag-field">
          <span className="rag-field__label">Sample Document</span>
          <div className="rag-chip-row">
            {RAG_SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`rag-pill-btn ${presetId === preset.id ? 'is-active' : ''}`}
                onClick={() => selectPreset(preset.id)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rag-field">
          <div className="rag-field__head-row">
            <span className="rag-field__label">Strategy</span>
            <span className="rag-field__hint rag-field__hint--inline">
              {STRATEGIES.find((s) => s.key === strategy)?.desc}
            </span>
          </div>
          <div className="rag-chip-row">
            {STRATEGIES.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`rag-pill-btn ${strategy === item.key ? 'is-active' : ''}`}
                onClick={() => setStrategy(item.key)}
                title={item.desc}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Single Compact Toolbar: Chunk Sizes + Separators */}
      <div className="rag-sep-bar">
        <div className="rag-compact-bar">
          <div className="rag-compact-nums">
            {strategy === 'parent-child' && (
              <label className="rag-inline-num">
                <span>Parent size</span>
                <input
                  type="number"
                  min={100}
                  max={4000}
                  step={20}
                  value={parentChunkSize}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isFinite(val) && val >= 0) setParentChunkSize(val);
                  }}
                  onBlur={() => setParentChunkSize(Math.max(100, Math.min(4000, parentChunkSize || 720)))}
                />
              </label>
            )}

            <label className="rag-inline-num">
              <span>Chunk size</span>
              <input
                type="number"
                min={20}
                max={2000}
                step={20}
                value={chunkSize}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val) && val >= 0) {
                    setChunkSize(val);
                    if (val > 0 && overlap >= val) setOverlap(Math.max(0, val - 10));
                  }
                }}
                onBlur={() => {
                  const clamped = Math.max(20, Math.min(2000, chunkSize || 320));
                  setChunkSize(clamped);
                  if (overlap >= clamped) setOverlap(Math.max(0, clamped - 10));
                }}
              />
            </label>

            <label className="rag-inline-num">
              <span>Chunk overlap</span>
              <input
                type="number"
                min={0}
                max={Math.max(0, chunkSize - 1)}
                step={10}
                value={overlap}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val) && val >= 0) setOverlap(val);
                }}
                onBlur={() => setOverlap(Math.max(0, Math.min(overlap || 0, Math.max(0, chunkSize - 1))))}
              />
            </label>
          </div>

          <div className="rag-sep-inline-row">
            <span className="rag-field__label rag-sep-inline-label">
              {isFixed ? 'Sep' : 'Separators'}
            </span>
            <div className="rag-sep-list">
              {isFixed
                ? fixedOptions.map((sep) => (
                    <button
                      key={sep.id}
                      type="button"
                      className={`rag-sep-chip tone-${sep.tone ?? 'stone'} ${
                        fixedSeparator.char === sep.char ? 'is-selected' : ''
                      }`}
                      onClick={() => setFixedSeparator(sep)}
                    >
                      {sep.display}
                    </button>
                  ))
                : recursiveSeparators.map((sep) => (
                    <span key={sep.id} className={`rag-sep-chip tone-${sep.tone ?? 'stone'} is-selected`}>
                      <span>{sep.display}</span>
                      {recursiveSeparators.length > 1 && (
                        <button
                          type="button"
                          className="rag-sep-rm"
                          onClick={() => removeRecursiveSeparator(sep.char)}
                          aria-label={`Remove separator ${sep.display}`}
                        >
                          <X size={10} />
                        </button>
                      )}
                    </span>
                  ))}

              <div className="rag-sep-add">
                <input
                  type="text"
                  className="rag-sep-input"
                  placeholder="\\n, ;, ."
                  value={customSepInput}
                  onChange={(e) => setCustomSepInput(e.target.value)}
                  onKeyDown={handleSepKeyDown}
                  aria-label="Custom separator"
                />
                <button
                  type="button"
                  className="btn-icon rag-mini-btn"
                  onClick={handleAddCustomSep}
                  title="Add custom separator"
                  aria-label="Add custom separator"
                >
                  <Plus size={12} />
                </button>
              </div>

              <button
                type="button"
                className="btn-icon rag-mini-btn"
                onClick={isFixed ? resetFixedSeparator : resetRecursiveSeparators}
                title="Reset separators"
                aria-label="Reset separators"
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>

          <span className="rag-field__hint rag-chars-inline">
            Chars: <code>\n\n</code> paragraph · <code>\n</code> newline · <code>\t</code> tab ·{' '}
            <code>␣</code> space. Priority is left-to-right.
          </span>
        </div>
      </div>

      {/* Compact Text Splitting Note (inside playground, above Source Document) */}
      <div className="rag-split-note" role="note">
        <Lightbulb size={14} className="rag-split-note__icon" aria-hidden="true" />
        <div className="rag-split-note__body">
          <div className="rag-split-note__head">
            <strong>Text Splitting</strong>
            <span>See how a document is cut into chunks that still make sense.</span>
            <span className="rag-split-note__foot">
              Some chunks may go over the size limit when text can&apos;t be cut cleanly.
            </span>
          </div>
          <ul className="rag-split-note__list">
            <li><strong>Fixed Character:</strong> Cuts at one separator you pick. Default: every N characters, even mid-word.</li>
            <li><strong>Recursive Character:</strong> Tries each separator in order, so chunks break at natural spots. Best default.</li>
            <li><strong>Parent-Child:</strong> Searches small chunks for precision, then answers with their larger parent for context.</li>
          </ul>
        </div>
      </div>

      {/* Dual Pane: Source Document <-> Generated Chunks (matching height) */}
      <div className="rag-split-grid">
        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span>Source Document</span>
            <span className="rag-mono-badge">
              {activeChunk
                ? `Chunk ${activeChunk.index + 1} · [${activeChunk.startIndex}–${activeChunk.endIndex}]`
                : `${sourceText.length} chars`}
            </span>
          </div>
          <div ref={sourceScrollRef} className="rag-source-scroll">
            <div className="rag-source-stack">
              <div className="rag-src-layer rag-src-backdrop" aria-hidden="true">
                {highlightedParts ? (
                  <>
                    <span>{highlightedParts.before}</span>
                    <mark ref={activeMarkRef} className={`rag-src-mark tone-${activeTone}`}>
                      <span className="rag-src-badge">C{activeChunk!.index + 1}</span>
                      {highlightedParts.overlap && (
                        <mark className="rag-src-overlap">{highlightedParts.overlap}</mark>
                      )}
                      {highlightedParts.main}
                    </mark>
                    <span>{highlightedParts.after}</span>
                    {sourceText.endsWith('\n') ? '\n' : ''}
                  </>
                ) : (
                  <>
                    {sourceText}
                    {sourceText.endsWith('\n') ? '\n' : ''}
                  </>
                )}
              </div>
              <textarea
                className="rag-src-layer rag-src-textarea"
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Paste documentation, runbooks, or notes here..."
                aria-label="Source document text"
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span className="rag-pane-card__title-group">
              <span>Generated Chunks</span>
              <span className="rag-pane-card__hint">Hover a chunk to find it in your text.</span>
            </span>
            <span className="rag-mono-badge">
              {chunks.length} chunk{chunks.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="rag-chunks-scroll">
            {chunks.length === 0 ? (
              <div className="rag-empty-inline">Enter some text on the left to generate chunks.</div>
            ) : parentGroups ? (
              parentGroups.map((group) => (
                <div key={group.parentId} className="rag-parent-group">
                  <div className="rag-parent-group__head">
                    <span>Parent #{group.parentId + 1}</span>
                    <span className="rag-mono-val">
                      {group.children.length} child · {group.parentText.length} chars
                    </span>
                  </div>
                  <div className="rag-parent-group__children">
                    {group.children.map((chunk) => {
                      const tone = CHUNK_TONES[chunk.index % CHUNK_TONES.length];
                      const isHi = hoveredChunkIndex === chunk.index;
                      return (
                        <div
                          key={chunk.index}
                          className={`rag-chunk-card tone-${tone} ${isHi ? 'is-hi' : ''}`}
                          onMouseEnter={() => setHoveredChunkIndex(chunk.index)}
                          onMouseLeave={() => setHoveredChunkIndex(null)}
                        >
                          <div className="rag-chunk-card__meta">
                            <strong>Chunk {chunk.index + 1}</strong>
                            <span>{chunk.text.length} chars</span>
                          </div>
                          {chunk.overlapText && (
                            <span className="rag-overlap-tag">overlap: {chunk.overlapText.length} chars</span>
                          )}
                          <p className="rag-chunk-card__text">{chunk.text}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              chunks.map((chunk) => {
                const tone = CHUNK_TONES[chunk.index % CHUNK_TONES.length];
                const isHi = hoveredChunkIndex === chunk.index;
                return (
                  <div
                    key={chunk.index}
                    className={`rag-chunk-card tone-${tone} ${isHi ? 'is-hi' : ''}`}
                    onMouseEnter={() => setHoveredChunkIndex(chunk.index)}
                    onMouseLeave={() => setHoveredChunkIndex(null)}
                  >
                    <div className="rag-chunk-card__meta">
                      <strong>Chunk {chunk.index + 1}</strong>
                      <span>
                        {chunk.text.length} chars · [{chunk.startIndex}–{chunk.endIndex}]
                      </span>
                    </div>
                    {chunk.overlapText && (
                      <span className="rag-overlap-tag">overlap: “{chunk.overlapText.slice(0, 32)}”</span>
                    )}
                    <p className="rag-chunk-card__text">{chunk.text}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
