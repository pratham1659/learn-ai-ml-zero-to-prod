import { useState } from 'react';

export function NlpNegationWidget() {
  const [removeNot, setRemoveNot] = useState(false);

  return (
    <div className="blog-widget" aria-label="Interactive stop-word negation hazard demo">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Stop-Word Negation Trap</span>
          <h3 className="blog-widget__title">Toggle removing “not” from “I did NOT enjoy this movie!!!”</h3>
        </div>
        <button
          type="button"
          className={`blog-preset-btn ${removeNot ? 'is-active' : ''}`}
          onClick={() => setRemoveNot((v) => !v)}
        >
          {removeNot ? 'Keep “not”' : 'Remove “not”'}
        </button>
      </div>

      <div className="blog-rich__chips" style={{ marginBottom: 12 }}>
        {!removeNot && <span className="blog-rich__chip tone-coral">not</span>}
        <span className="blog-rich__chip tone-teal">enjoy</span>
        <span className="blog-rich__chip tone-amber">movie</span>
      </div>

      <div className={`blog-widget__status ${removeNot ? 'is-err' : 'is-ok'}`}>
        <span>
          <strong>{removeNot ? 'enjoy movie — negation lost' : 'not enjoy movie — negation retained'}</strong>
        </span>
        <span>
          {removeNot
            ? 'Looks like a positive review even though the viewer disliked it!'
            : 'Preserves the negative meaning after lowercasing and stop-word filtering.'}
        </span>
      </div>
    </div>
  );
}

export function RnnMemoryDecayWidget() {
  const [updates, setUpdates] = useState(3);
  const remaining = 0.5 ** updates;

  return (
    <div className="blog-widget" aria-label="Interactive RNN fading signal simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Fading Hidden State</span>
          <h3 className="blog-widget__title">Watch an early signal shrink under h = 0.5 × h + input</h3>
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Updates after the signal (input = 1 at step 0, then 0)</span>
        <strong>{updates} updates</strong>
        <input
          type="range"
          min={0}
          max={12}
          value={updates}
          onChange={(e) => setUpdates(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bar-row" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-meta">
          <span className="blog-rich__bar-lbl">Remaining signal</span>
          <span className="blog-rich__bar-pct">{(remaining * 100).toFixed(2)}%</span>
        </div>
        <div className="blog-rich__bar-track">
          <div className="blog-rich__bar-fill tone-teal" style={{ width: `${Math.max(0.5, remaining * 100)}%` }} />
        </div>
      </div>

      <div className={`blog-widget__status ${remaining < 0.05 ? 'is-err' : 'is-ok'}`}>
        <span>
          <strong>After {updates} updates · {remaining.toFixed(6)}</strong>
        </span>
        <span>
          {remaining < 0.05
            ? 'Early signal has nearly vanished — motivating gated LSTM/GRU cells and attention.'
            : 'Recent signal still influences the hidden state strongly.'}
        </span>
      </div>
    </div>
  );
}

export function AttentionScoreWidget() {
  const [score, setScore] = useState(2);
  const w1 = 1 / (1 + Math.exp(-score));
  const w2 = 1 - w1;
  const mixed = 5 + 5 * w1;

  return (
    <div className="blog-widget" aria-label="Interactive 2-token attention weight slider">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Softmax Attention Weights</span>
          <h3 className="blog-widget__title">Slide the first score (second stays at 0; values = 10 and 5)</h3>
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>First score (q × k₁)</span>
        <strong>{score}</strong>
        <input
          type="range"
          min={-5}
          max={5}
          step={0.5}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">First weight (value = 10)</span>
            <span className="blog-rich__bar-pct">{(w1 * 100).toFixed(1)}%</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-coral" style={{ width: `${w1 * 100}%` }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Second weight (value = 5)</span>
            <span className="blog-rich__bar-pct">{(w2 * 100).toFixed(1)}%</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${w2 * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <strong>Score {score} · mixed value {mixed.toFixed(3)}</strong>
        </span>
        <span>
          {(w1 * 100).toFixed(1)}% × 10 + {(w2 * 100).toFixed(1)}% × 5 = {mixed.toFixed(3)}
        </span>
      </div>
    </div>
  );
}

const DECODING_MODES = ['All tokens', 'Top-K = 2', 'Top-P = 0.90', 'Greedy'] as const;
const BASE_LABELS = ['Tea', 'Coffee', 'Water', 'Juice'] as const;
const BASE_PROBS = [0.5, 0.3, 0.15, 0.05] as const;
const BAR_TONES = ['tone-coral', 'tone-teal', 'tone-amber', 'tone-lavender'] as const;

export function LlmDecodingWidget() {
  const [temp, setTemp] = useState(1);
  const [modeIdx, setModeIdx] = useState(0);

  const scaled = BASE_PROBS.map((x) => x ** (1 / temp));
  const scaledSum = scaled.reduce((a, b) => a + b, 0);

  let keepCount = 4;
  if (modeIdx === 1) keepCount = 2;
  else if (modeIdx === 2) {
    const idx = scaled.findIndex((_, i) => scaled.slice(0, i + 1).reduce((a, b) => a + b, 0) >= 0.9 * scaledSum);
    keepCount = idx === -1 ? 4 : idx + 1;
  } else if (modeIdx === 3) keepCount = 1;

  const keptTotal = scaled.slice(0, keepCount).reduce((a, b) => a + b, 0);
  const finalProbs = scaled.map((x, i) => (i < keepCount ? x / keptTotal : 0));

  return (
    <div className="blog-widget" aria-label="Interactive temperature, top-K, top-P, and greedy decoding demo">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Decoding Rules</span>
          <h3 className="blog-widget__title">Change temperature and selection rule on “I would like some …”</h3>
        </div>
        <div className="blog-preset-row" style={{ flexWrap: 'wrap' }}>
          {DECODING_MODES.map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`blog-preset-btn ${modeIdx === idx ? 'is-active' : ''}`}
              onClick={() => setModeIdx(idx)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Temperature</span>
        <strong>{temp.toFixed(1)}</strong>
        <input
          type="range"
          min={0.2}
          max={2.0}
          step={0.1}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        {BASE_LABELS.map((label, idx) => (
          <div key={label} className="blog-rich__bar-row">
            <div className="blog-rich__bar-meta">
              <span className="blog-rich__bar-lbl">{label}</span>
              <span className="blog-rich__bar-pct">{(finalProbs[idx] * 100).toFixed(1)}%</span>
            </div>
            <div className="blog-rich__bar-track">
              <div className={`blog-rich__bar-fill ${BAR_TONES[idx]}`} style={{ width: `${finalProbs[idx] * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          <strong>
            Temperature {temp.toFixed(1)} · candidates {keepCount} ({DECODING_MODES[modeIdx]})
          </strong>
        </span>
        <span>Temperature reshapes scores before masking; weights stay completely frozen.</span>
      </div>
    </div>
  );
}
