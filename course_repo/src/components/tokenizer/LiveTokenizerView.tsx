import { Lightbulb, RotateCcw } from 'lucide-react';
import { MODEL_BY_ID, TOKENIZER_PRESETS } from '../../data/tokenizerCatalog';
import { useTokenizerPlayground } from '../../hooks/useTokenizerPlayground';
import { utf8ByteLength } from '../../utils/tokenizer/tiktokenEngine';
import { TokenDisplayPane } from './TokenDisplayPane';

export function LiveTokenizerView() {
  const {
    modelId,
    inputText,
    setInputText,
    showWhitespace,
    setShowWhitespace,
    result,
    hoveredIdx,
    setHoveredIdx,
  } = useTokenizerPlayground();

  const spec = MODEL_BY_ID[modelId];
  const charCount = inputText.length;
  const byteCount = utf8ByteLength(inputText);
  const charsPerTok = result.count > 0 ? (charCount / result.count).toFixed(2) : '—';
  const estPer1kCalls =
    spec.inputPricePer1M !== undefined && result.count > 0
      ? ((result.count * 1000 * spec.inputPricePer1M) / 1_000_000).toFixed(4)
      : null;

  return (
    <div className="rag-panel tokz-panel-enter">
      {/* Sample presets row */}
      <div className="tokz-preset-row">
        <span className="tokz-preset-label">Samples:</span>
        <div className="tokz-preset-pills">
          {TOKENIZER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`tokz-preset-pill ${inputText === preset.text ? 'is-active' : ''}`}
              onClick={() => {
                setHoveredIdx(null);
                setInputText(preset.text);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn-secondary tokz-clear-btn"
          onClick={() => {
            setHoveredIdx(null);
            setInputText('');
          }}
        >
          <RotateCcw size={12} /> Clear
        </button>
      </div>

      {/* Metrics Strip */}
      <div className="tokz-stats-grid">
        <div className="tokz-stat-card is-primary">
          <span className="tokz-stat-card__label">Token Count</span>
          <strong className="tokz-stat-card__val">{result.count}</strong>
        </div>
        <div className="tokz-stat-card">
          <span className="tokz-stat-card__label">Characters</span>
          <strong className="tokz-stat-card__val">{charCount}</strong>
        </div>
        <div className="tokz-stat-card">
          <span className="tokz-stat-card__label">Chars / Token</span>
          <strong className="tokz-stat-card__val">{charsPerTok}</strong>
        </div>
        <div className="tokz-stat-card">
          <span className="tokz-stat-card__label">
            {estPer1kCalls !== null ? 'Cost / 1k Calls' : 'UTF-8 Bytes'}
          </span>
          <strong className="tokz-stat-card__val">
            {estPer1kCalls !== null ? `$${estPer1kCalls}` : byteCount}
          </strong>
        </div>
      </div>

      {/* Quick tip */}
      <div className="rag-split-note" role="note">
        <Lightbulb size={13} className="rag-split-note__icon" aria-hidden="true" />
        <span>
          <strong>{spec.label}</strong> ({spec.encoding} · {spec.vocabSize} vocab) — {spec.note}{' '}
          Hover any token or integer ID to link them; toggle <strong>Whitespace</strong> to reveal{' '}
          <code>⋅</code> spaces and <code>↵</code> newlines.
        </span>
      </div>

      {/* Dual Pane: Input Text <-> Colored Tokens + Raw IDs */}
      <div className="tokz-dual-grid">
        <div className="rag-pane-card tokz-input-card">
          <div className="rag-pane-card__head">
            <span className="rag-pane-card__title-group">
              <span>Input Text</span>
              <span className="rag-pane-card__hint">Edits tokenize live</span>
            </span>
            <span className="rag-mono-badge">{byteCount} bytes</span>
          </div>
          <textarea
            className="tokz-input-area"
            value={inputText}
            onChange={(e) => {
              setHoveredIdx(null);
              setInputText(e.target.value);
            }}
            placeholder="Type or paste text, JSON, code, or emojis here..."
            spellCheck={false}
          />
          <div className="tokz-input-foot">
            <span>
              Rule of thumb: <strong>1 token ≈ 4 English chars</strong> (~0.75 words).
            </span>
            <span>Code &amp; non-English scripts use more tokens.</span>
          </div>
        </div>

        <TokenDisplayPane
          result={result}
          showWhitespace={showWhitespace}
          onToggleWhitespace={() => setShowWhitespace(!showWhitespace)}
          hoveredIdx={hoveredIdx}
          onHoverIdx={setHoveredIdx}
        />
      </div>
    </div>
  );
}
