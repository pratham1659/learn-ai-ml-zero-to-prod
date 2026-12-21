import { useState } from 'react';

const TOKENS = ['API', 'gateway', 'dropped', 'the', 'request'];

// Illustrative raw similarity logits (row attends to col)
const RAW_SCORES = [
  [2.1, 1.4, 0.5, 0.1, 0.9],
  [1.7, 2.2, 1.1, 0.2, 1.3],
  [0.9, 1.5, 2.0, 0.4, 1.9],
  [0.2, 0.4, 0.7, 1.5, 1.6],
  [1.2, 1.4, 1.8, 0.8, 2.2],
];

function softmaxRow(scores: number[], rowIdx: number, causal: boolean): number[] {
  const masked = scores.map((val, colIdx) => (causal && colIdx > rowIdx ? -Infinity : val));
  const maxVal = Math.max(...masked.filter((v) => Number.isFinite(v)));
  const exps = masked.map((v) => (Number.isFinite(v) ? Math.exp(v - maxVal) : 0));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => (sum > 0 ? e / sum : 0));
}

export function SelfAttentionWidget() {
  const [causal, setCausal] = useState(true);
  const [selectedRow, setSelectedRow] = useState(2);

  const weights = RAW_SCORES.map((row, r) => softmaxRow(row, r, causal));
  const activeWeights = weights[selectedRow];

  return (
    <div className="blog-widget" aria-label="Interactive self-attention heatmap">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Self-Attention Weights</span>
          <h3 className="blog-widget__title">Click a token row or toggle the causal mask</h3>
        </div>
        <button
          type="button"
          className={`blog-preset-btn ${causal ? 'is-active' : ''}`}
          onClick={() => setCausal((c) => !c)}
        >
          {causal ? 'Causal mask: ON' : 'Causal mask: OFF (bidirectional)'}
        </button>
      </div>

      <div className="attn-grid-wrap">
        <div className="attn-grid" role="grid" aria-label="Attention weights matrix">
          <div className="attn-corner" />
          {TOKENS.map((tok) => (
            <div key={`h-${tok}`} className="attn-col-head">
              {tok}
            </div>
          ))}

          {TOKENS.map((rowTok, rIdx) => (
            <div key={`row-${rowTok}`} className="attn-row-group">
              <button
                type="button"
                className={`attn-row-head ${selectedRow === rIdx ? 'is-selected' : ''}`}
                onClick={() => setSelectedRow(rIdx)}
              >
                {rowTok}
              </button>
              {weights[rIdx].map((w, cIdx) => {
                const blocked = causal && cIdx > rIdx;
                return (
                  <button
                    key={`c-${rIdx}-${cIdx}`}
                    type="button"
                    className={`attn-cell ${selectedRow === rIdx ? 'is-row-active' : ''} ${blocked ? 'is-masked' : ''}`}
                    style={
                      blocked
                        ? undefined
                        : {
                            background: `rgba(232, 113, 79, ${Math.min(0.88, 0.08 + w * 1.15).toFixed(2)})`,
                            color: w > 0.34 ? '#fffdf9' : 'var(--ink)',
                          }
                    }
                    onClick={() => setSelectedRow(rIdx)}
                    title={`${rowTok} → ${TOKENS[cIdx]}: ${blocked ? 'masked (-∞ → 0)' : `${(w * 100).toFixed(0)}%`}`}
                  >
                    {blocked ? '0' : `${Math.round(w * 100)}`}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          Query <code>{TOKENS[selectedRow]}</code> mixes:{' '}
          {TOKENS.map((t, i) => (activeWeights[i] > 0.01 ? `${t} (${Math.round(activeWeights[i] * 100)}%)` : null))
            .filter(Boolean)
            .join(' · ')}
        </span>
        <span>{causal ? 'Future tokens blocked' : 'All positions visible'}</span>
      </div>
    </div>
  );
}
