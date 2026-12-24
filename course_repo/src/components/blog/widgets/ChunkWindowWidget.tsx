import { useState } from 'react';

interface ChunkExample {
  id: string;
  label: string;
  text: string;
  minSize: number;
  maxSize: number;
  defaultSize: number;
  defaultOverlap: number;
  pairCheck: {
    termA: string;
    termB: string;
    okMessage: string;
    warnMessage: string;
  };
  presets: { label: string; size: number; overlap: number }[];
}

const EXAMPLES: ChunkExample[] = [
  {
    id: 'renewal',
    label: 'Renewal Rule (12w)',
    text: 'You can renew a book once unless another reader has reserved it.',
    minSize: 3,
    maxSize: 12,
    defaultSize: 6,
    defaultOverlap: 0,
    pairCheck: {
      termA: 'once',
      termB: 'reserved',
      okMessage: 'Complete rule + exception stay together in one chunk.',
      warnMessage: 'Split hazard: “once” and “reserved” are separated across chunks!',
    },
    presets: [
      { label: '6 / 0', size: 6, overlap: 0 },
      { label: '8 / 2', size: 8, overlap: 2 },
      { label: '12 / 0', size: 12, overlap: 0 },
    ],
  },
  {
    id: 'api-rate-limit',
    label: 'API Rate Limit (65w)',
    text:
      'All public API routes allow 100 requests per minute per API key. When a client exceeds that limit, the gateway returns HTTP 429 Too Many Requests with a Retry-After header. Clients should apply exponential backoff starting at 1 second and cap retries at 5 attempts. Exception: enterprise keys on dedicated clusters allow 2,000 requests per minute and must never fall back to shared anonymous throttling.',
    minSize: 8,
    maxSize: 55,
    defaultSize: 18,
    defaultOverlap: 0,
    pairCheck: {
      termA: '429',
      termB: 'enterprise',
      okMessage: 'Rate limit response and enterprise exception share a chunk.',
      warnMessage: 'Split hazard: HTTP 429 rule and enterprise exception live in separate chunks!',
    },
    presets: [
      { label: '16 / 0', size: 16, overlap: 0 },
      { label: '24 / 6', size: 24, overlap: 6 },
      { label: '48 / 8', size: 48, overlap: 8 },
    ],
  },
  {
    id: 'sre-runbook',
    label: 'SRE Runbook (74w)',
    text:
      'If production error rate stays above 2% for 5 consecutive minutes, declare a P1 incident and page the on-call engineer immediately. Start by checking the latest CI/CD deployment and container health probes before changing database settings. If the deploy caused the spike, roll back to the previous green tag right away. Warning: never run an automated rollback when a destructive schema migration has already executed, or live reads will fail with missing column errors.',
    minSize: 10,
    maxSize: 60,
    defaultSize: 20,
    defaultOverlap: 2,
    pairCheck: {
      termA: 'roll back',
      termB: 'migration',
      okMessage: 'Rollback instruction and its schema-migration warning stay intact together.',
      warnMessage: 'Split hazard: “roll back” is separated from the destructive migration warning!',
    },
    presets: [
      { label: '16 / 0', size: 16, overlap: 0 },
      { label: '28 / 6', size: 28, overlap: 6 },
      { label: '52 / 8', size: 52, overlap: 8 },
    ],
  },
  {
    id: 'handbook-full',
    label: 'Library Handbook (89w)',
    text:
      'Students can borrow up to 4 books for 14 days on edition 2 of the handbook, while staff members can borrow books for 30 days. You can renew a book once unless another reader has placed a reservation on it. Error code BK-203 means the item is currently reserved, so contact the service desk instead of retrying online. The library opens at 9 am and closes at 6 pm on weekdays. A lost library card can be replaced at the ground-floor service desk if you bring valid photo ID.',
    minSize: 10,
    maxSize: 70,
    defaultSize: 22,
    defaultOverlap: 4,
    pairCheck: {
      termA: 'BK-203',
      termB: 'service desk',
      okMessage: 'Error code BK-203 and its resolution at the service desk stay together.',
      warnMessage: 'Split hazard: BK-203 and “service desk” got split across chunk boundaries!',
    },
    presets: [
      { label: '18 / 0', size: 18, overlap: 0 },
      { label: '26 / 6', size: 26, overlap: 6 },
      { label: '45 / 8', size: 45, overlap: 8 },
    ],
  },
];

interface BuiltChunk {
  start: number;
  end: number;
  text: string;
  wordCount: number;
}

