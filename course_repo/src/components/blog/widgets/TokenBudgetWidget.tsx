import { useState } from 'react';

const WINDOW_PRESETS = [4000, 8000, 16000, 32000];

export function TokenBudgetWidget() {
  const [windowSize, setWindowSize] = useState(8000);
  const [promptTokens, setPromptTokens] = useState(2000);
  const [evidenceTokens, setEvidenceTokens] = useState(3000);
  const [historyTokens, setHistoryTokens] = useState(800);
  const [outputTokens, setOutputTokens] = useState(1000);

  const totalUsed = promptTokens + evidenceTokens + historyTokens + outputTokens;
  const remaining = windowSize - totalUsed;
  const isOverflow = remaining < 0;
  const scale = Math.max(windowSize, totalUsed);

  const pct = (val: number) => `${Math.max(0, (val / scale) * 100).toFixed(1)}%`;
  const share = (val: number) => `${((val / windowSize) * 100).toFixed(0)}%`;

  return (
    <div className="blog-widget" aria-label="Interactive token budget calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Token Budget</span>
          <h3 className="blog-widget__title">Check how components share one context window</h3>
        </div>
        <div className="blog-preset-row">
          {WINDOW_PRESETS.map((size) => (
            <button
              key={size}
              type="button"
              className={`blog-preset-btn ${windowSize === size ? 'is-active' : ''}`}
              onClick={() => setWindowSize(size)}
            >
              {size / 1000}k
            </button>
          ))}
        </div>
      </div>

      <div className="token-guide" role="note" aria-label="How to read this interactive budget">
        <strong>How to read this:</strong>
        <span>1. Pick a model window (<code>4k</code>–<code>32k</code> tokens).</span>
        <span>2. Each colored slice is one slice of the same budget — read left to right.</span>
        <span>3. Drag sliders below: <strong>green</strong> means it fits; <strong>red</strong> marks overflow past the vertical limit line.</span>
      </div>

      <div className="token-bar" role="img" aria-label={`Using ${totalUsed} of ${windowSize} tokens`}>
        <div className="token-bar__seg seg-prompt" style={{ width: pct(promptTokens) }} title={`Prompt: ${promptTokens}`} />
        <div className="token-bar__seg seg-evidence" style={{ width: pct(evidenceTokens) }} title={`Evidence: ${evidenceTokens}`} />
        <div className="token-bar__seg seg-history" style={{ width: pct(historyTokens) }} title={`History: ${historyTokens}`} />
        <div className="token-bar__seg seg-output" style={{ width: pct(outputTokens) }} title={`Output: ${outputTokens}`} />
        {isOverflow && (
          <div
            className="token-bar__limit-line"
            style={{ left: `${(windowSize / scale) * 100}%` }}
            title={`Window limit: ${windowSize}`}
          />
        )}
      </div>

      <div className="token-legend">
        <span><i className="seg-prompt" />Prompt ({promptTokens.toLocaleString()} · {share(promptTokens)})</span>
        <span><i className="seg-evidence" />Evidence ({evidenceTokens.toLocaleString()} · {share(evidenceTokens)})</span>
        <span><i className="seg-history" />History ({historyTokens.toLocaleString()} · {share(historyTokens)})</span>
        <span><i className="seg-output" />Output reserve ({outputTokens.toLocaleString()} · {share(outputTokens)})</span>
      </div>

      <div className="blog-sliders-grid">
        <label className="blog-slider">
          <span>Prompt instructions</span>
          <strong>{promptTokens.toLocaleString()} tok</strong>
          <input type="range" min={200} max={8000} step={200} value={promptTokens} onChange={(e) => setPromptTokens(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Retrieved evidence</span>
          <strong>{evidenceTokens.toLocaleString()} tok</strong>
          <input type="range" min={0} max={12000} step={250} value={evidenceTokens} onChange={(e) => setEvidenceTokens(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Chat history</span>
          <strong>{historyTokens.toLocaleString()} tok</strong>
          <input type="range" min={0} max={6000} step={200} value={historyTokens} onChange={(e) => setHistoryTokens(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Reserved output</span>
          <strong>{outputTokens.toLocaleString()} tok</strong>
          <input type="range" min={200} max={4000} step={100} value={outputTokens} onChange={(e) => setOutputTokens(Number(e.target.value))} />
        </label>
      </div>

      <div className={`blog-widget__status ${isOverflow ? 'is-err' : 'is-ok'}`}>
        <span>
          Total required: <strong>{totalUsed.toLocaleString()}</strong> / {windowSize.toLocaleString()} tokens
        </span>
        <span>
          {isOverflow
            ? `Overflow by ${Math.abs(remaining).toLocaleString()} tokens — trim evidence or history`
            : `${remaining.toLocaleString()} tokens headroom left`}
        </span>
      </div>
    </div>
  );
}
