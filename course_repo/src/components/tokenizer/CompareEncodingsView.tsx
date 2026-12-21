import { Lightbulb, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { OPEN_SOURCE_TOKENIZER_REFS, TOKENIZER_PRESETS } from '../../data/tokenizerCatalog';
import { useTokenizerPlayground } from '../../hooks/useTokenizerPlayground';

export function CompareEncodingsView() {
  const { inputText, setInputText, compareItems, triggerCompareLoad } =
    useTokenizerPlayground();

  useEffect(() => {
    triggerCompareLoad();
  }, [triggerCompareLoad]);

  const maxCount = Math.max(1, ...compareItems.map((i) => i.count));
  const baseline = compareItems.find((i) => i.encoding === 'r50k_base')?.count ?? 0;

  return (
    <div className="rag-panel tokz-panel-enter">
      {/* Input switcher */}
      <div className="tokz-preset-row">
        <span className="tokz-preset-label">Test input:</span>
        <div className="tokz-preset-pills">
          {TOKENIZER_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`tokz-preset-pill ${inputText === preset.text ? 'is-active' : ''}`}
              onClick={() => setInputText(preset.text)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rag-split-note" role="note">
        <Lightbulb size={13} className="rag-split-note__icon" aria-hidden="true" />
        <span>
          Newer encodings double the merge vocabulary — <strong>o200k_base</strong> (~200k) packs
          JSON, Python, and non-English scripts into fewer tokens than <strong>cl100k_base</strong>{' '}
          (~100k) and <strong>r50k_base</strong> (~50k), cutting both latency and API cost.
        </span>
      </div>

      {/* Animated Horizontal Bar Comparison */}
      <div className="rag-pane-card">
        <div className="rag-pane-card__head">
          <span className="rag-pane-card__title-group">
            <span>OpenAI BPE Encodings Side-by-Side</span>
            <span className="rag-pane-card__hint">{inputText.length} characters</span>
          </span>
          <span className="rag-mono-badge">live counts</span>
        </div>

        <div className="tokz-compare-list">
          {compareItems.map((item, idx) => {
            const pct = (item.count / maxCount) * 100;
            const deltaPct =
              baseline > 0 && item.encoding !== 'r50k_base'
                ? Math.round(((item.count - baseline) / baseline) * 100)
                : null;
            const barTone =
              idx === 0 ? 'is-coral' : idx === 1 ? 'is-teal' : idx === 2 ? 'is-amber' : 'is-stone';

            return (
              <div key={item.encoding} className="tokz-compare-row">
                <div className="tokz-compare-row__meta">
                  <div>
                    <strong className="tokz-compare-name">{item.label}</strong>
                    <span className="tokz-compare-used"> · {item.usedBy}</span>
                  </div>
                  <div className="tokz-compare-nums">
                    {item.status === 'loading' && (
                      <Loader2 size={12} className="tokz-spin" aria-label="Loading encoding" />
                    )}
                    <span className="tokz-compare-pill">
                      {item.source === 'exact' ? 'exact' : 'approx'}
                    </span>
                    <span className="tokz-compare-cpt">
                      {item.charsPerToken > 0 ? `${item.charsPerToken.toFixed(2)} ch/tok` : '—'}
                    </span>
                    <strong className="tokz-compare-count">{item.count} tok</strong>
                    {deltaPct !== null && (
                      <span
                        className={`tokz-delta ${deltaPct < 0 ? 'is-good' : deltaPct > 0 ? 'is-bad' : ''}`}
                      >
                        {deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`}
                      </span>
                    )}
                  </div>
                </div>

                <div className="tokz-bar-track">
                  <div
                    className={`tokz-bar-fill ${barTone}`}
                    style={{ width: `${Math.max(4, pct)}%` }}
                  />
                </div>

                <div className="tokz-mini-preview" aria-label={`${item.label} sample tokens`}>
                  {item.segments.slice(0, 24).map((seg, sIdx) => (
                    <span key={sIdx} className={`tokz-mini-seg c-${sIdx % 6}`}>
                      {seg.text.replaceAll(' ', '⋅').replaceAll('\n', '↵')}
                    </span>
                  ))}
                  {item.segments.length > 24 && (
                    <span className="tokz-mini-more">+{item.segments.length - 24} more</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Open-Source Tokenizers Reference (from tiktokenizer.vercel.app) */}
      <div className="rag-pane-card">
        <div className="rag-pane-card__head">
          <span className="rag-pane-card__title-group">
            <span>Open-Source Tokenizers Reference</span>
            <span className="rag-pane-card__hint">Also supported in tiktokenizer</span>
          </span>
          <span className="rag-mono-badge">read-only guide</span>
        </div>

        <div className="tokz-ref-wrap">
          <table className="tokz-ref-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Tokenizer Family</th>
                <th>Vocab</th>
                <th>Why it matters</th>
              </tr>
            </thead>
            <tbody>
              {OPEN_SOURCE_TOKENIZER_REFS.map((row) => (
                <tr key={row.model}>
                  <td>
                    <code>{row.model}</code>
                  </td>
                  <td>{row.family}</td>
                  <td>{row.vocabApprox}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
