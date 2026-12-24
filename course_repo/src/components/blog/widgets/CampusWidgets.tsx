import { useState } from 'react';

export function TfidfWeightWidget() {
  const [wordPct, setWordPct] = useState(55);

  const x = wordPct / 100;
  const wordScore = 0.2;
  const charScore = 0.6;
  const wordContrib = wordScore * x;
  const charContrib = charScore * (1 - x);
  const combined = wordContrib + charContrib;

  return (
    <div className="blog-widget" aria-label="Interactive TF-IDF weighted average explorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Try a Weighted Average</span>
          <h3 className="blog-widget__title">Word score = 0.200 · Character score = 0.600</h3>
        </div>
        <button
          type="button"
          className={`blog-preset-btn ${wordPct === 55 ? 'is-active' : ''}`}
          onClick={() => setWordPct(55)}
        >
          Reset 55%
        </button>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Word weight (%) · Char weight ({100 - wordPct}%)</span>
        <strong>{wordPct}% word / {100 - wordPct}% char</strong>
        <input
          type="range"
          min={0}
          max={100}
          value={wordPct}
          onChange={(e) => setWordPct(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Word contribution (0.2 × {x.toFixed(2)})</span>
            <span className="blog-rich__bar-pct">{wordContrib.toFixed(3)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-sky" style={{ width: `${Math.max(1, (wordContrib / 0.6) * 100)}%` }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Char contribution (0.6 × {(1 - x).toFixed(2)})</span>
            <span className="blog-rich__bar-pct">{charContrib.toFixed(3)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${Math.max(1, (charContrib / 0.6) * 100)}%` }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Combined score</span>
            <span className="blog-rich__bar-pct">{combined.toFixed(3)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-amber" style={{ width: `${Math.max(1, (combined / 0.6) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <strong>Combined score = {combined.toFixed(3)}</strong>
        </span>
        <span>Increasing the word weight reduces the combined score when character similarity is higher.</span>
      </div>
    </div>
  );
}

const GATE_CASES = [
  {
    question: 'How long can I reserve a study room?',
    verdict: 'Supported · up to 90 minutes',
    detail: 'Requested fields: booking, duration · Supported by room passage (page 6, edition 2).',
    status: 'ok' as const,
  },
  {
    question: 'Study room deposit',
    verdict: 'Decline · deposit not documented',
    detail: 'Requested fields: deposit · Missing from room passage facts (duration, booking).',
    status: 'warn' as const,
  },
  {
    question: 'Study room projector',
    verdict: 'Known error · the rule misses projector and accepts an irrelevant passage',
    detail: 'Requested fields: [] · No regex pattern recognizes projector, so the room passage slips through.',
    status: 'err' as const,
  },
];

export function EvidenceGateWidget() {
  const [idx, setIdx] = useState(0);
  const current = GATE_CASES[idx];

  return (
    <div className="blog-widget" aria-label="Interactive evidence gate selector">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Same Passage, Different Question</span>
          <h3 className="blog-widget__title">Passage: “Reserve a study room for up to 90 minutes.” (page 6)</h3>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {GATE_CASES.map((item, i) => (
          <button
            key={item.question}
            type="button"
            className={`blog-preset-btn ${idx === i ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {item.question}
          </button>
        ))}
      </div>

      <div
        className={`blog-widget__status ${current.status === 'ok' ? 'is-ok' : 'is-err'}`}
      >
        <span>
          <strong>{current.verdict}</strong>
        </span>
        <span>{current.detail}</span>
      </div>
    </div>
  );
}
