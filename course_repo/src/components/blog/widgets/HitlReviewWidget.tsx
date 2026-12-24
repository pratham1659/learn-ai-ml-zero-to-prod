import { useState } from 'react';

type DecisionState = 'waiting' | 'approved' | 'declined';

export function HitlReviewWidget() {
  const [decision, setDecision] = useState<DecisionState>('waiting');

  const statusText =
    decision === 'waiting'
      ? 'Waiting for review'
      : decision === 'approved'
        ? 'Review → approved → simulated date 24 June'
        : 'Review → declined → original date 10 June';

  const statusClass =
    decision === 'approved' ? 'is-ok' : decision === 'declined' ? 'is-err' : 'is-neutral';

  const steps = [
    { label: 'propose', sub: '10 June → 24 June', done: true, active: false, tone: 'tone-teal' },
    {
      label: 'review (interrupt)',
      sub: decision === 'waiting' ? 'PAUSED' : decision.toUpperCase(),
      done: decision !== 'waiting',
      active: decision === 'waiting',
      tone: 'tone-amber',
    },
    {
      label: 'finish',
      sub:
        decision === 'waiting'
          ? 'pending'
          : decision === 'approved'
            ? 'save 24 June'
            : 'keep 10 June',
      done: false,
      active: decision !== 'waiting',
      tone: decision === 'declined' ? 'tone-coral' : 'tone-lavender',
    },
  ];

  return (
    <div className="blog-widget" aria-label="Interactive Human-in-the-Loop interrupt simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Interrupt &amp; Resume</span>
          <h3 className="blog-widget__title">Simulated extension • 10 June → 24 June</h3>
        </div>
        <div className="blog-preset-row">
          <button
            type="button"
            className={`blog-preset-btn ${decision === 'approved' ? 'is-active' : ''}`}
            onClick={() => setDecision('approved')}
          >
            Approve
          </button>
          <button
            type="button"
            className={`blog-preset-btn ${decision === 'declined' ? 'is-active' : ''}`}
            onClick={() => setDecision('declined')}
          >
            Decline
          </button>
          <button
            type="button"
            className="blog-preset-btn"
            onClick={() => setDecision('waiting')}
          >
            Reset
          </button>
        </div>
      </div>

      <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 12px' }}>
        Execution pauses at the review step. Choose a branch above to send <code>Command(resume=...)</code>. This simulation stays in your browser and never modifies a real account.
      </p>

      <div className="blog-rich__flow" style={{ marginBottom: 12 }}>
        {steps.map((step, idx) => (
          <div key={step.label} style={{ display: 'contents' }}>
            <div
              className={`blog-rich__flow-step ${step.tone} ${step.active ? 'is-active' : ''} ${step.done ? 'is-done' : ''}`}
              style={{ flexDirection: 'column', gap: 3, cursor: 'default' }}
            >
              <span>{step.label}</span>
              <small style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, opacity: 0.85 }}>
                {step.sub}
              </small>
            </div>
            {idx < steps.length - 1 && (
              <span
                className={`blog-rich__flow-arrow ${decision !== 'waiting' || idx === 0 ? 'is-active' : ''}`}
                aria-hidden="true"
              >
                →
              </span>
            )}
          </div>
        ))}
      </div>

      <div className={`blog-widget__status ${statusClass}`}>
        <span>
          <strong>{statusText}</strong>
        </span>
        <span>
          {decision === 'waiting'
            ? 'Checkpoint saved on thread_id'
            : `Command(resume=${decision === 'approved' ? 'True' : 'False'})`}
        </span>
      </div>
    </div>
  );
}
