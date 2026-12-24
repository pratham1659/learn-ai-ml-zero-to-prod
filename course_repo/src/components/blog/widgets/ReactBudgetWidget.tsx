import { useState } from 'react';

type BookId = 'B7' | 'B8' | 'B9' | 'B0';

const BOOKS: { id: BookId; label: string; outcome: (budget: number) => string; ok: (budget: number) => boolean }[] = [
  {
    id: 'B7',
    label: 'B7 (eligible)',
    outcome: (n) =>
      n === 1
        ? 'Eligible · no budget left for calculation'
        : 'Eligible → extend → proposed 24 June 2026',
    ok: (n) => n >= 2,
  },
  {
    id: 'B8',
    label: 'B8 (reserved)',
    outcome: () => 'Reserved → stop',
    ok: (n) => n >= 1,
  },
  {
    id: 'B9',
    label: 'B9 (renewed once)',
    outcome: () => 'Already renewed → stop',
    ok: (n) => n >= 1,
  },
  {
    id: 'B0',
    label: 'B0 (unknown)',
    outcome: () => 'Unknown book → stop',
    ok: (n) => n >= 1,
  },
];

export function ReactBudgetWidget() {
  const [bookId, setBookId] = useState<BookId>('B7');
  const [budget, setBudget] = useState(2);

  const book = BOOKS.find((b) => b.id === bookId) ?? BOOKS[0];
  const trace =
    budget === 0
      ? `Budget 0 · No calls available → incomplete`
      : `Budget ${budget} · Lookup ${book.id} → ${book.outcome(budget)}`;

  const callsUsed = budget === 0 ? 0 : book.id === 'B7' && budget >= 2 ? 2 : 1;

  return (
    <div className="blog-widget" aria-label="Interactive ReAct tool-budget simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · ReAct Loop &amp; Tool Budget</span>
          <h3 className="blog-widget__title">Pick a book and cap tool calls to see where the agent stops</h3>
        </div>
      </div>

      <div className="blog-preset-row" role="tablist" aria-label="Sample loan books" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
        {BOOKS.map((b) => (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={b.id === book.id}
            className={`blog-preset-btn ${b.id === book.id ? 'is-active' : ''}`}
            onClick={() => setBookId(b.id)}
          >
            {b.label}
          </button>
        ))}
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Tool budget (max calls)</span>
        <strong>{budget} {budget === 1 ? 'call' : 'calls'}</strong>
        <input
          type="range"
          min={0}
          max={2}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />
      </label>

      <div className={`blog-widget__status ${book.ok(budget) ? 'is-ok' : 'is-err'}`}>
        <span>
          <strong>{trace}</strong>
        </span>
        <span>
          {callsUsed}/{budget} tool {callsUsed === 1 ? 'call' : 'calls'} used (final answer costs 0 calls).
        </span>
      </div>
    </div>
  );
}
