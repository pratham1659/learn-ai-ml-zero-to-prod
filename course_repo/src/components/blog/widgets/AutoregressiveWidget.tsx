import { Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const PROMPT_TOKENS = ['Service', 'returned', 'HTTP'];
const GENERATED_SEQ = [
  { token: '503', prob: 0.68, runnerUp: '429 (0.19)' },
  { token: 'so', prob: 0.54, runnerUp: 'on (0.28)' },
  { token: 'retry', prob: 0.71, runnerUp: 'check (0.16)' },
  { token: 'with', prob: 0.62, runnerUp: 'after (0.22)' },
  { token: 'backoff', prob: 0.84, runnerUp: 'delay (0.09)' },
  { token: '<EOS>', prob: 0.91, runnerUp: '. (0.06)' },
];

export function AutoregressiveWidget() {
  const [step, setStep] = useState(1);
  const done = step >= GENERATED_SEQ.length;
  const visibleGenerated = GENERATED_SEQ.slice(0, step);
  const latest = GENERATED_SEQ[step - 1];

  return (
    <div className="blog-widget" aria-label="Interactive autoregressive token loop">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Decoding Loop</span>
          <h3 className="blog-widget__title">Step through one token prediction at a time</h3>
        </div>
        <div className="blog-btn-row">
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={done}
            onClick={() => setStep((s) => Math.min(GENERATED_SEQ.length, s + 1))}
          >
            <Play size={12} /> {done ? 'Stopped (<EOS>)' : 'Predict next'}
          </button>
          <button
            type="button"
            className="btn-secondary blog-compact-btn"
            onClick={() => setStep(1)}
            title="Reset sequence"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <div className="ar-seq">
        {PROMPT_TOKENS.map((tok) => (
          <span key={`p-${tok}`} className="ar-tok is-prompt">
            {tok}
          </span>
        ))}
        {visibleGenerated.map((item, idx) => (
          <span
            key={`g-${item.token}`}
            className={`ar-tok ${item.token === '<EOS>' ? 'is-eos' : 'is-gen'} ${idx === step - 1 ? 'is-latest' : ''}`}
          >
            {item.token}
          </span>
        ))}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>
          Decode pass <strong>#{step}</strong> · Appended <code>{latest.token}</code> (p = {latest.prob.toFixed(2)})
        </span>
        <span>Runner-up: {latest.runnerUp}</span>
      </div>
    </div>
  );
}
