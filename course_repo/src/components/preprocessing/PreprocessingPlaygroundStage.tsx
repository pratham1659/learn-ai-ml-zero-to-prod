import { RotateCcw, Scissors, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

type PrepTabId = 'cleaning' | 'chunking';

interface PreprocessingPlaygroundStageProps {
  initialTab: PrepTabId;
  lessonKey: string;
}

const CLEANING_PRESETS: { id: string; label: string; text: string }[] = [
  {
    id: 'html-log',
    label: 'HTML Scrape & Logs',
    text: `<div class="alert">  <h2>502   Bad   Gateway</h2>
  <p>Upstream   timed out at https://api.internal.dev/v2/auth   </p>
  <span>Status:   CRITICAL 🚀   RETRYING...</span>
</div>


<!-- duplicate footer -->
<p>   Docs:   https://status.example.com   </p>`,
  },
  {
    id: 'api-trace',
    label: 'API Error Trace',
    text: `[ERROR]   GET   /api/v1/orders   ->   HTTP 504!
  Timeout after 30.0s   while calling   https://db.prod.local:5432
  Retrying (attempt   2/3)...   ⚠️


[ERROR]   Trace ID:   req_99481   —   Check   pool   size.`,
  },
  {
    id: 'markdown-doc',
    label: 'Noisy Runbook',
    text: `#   API   Gateway   Runbook

<br/>   When   <b>502 spikes</b>   exceed   2%   for   5   minutes:
1.   Check   upstream   pod   health.
2.   Verify   TLS   cert   expiry   at   https://ops.internal/certs.


   Footer:   Confidential   —   Do   not   share   📌`,
  },
];

const CHUNK_PRESETS: { id: string; label: string; text: string }[] = [
  {
    id: 'runbook',
    label: 'API Runbook',
    text: `API Gateway Runbook

When 502 Bad Gateway spikes exceed 2% for five consecutive minutes, first inspect upstream pod readiness and CPU throttling inside the production cluster.

If pods are restarting, check recent deployment diffs and roll back immediately when a new release correlates with the error spike. Verify memory limits before scaling replicas.

Database Timeouts

When HTTP 504 responses appear on /v2/orders, confirm connection pool saturation in Postgres metrics and inspect slow queries taking longer than 2 seconds.

TLS Rotation Policy

Rotate internal gateway TLS certificates every 90 days using automated renewal jobs. Alert the on-call team 14 days before any certificate expiration.`,
  },
  {
    id: 'policy',
    label: 'Library Policy',
    text: `Borrowing Rules

R1: Members can borrow up to four books at a time for a standard loan period of 14 days.

R2: A book may be renewed once for an extra 14 days unless another reader has placed a reservation on it.

Overdue Items

Late returns trigger a reminder email one day after the due date. Borrowing pauses automatically after three unreturned overdue items until the books are checked back in.`,
  },
  {
    id: 'release',
    label: 'Release Notes',
    text: `Release v2.4.0

Added hybrid BM25 plus vector retrieval to improve recall on exact API error codes and product identifiers.

Performance

Reduced median RAG latency from 1.8s to 0.9s by caching system prompt embeddings and lowering retrieved chunk count from 10 to 4.

Breaking Changes

Renamed endpoint /v1/search to /v2/query. Update all SDK clients before 30 June to avoid 404 errors.`,
  },
];

interface CleanOptions {
  stripHtml: boolean;
  stripUrls: boolean;
  stripEmojis: boolean;
  lowercase: boolean;
  stripPunct: boolean;
  collapseSpaces: boolean;
  collapseLines: boolean;
}

const DEFAULT_OPTS: CleanOptions = {
  stripHtml: true,
  stripUrls: true,
  stripEmojis: false,
  lowercase: true,
  stripPunct: false,
  collapseSpaces: true,
  collapseLines: true,
};

function runCleaning(raw: string, opts: CleanOptions) {
  let text = raw;
  const stats: { label: string; count: number }[] = [];

  if (opts.stripHtml) {
    const comments = text.match(/<!--[\s\S]*?-->/g)?.length ?? 0;
    const tags = text.match(/<[^>]+>/g)?.length ?? 0;
    text = text.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
    if (tags + comments > 0) stats.push({ label: 'HTML tags/comments removed', count: tags + comments });
  }
  if (opts.stripUrls) {
    const urls = text.match(/https?:\/\/\S+/g)?.length ?? 0;
    text = text.replace(/https?:\/\/\S+/g, ' ');
    if (urls > 0) stats.push({ label: 'URLs stripped', count: urls });
  }
  if (opts.stripEmojis) {
    const before = text.length;
    text = text.replace(/[^\x00-\x7F]/g, '');
    const removed = before - text.length;
    if (removed > 0) stats.push({ label: 'Non-ASCII / emoji chars removed', count: removed });
  }
  if (opts.stripPunct) {
    const punct = text.match(/[^\w\s]/g)?.length ?? 0;
    text = text.replace(/[^\w\s]/g, ' ');
    if (punct > 0) stats.push({ label: 'Punctuation chars stripped', count: punct });
  }
  if (opts.lowercase) {
    const upper = text.match(/[A-Z]/g)?.length ?? 0;
    text = text.toLowerCase();
    if (upper > 0) stats.push({ label: 'Uppercase chars lowercased', count: upper });
  }
  if (opts.collapseSpaces) {
    const before = text.length;
    text = text
      .split('\n')
      .map((line) => line.replace(/[ \t]+/g, ' ').trim())
      .join('\n');
    const saved = before - text.length;
    if (saved > 0) stats.push({ label: 'Extra spaces trimmed', count: saved });
  }
  if (opts.collapseLines) {
    const before = text.length;
    text = text.replace(/\n{3,}/g, '\n\n').trim();
    const saved = before - text.length;
    if (saved > 0) stats.push({ label: 'Blank lines collapsed', count: saved });
  }

  return { cleaned: text, stats };
}

interface ChunkItem {
  index: number;
  start: number;
  end: number;
  text: string;
  overlapPrefix: string;
}

function splitFixed(text: string, size: number, overlap: number): ChunkItem[] {
  const safeOverlap = Math.min(overlap, Math.max(0, size - 1));
  const step = Math.max(1, size - safeOverlap);
  const out: ChunkItem[] = [];
  for (let start = 0; start < text.length; start += step) {
    const end = Math.min(text.length, start + size);
    const slice = text.slice(start, end);
    const prevEnd = out.length > 0 ? out[out.length - 1].end : start;
    const overlapLen = Math.max(0, Math.min(prevEnd - start, slice.length));
    out.push({
      index: out.length,
      start,
      end,
      text: slice,
      overlapPrefix: slice.slice(0, overlapLen),
    });
    if (end >= text.length) break;
  }
  return out;
}

function splitRecursive(text: string, size: number, overlap: number): ChunkItem[] {
  const safeOverlap = Math.min(overlap, Math.max(0, size - 1));
  const separators = ['\n\n', '\n', '. ', ' ', ''];

  function breakPiece(piece: string, sepIdx: number): string[] {
    if (piece.length <= size || sepIdx >= separators.length - 1) {
      if (piece.length <= size) return [piece];
      const hard: string[] = [];
      for (let i = 0; i < piece.length; i += size) hard.push(piece.slice(i, i + size));
      return hard;
    }
    const sep = separators[sepIdx];
    const parts = piece.split(sep).filter((p) => p.length > 0);
    if (parts.length <= 1) return breakPiece(piece, sepIdx + 1);
    const atoms: string[] = [];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i] + (i < parts.length - 1 ? sep : '');
      if (part.length <= size) atoms.push(part);
      else atoms.push(...breakPiece(part, sepIdx + 1));
    }
    return atoms;
  }

  const atoms = breakPiece(text, 0);
  const rawChunks: string[] = [];
  let buf = '';

  for (const atom of atoms) {
    if (buf.length + atom.length <= size) {
      buf += atom;
    } else {
      if (buf.trim()) rawChunks.push(buf);
      const carry = safeOverlap > 0 ? buf.slice(-safeOverlap) : '';
      buf = carry.length + atom.length <= size ? carry + atom : atom;
    }
  }
  if (buf.trim()) rawChunks.push(buf);

  const out: ChunkItem[] = [];
  let cursor = 0;
  for (let i = 0; i < rawChunks.length; i++) {
    const chunkText = rawChunks[i];
    const prev = i > 0 ? rawChunks[i - 1] : '';
    let overlapPrefix = '';
    if (safeOverlap > 0 && prev) {
      const maxCheck = Math.min(safeOverlap, prev.length, chunkText.length);
      for (let len = maxCheck; len > 0; len--) {
        if (prev.endsWith(chunkText.slice(0, len))) {
          overlapPrefix = chunkText.slice(0, len);
          break;
        }
      }
    }
    const start = Math.max(0, cursor - overlapPrefix.length);
    const end = start + chunkText.length;
    out.push({ index: i, start, end, text: chunkText, overlapPrefix });
    cursor = end;
  }
  return out;
}

