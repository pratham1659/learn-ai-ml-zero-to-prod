import { useState } from 'react';

export function GilConcurrencyWidget() {
  const [workload, setWorkload] = useState<'io' | 'cpu'>('io');

  const rows =
    workload === 'io'
      ? [
          {
            label: 'Single Thread',
            time: '3.0s',
            note: 'Waits sequentially for API 1, API 2, API 3',
            bars: [
              { left: 0, width: 32, cls: 'is-wait', text: 'API 1 (1s)' },
              { left: 33, width: 32, cls: 'is-wait', text: 'API 2 (1s)' },
              { left: 66, width: 32, cls: 'is-wait', text: 'API 3 (1s)' },
            ],
          },
          {
            label: 'Multithreading (GIL released)',
            time: '1.05s',
            note: 'All 3 threads overlap I/O waits cleanly!',
            bars: [
              { left: 0, width: 34, cls: 'is-ok', text: 'API 1 ∥ 2 ∥ 3' },
            ],
          },
          {
            label: 'Multiprocessing',
            time: '1.15s',
            note: 'Also overlaps waits, plus extra process startup cost',
            bars: [
              { left: 0, width: 38, cls: 'is-ok', text: '3 Processes' },
            ],
          },
        ]
      : [
          {
            label: 'Single Thread',
            time: '3.0s',
            note: 'Runs 3 heavy loops one after another',
            bars: [
              { left: 0, width: 96, cls: 'is-cpu', text: 'Task 1 + Task 2 + Task 3' },
            ],
          },
          {
            label: 'Multithreading (GIL locked)',
            time: '3.2s',
            note: 'GIL allows only 1 thread to run Python bytecode at a time!',
            bars: [
              { left: 0, width: 33, cls: 'is-accent', text: 'T1' },
              { left: 34, width: 33, cls: 'is-accent', text: 'T2' },
              { left: 68, width: 32, cls: 'is-accent', text: 'T3 (+switch)' },
            ],
          },
          {
            label: 'Multiprocessing (3 cores)',
            time: '1.1s',
            note: 'Separate processes = separate GILs = true parallelism!',
            bars: [
              { left: 0, width: 36, cls: 'is-ok', text: 'Core 1 ∥ 2 ∥ 3' },
            ],
          },
        ];

  return (
    <div className="blog-widget" aria-label="Interactive GIL threading vs multiprocessing timeline">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · The GIL Effect</span>
          <h3 className="blog-widget__title">
            {workload === 'io' ? 'I/O-Bound: Network & File Waits' : 'CPU-Bound: Heavy Math Loops'}
          </h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className={`blog-preset-btn ${workload === 'io' ? 'is-active' : ''}`} onClick={() => setWorkload('io')}>I/O-Bound</button>
          <button type="button" className={`blog-preset-btn ${workload === 'cpu' ? 'is-active' : ''}`} onClick={() => setWorkload('cpu')}>CPU-Bound</button>
        </div>
      </div>

      <div className="py-gil-rows">
        {rows.map((row) => (
          <div key={row.label} className="py-gil-row">
            <div className="py-gil-meta">
              <strong>{row.label}</strong>
              <span className="py-gil-time">{row.time}</span>
            </div>
            <div className="py-gil-track">
              {row.bars.map((b, i) => (
                <div key={i} className={`py-gil-bar ${b.cls}`} style={{ left: `${b.left}%`, width: `${b.width}%` }}>
                  {b.text}
                </div>
              ))}
            </div>
            <span className="py-gil-note">{row.note}</span>
          </div>
        ))}
      </div>

      <div className="blog-widget__status is-ok">
        <span>Rule of thumb: <strong>I/O-bound → <code>threading</code> / <code>asyncio</code></strong></span>
        <span><strong>CPU-bound → <code>multiprocessing</code></strong></span>
      </div>
    </div>
  );
}
