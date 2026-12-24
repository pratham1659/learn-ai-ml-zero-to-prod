import { useState } from 'react';

interface TraceCase {
  id: string;
  question: string;
  hits: string[];
  branch: 'quote' | 'missing' | 'clarify';
  branchLabel: string;
  reply: string;
  note: string;
}

const TRACE_CASES: TraceCase[] = [
  {
    id: 'renew',
    question: 'Can I renew a reserved book?',
    hits: ['renew (p3)'],
    branch: 'quote',
    branchLabel: 'quote',
    reply: '[p3] You can renew a book once unless another reader has reserved it.',
    note: '1 matching passage → route straight to quote and return the rule with its page.',
  },
  {
    id: 'parking',
    question: 'Library parking price?',
    hits: [],
    branch: 'missing',
    branchLabel: 'missing',
    reply: 'No matching handbook rule. Please share more detail.',
    note: '0 matching passages → abstain cleanly instead of guessing a price.',
  },
  {
    id: 'ambiguous',
    question: 'Renew a card?',
    hits: ['renew (p3)', 'pass (p6)'],
    branch: 'clarify',
    branchLabel: 'clarify',
    reply: 'Which topic did you mean? renew, pass',
    note: '2+ matching passages → ask the reader which policy they meant before answering.',
  },
];

const BRANCH_TONE: Record<TraceCase['branch'], string> = {
  quote: 'tone-teal',
  missing: 'tone-coral',
  clarify: 'tone-amber',
};

export function StateGraphTraceWidget() {
  const [selectedId, setSelectedId] = useState<string>(TRACE_CASES[0].id);
  const current = TRACE_CASES.find((c) => c.id === selectedId) ?? TRACE_CASES[0];

  const pathSteps = ['START', 'search', current.branchLabel, 'END'];

  return (
    <div className="blog-widget" aria-label="Interactive StateGraph conditional routing tracer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · StateGraph Trace</span>
          <h3 className="blog-widget__title">Choose a request to watch which branch fires</h3>
        </div>
      </div>

      <div className="blog-preset-row" role="tablist" aria-label="Sample handbook questions" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
        {TRACE_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === current.id}
            className={`blog-preset-btn ${item.id === current.id ? 'is-active' : ''}`}
            onClick={() => setSelectedId(item.id)}
          >
            {item.question}
          </button>
        ))}
      </div>

      <div className="blog-rich__flow" style={{ marginBottom: 12 }}>
        {pathSteps.map((step, idx) => {
          const isBranch = idx === 2;
          const tone = isBranch ? BRANCH_TONE[current.branch] : idx === 1 ? 'tone-lavender' : 'tone-teal';
          return (
            <div key={`${step}-${idx}`} style={{ display: 'contents' }}>
              <div className={`blog-rich__flow-step is-active ${tone}`} style={{ cursor: 'default' }}>
                <span className="blog-rich__flow-num">{idx + 1}</span>
                <span>{step}</span>
              </div>
              {idx < pathSteps.length - 1 && (
                <span className="blog-rich__flow-arrow is-active" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="blog-rich__callout tone-teal" style={{ marginBottom: 10 }}>
        <span className="blog-rich__tag tone-teal">Graph reply</span>
        <p className="blog-rich__callout-text">{current.reply}</p>
      </div>

      <div className={`blog-widget__status ${current.branch === 'missing' ? 'is-err' : 'is-ok'}`}>
        <span>
          Matched hits: <strong>{current.hits.length}</strong>{' '}
          {current.hits.length > 0 ? `(${current.hits.join(', ')})` : '(none)'}
        </span>
        <span>{current.note}</span>
      </div>
    </div>
  );
}