const estTokens = (s: string) => Math.max(0, Math.ceil(s.length / 4));

export function PreprocessingPlaygroundStage({
  initialTab,
  lessonKey,
}: PreprocessingPlaygroundStageProps) {
  const [activeTab, setActiveTab] = useState<PrepTabId>(initialTab);
  const [rawText, setRawText] = useState(CLEANING_PRESETS[0].text);
  const [opts, setOpts] = useState<CleanOptions>(DEFAULT_OPTS);

  const [docText, setDocText] = useState(CHUNK_PRESETS[0].text);
  const [mode, setMode] = useState<'recursive' | 'fixed'>('recursive');
  const [chunkSize, setChunkSize] = useState(180);
  const [chunkOverlap, setChunkOverlap] = useState(35);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, lessonKey]);

  const cleanResult = useMemo(() => runCleaning(rawText, opts), [rawText, opts]);
  const rawChars = rawText.length;
  const cleanChars = cleanResult.cleaned.length;
  const savedPct = rawChars > 0 ? Math.max(0, Math.round(((rawChars - cleanChars) / rawChars) * 100)) : 0;
  const tokSaved = Math.max(0, estTokens(rawText) - estTokens(cleanResult.cleaned));

  const effectiveOverlap = Math.min(chunkOverlap, Math.max(0, chunkSize - 20));
  const chunks = useMemo(
    () =>
      docText.trim()
        ? mode === 'recursive'
          ? splitRecursive(docText, chunkSize, effectiveOverlap)
          : splitFixed(docText, chunkSize, effectiveOverlap)
        : [],
    [docText, mode, chunkSize, effectiveOverlap]
  );

  const totalChunkChars = chunks.reduce((sum, c) => sum + c.text.length, 0);
  const avgChunkSize = chunks.length > 0 ? Math.round(totalChunkChars / chunks.length) : 0;
  const overheadPct =
    docText.length > 0 ? Math.max(0, Math.round(((totalChunkChars - docText.length) / docText.length) * 100)) : 0;

  const toggleOpt = (key: keyof CleanOptions) => {
    setOpts((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="rag-stage prep-stage" aria-label="Interactive Text Preprocessing Playground">
      <div className="rag-stage__head">
        <div>
          <div className="tokz-title-row">
            <h2 className="rag-stage__title">Text Preprocessing Playground</h2>
            <span className="tokz-engine-badge is-exact">Live in browser</span>
          </div>
          <p className="rag-stage__sub">
            Clean noisy HTML/logs or test recursive vs fixed-character chunking with live overlap highlighting.
          </p>
        </div>
      </div>

      <div className="tokz-tabs-row">
        <div className="rag-step-tabs" role="tablist" aria-label="Preprocessing lab sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cleaning'}
            className={`rag-step-tab ${activeTab === 'cleaning' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('cleaning')}
          >
            <span className="rag-step-tab__num">01</span>
            <Sparkles size={13} aria-hidden="true" />
            <span>Text Cleaning</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'chunking'}
            className={`rag-step-tab ${activeTab === 'chunking' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('chunking')}
          >
            <span className="rag-step-tab__num">02</span>
            <Scissors size={13} aria-hidden="true" />
            <span>Chunking & Overlap</span>
          </button>
        </div>
      </div>

      <div className="rag-stage__body">
        {activeTab === 'cleaning' && (
          <div className="prep-body">
            <div className="prep-toolbar">
              <div className="prep-presets">
                <span className="prep-label">Preset:</span>
                {CLEANING_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`blog-preset-btn ${rawText === p.text ? 'is-active' : ''}`}
                    onClick={() => setRawText(p.text)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="prep-reset-btn"
                onClick={() => {
                  setRawText(CLEANING_PRESETS[0].text);
                  setOpts(DEFAULT_OPTS);
                }}
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>

            <div className="prep-toggles" role="group" aria-label="Cleaning steps">
              {(
                [
                  ['stripHtml', 'Strip HTML tags'],
                  ['stripUrls', 'Remove URLs'],
                  ['lowercase', 'Lowercase'],
                  ['collapseSpaces', 'Collapse spaces'],
                  ['collapseLines', 'Collapse blank lines'],
                  ['stripEmojis', 'Remove emojis / non-ASCII'],
                  ['stripPunct', 'Remove punctuation (avoid for LLMs)'],
                ] as [keyof CleanOptions, string][]
              ).map(([key, label]) => (
                <label key={key} className={`prep-toggle ${opts[key] ? 'is-on' : ''} ${key === 'stripPunct' ? 'is-warn' : ''}`}>
                  <input type="checkbox" checked={opts[key]} onChange={() => toggleOpt(key)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <div className="prep-metrics">
              <div className="prep-metric">
                <span>Raw chars</span>
                <strong>{rawChars}</strong>
              </div>
              <div className="prep-metric">
                <span>Clean chars</span>
                <strong>{cleanChars}</strong>
              </div>
              <div className="prep-metric is-ok">
                <span>Noise removed</span>
                <strong>{savedPct}%</strong>
              </div>
              <div className="prep-metric is-accent">
                <span>Est. tokens saved</span>
                <strong>~{tokSaved}</strong>
              </div>
            </div>

            <div className="prep-split">
              <div className="prep-pane">
                <div className="prep-pane__head">
                  <span>Raw Input</span>
                  <span className="prep-pane__meta">{rawChars} chars · ~{estTokens(rawText)} tok</span>
                </div>
                <textarea
                  className="prep-textarea"
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  rows={8}
                  aria-label="Raw text input"
                />
              </div>

              <div className="prep-pane is-output">
                <div className="prep-pane__head">
                  <span>Cleaned Output</span>
                  <span className="prep-pane__meta">{cleanChars} chars · ~{estTokens(cleanResult.cleaned)} tok</span>
                </div>
                <pre className="prep-output">{cleanResult.cleaned || '(empty output)'}</pre>
              </div>
            </div>

            {cleanResult.stats.length > 0 && (
              <div className="prep-trace">
                <span className="prep-label">Pipeline trace:</span>
                {cleanResult.stats.map((s) => (
                  <span key={s.label} className="prep-trace-chip">
                    {s.label}: <strong>{s.count}</strong>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'chunking' && (
          <div className="prep-body">
            <div className="prep-toolbar">
              <div className="prep-presets">
                <span className="prep-label">Document:</span>
                {CHUNK_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`blog-preset-btn ${docText === p.text ? 'is-active' : ''}`}
                    onClick={() => setDocText(p.text)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="prep-mode-group">
                <button
                  type="button"
                  className={`blog-preset-btn ${mode === 'recursive' ? 'is-active' : ''}`}
                  onClick={() => setMode('recursive')}
                >
                  Recursive
                </button>
                <button
                  type="button"
                  className={`blog-preset-btn ${mode === 'fixed' ? 'is-active' : ''}`}
                  onClick={() => setMode('fixed')}
                >
                  Fixed chars
                </button>
              </div>
            </div>

            <div className="prep-sliders">
              <label className="blog-slider">
                <span>chunk_size</span>
                <strong>{chunkSize} chars</strong>
                <input
                  type="range"
                  min={80}
                  max={400}
                  step={10}
                  value={chunkSize}
                  onChange={(e) => setChunkSize(Number(e.target.value))}
                />
              </label>
              <label className="blog-slider">
                <span>chunk_overlap</span>
                <strong>{effectiveOverlap} chars</strong>
                <input
                  type="range"
                  min={0}
                  max={Math.min(120, Math.max(0, chunkSize - 20))}
                  step={5}
                  value={effectiveOverlap}
                  onChange={(e) => setChunkOverlap(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="prep-metrics">
              <div className="prep-metric">
                <span>Total chunks</span>
                <strong>{chunks.length}</strong>
              </div>
              <div className="prep-metric">
                <span>Avg chunk size</span>
                <strong>{avgChunkSize} ch</strong>
              </div>
              <div className="prep-metric is-ok">
                <span>Est. indexed tokens</span>
                <strong>~{estTokens(chunks.map((c) => c.text).join(''))}</strong>
              </div>
              <div className="prep-metric is-accent">
                <span>Overlap overhead</span>
                <strong>+{overheadPct}%</strong>
              </div>
            </div>

            <div className="prep-pane">
              <div className="prep-pane__head">
                <span>Source Document</span>
                <span className="prep-pane__meta">{docText.length} chars — edit freely to see chunks update live</span>
              </div>
              <textarea
                className="prep-textarea"
                value={docText}
                onChange={(e) => setDocText(e.target.value)}
                rows={5}
                aria-label="Source document for chunking"
              />
            </div>

            <div className="prep-chunks-head">
              <span className="prep-label">Generated chunks ({chunks.length})</span>
              <span className="prep-overlap-key">
                <i /> Highlighted prefix = overlap carried from previous chunk
              </span>
            </div>

            <div className="prep-chunks-grid">
              {chunks.map((chunk) => {
                const rest = chunk.text.slice(chunk.overlapPrefix.length);
                const tone = ['coral', 'teal', 'amber', 'lavender'][chunk.index % 4];
                return (
                  <article key={chunk.index} className={`prep-chunk-card tone-${tone}`}>
                    <header className="prep-chunk-card__head">
                      <span className="prep-chunk-card__badge">
                        Chunk {String(chunk.index + 1).padStart(2, '0')}
                      </span>
                      <span className="prep-chunk-card__meta">
                        {chunk.text.length} ch · ~{estTokens(chunk.text)} tok
                        {chunk.overlapPrefix ? ` · ${chunk.overlapPrefix.length} ov` : ''}
                      </span>
                    </header>
                    <p className="prep-chunk-card__text">
                      {chunk.overlapPrefix && (
                        <mark className="prep-overlap-hl">{chunk.overlapPrefix}</mark>
                      )}
                      {rest}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