function buildChunks(words: string[], size: number, overlap: number): BuiltChunk[] {
  const safeOverlap = Math.min(Math.max(0, overlap), size - 1);
  const step = Math.max(1, size - safeOverlap);
  const out: BuiltChunk[] = [];
  for (let i = 0; i < words.length; i += step) {
    const slice = words.slice(i, i + size);
    out.push({
      start: i + 1,
      end: i + slice.length,
      text: slice.join(' '),
      wordCount: slice.length,
    });
    if (i + size >= words.length) break;
  }
  return out;
}

const CHUNK_TONES = ['tone-coral', 'tone-teal', 'tone-amber', 'tone-lavender'] as const;

export function ChunkWindowWidget() {
  const [exampleId, setExampleId] = useState<string>(EXAMPLES[1].id);
  const example = EXAMPLES.find((e) => e.id === exampleId) ?? EXAMPLES[0];

  const [size, setSize] = useState(example.defaultSize);
  const [overlap, setOverlap] = useState(example.defaultOverlap);

  const selectExample = (next: ChunkExample) => {
    setExampleId(next.id);
    setSize(next.defaultSize);
    setOverlap(next.defaultOverlap);
  };

  const words = example.text.split(' ');
  const clampedSize = Math.min(Math.max(example.minSize, size), example.maxSize);
  const safeOverlap = Math.min(overlap, Math.max(0, clampedSize - 1));
  const maxOverlap = Math.min(20, Math.max(0, clampedSize - 1));
  const chunks = buildChunks(words, clampedSize, safeOverlap);

  const { termA, termB, okMessage, warnMessage } = example.pairCheck;
  const hasCompletePair = chunks.some((c) => {
    const low = c.text.toLowerCase();
    return low.includes(termA.toLowerCase()) && low.includes(termB.toLowerCase());
  });
  const totalStoredWords = chunks.reduce((acc, c) => acc + c.wordCount, 0);
  const dupWords = Math.max(0, totalStoredWords - words.length);

  return (
    <div className="blog-widget" aria-label="Interactive chunk size and overlap explorer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Chunk Size &amp; Overlap</span>
          <h3 className="blog-widget__title">Pick a document and watch whether key rules stay intact</h3>
        </div>
        <div className="blog-preset-row">
          {example.presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={`blog-preset-btn ${clampedSize === preset.size && safeOverlap === preset.overlap ? 'is-active' : ''}`}
              onClick={() => {
                setSize(preset.size);
                setOverlap(preset.overlap);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-preset-row" role="tablist" aria-label="Chunking example passages" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            role="tab"
            aria-selected={ex.id === example.id}
            className={`blog-preset-btn ${ex.id === example.id ? 'is-active' : ''}`}
            onClick={() => selectExample(ex)}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 14 }}>
        <label className="blog-slider">
          <span>Words per chunk</span>
          <strong>{clampedSize} words</strong>
          <input
            type="range"
            min={example.minSize}
            max={example.maxSize}
            value={clampedSize}
            onChange={(e) => {
              const nextSize = Number(e.target.value);
              setSize(nextSize);
              if (overlap >= nextSize) setOverlap(nextSize - 1);
            }}
          />
        </label>
        <label className="blog-slider">
          <span>Word overlap</span>
          <strong>{safeOverlap} words</strong>
          <input
            type="range"
            min={0}
            max={maxOverlap}
            value={Math.min(safeOverlap, maxOverlap)}
            onChange={(e) => setOverlap(Number(e.target.value))}
          />
        </label>
      </div>

      <ul className="blog-rich__cards" style={{ margin: '8px 0 12px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {chunks.map((chunk, idx) => {
          const low = chunk.text.toLowerCase();
          const hasA = low.includes(termA.toLowerCase());
          const hasB = low.includes(termB.toLowerCase());
          const badge =
            hasA && hasB ? ' ✓ both kept' : hasA ? ` · has “${termA}”` : hasB ? ` · has “${termB}”` : '';

          return (
            <li key={`${example.id}-${idx}-${chunk.start}`} className={`blog-rich__card ${CHUNK_TONES[idx % CHUNK_TONES.length]}`}>
              <span className="blog-rich__card-num" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="blog-rich__card-body">
                <strong className="blog-rich__card-title">
                  Chunk {idx + 1} · words {chunk.start}–{chunk.end} ({chunk.wordCount}w){badge}
                </strong>
                <p className="blog-rich__card-desc">“{chunk.text}”</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={`blog-widget__status ${hasCompletePair ? 'is-ok' : 'is-err'}`}>
        <span>
          <strong>{chunks.length}</strong> {chunks.length === 1 ? 'chunk' : 'chunks'} ·{' '}
          {words.length} source words{dupWords > 0 ? ` (+${dupWords} duplicated by overlap)` : ''}
        </span>
        <span>{hasCompletePair ? okMessage : warnMessage}</span>
      </div>
    </div>
  );
}
