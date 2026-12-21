import { useState } from 'react';
import type { TransformerStageData, TransformerStageStep } from '../../types/transformer';

interface SceneProps {
  data: TransformerStageData;
  step: TransformerStageStep;
  stepIndex: number;
}

const HEAT_BG = (val: number, max = 1) => {
  const ratio = Math.max(0, Math.min(1, max > 0 ? val / max : 0));
  const alpha = (0.1 + ratio * 0.78).toFixed(2);
  return `color-mix(in srgb, var(--role-b) ${Math.round(Number(alpha) * 100)}%, var(--face))`;
};

const HEAT_BG_A = (val: number, max = 1) => {
  const ratio = Math.max(0, Math.min(1, max > 0 ? val / max : 0));
  return `color-mix(in srgb, var(--role-a) ${Math.round((0.12 + ratio * 0.76) * 100)}%, var(--face))`;
};

/* =========================================================
   1. High-Level Encoder–Decoder Stack
   ========================================================= */
function EncDecOverviewScene({ data, step }: SceneProps) {
  const [archOverride, setArchOverride] = useState<'enc-dec' | 'enc-only' | 'dec-only' | null>(null);
  const mode = archOverride ?? step.archMode ?? 'enc-dec';
  const active = new Set(step.activeBlocks ?? []);
  const showEnc = mode !== 'dec-only';
  const showDec = mode !== 'enc-only';
  const showCross = mode === 'enc-dec';

  const modeMeta = {
    'enc-dec': 'T5 / Original Paper — Translate & Summarize',
    'enc-only': 'BERT — Classify, Embed & Understand',
    'dec-only': 'GPT / Claude / LLaMA — Generate Next Token',
  }[mode];

  return (
    <div className="tf-scene tf-overview">
      <div className="tf-mode-bar" role="group" aria-label="Architecture family filter">
        {(
          [
            ['enc-dec', 'Encoder–Decoder'],
            ['enc-only', 'Encoder-Only (BERT)'],
            ['dec-only', 'Decoder-Only (GPT)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`tf-pill-btn ${mode === id ? 'is-active' : ''}`}
            onClick={() => setArchOverride(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="tf-overview-grid">
        {/* Encoder Stack */}
        <div className={`tf-stack-col ${!showEnc ? 'is-dimmed' : ''}`}>
          <div className={`tf-io-chip ${active.has('inputs') ? 'is-hot-b' : ''}`}>
            Input Tokens: {data.tokens.join(' · ')}
          </div>
          <div className="tf-arrow-up" aria-hidden="true">↑</div>
          <div className={`tf-stack-shell tf-stack-shell--enc ${active.has('encoder') ? 'is-pulse-b' : ''}`}>
            <div className="tf-stack-badge tf-stack-badge--b">ENCODER × 6</div>
            <div className="tf-stack-layers">
              {[6, 5, 4, 3, 2, 1].map((n) => (
                <div
                  key={n}
                  className={`tf-layer-card tf-layer-card--enc ${
                    n === 6 && active.has('enc-top') ? 'is-hot-b' : ''
                  } ${n === 1 && active.has('enc-bottom') ? 'is-hot-b' : ''}`}
                >
                  <span className="tf-layer-num">E{n}</span>
                  <div className="tf-layer-sub">
                    <span className={`tf-sub-pill ${active.has('self-attn') ? 'is-lit-b' : ''}`}>
                      Self-Attn
                    </span>
                    <span className={`tf-sub-pill ${active.has('ffn') ? 'is-lit-c' : ''}`}>
                      Feed-Forward
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cross-Attention K/V Bridge SVG */}
        <div className={`tf-kv-bridge ${!showCross ? 'is-dimmed' : ''}`}>
          <svg viewBox="0 0 110 260" className="tf-kv-svg" aria-hidden="true">
            {[46, 86, 126, 166, 206, 240].map((ty, idx) => (
              <path
                key={idx}
                d={`M 4 36 C 56 36, 48 ${ty}, 106 ${ty}`}
                fill="none"
                stroke={active.has('kv-bridge') ? 'var(--role-c)' : 'var(--wire)'}
                strokeWidth={active.has('kv-bridge') ? 2.4 : 1.4}
                strokeDasharray="5 4"
                className={active.has('kv-bridge') ? 'tf-dash-flow' : ''}
              />
            ))}
            <circle cx={4} cy={36} r={5} fill="var(--role-b)" stroke="var(--ink)" strokeWidth={1.5} />
          </svg>
          <span className={`tf-kv-chip ${active.has('kv-bridge') ? 'is-hot-c' : ''}`}>
            K, V vectors
          </span>
        </div>

        {/* Decoder Stack */}
        <div className={`tf-stack-col ${!showDec ? 'is-dimmed' : ''}`}>
          <div className={`tf-io-chip tf-io-chip--out ${active.has('output') ? 'is-hot-a' : ''}`}>
            Linear → Softmax → Next Token
          </div>
          <div className="tf-arrow-up" aria-hidden="true">↑</div>
          <div className={`tf-stack-shell tf-stack-shell--dec ${active.has('decoder') ? 'is-pulse-a' : ''}`}>
            <div className="tf-stack-badge tf-stack-badge--a">DECODER × 6</div>
            <div className="tf-stack-layers">
              {[6, 5, 4, 3, 2, 1].map((n) => (
                <div
                  key={n}
                  className={`tf-layer-card tf-layer-card--dec ${
                    active.has('dec-loop') && n === 6 ? 'is-hot-a' : ''
                  }`}
                >
                  <span className="tf-layer-num">D{n}</span>
                  <div className="tf-layer-sub">
                    <span className={`tf-sub-pill ${active.has('masked') ? 'is-lit-a' : ''}`}>
                      Masked
                    </span>
                    <span
                      className={`tf-sub-pill ${!showCross ? 'is-struck' : ''} ${
                        active.has('cross-attn') && showCross ? 'is-lit-c' : ''
                      }`}
                    >
                      Cross
                    </span>
                    <span className={`tf-sub-pill ${active.has('ffn') ? 'is-lit-c' : ''}`}>
                      FFN
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="tf-arrow-up" aria-hidden="true">↑</div>
          <div className={`tf-io-chip ${active.has('shifted') ? 'is-hot-a' : ''}`}>
            Shifted Output: {(data.outputTokens ?? ['<BOS>', 'pod', '503']).join(' · ')}
          </div>
        </div>
      </div>

      <div className="tf-scene-foot">{modeMeta}</div>
    </div>
  );
}

/* =========================================================
   2. Embeddings + Sine/Cosine Positional Encoding
   ========================================================= */
function EmbeddingsPosScene({ data, step }: SceneProps) {
  const tokens = data.tokens;
  const embs = data.embeddings ?? [
    [0.82, -0.35, 0.44, 0.19],
    [0.14, 0.91, -0.28, 0.65],
    [-0.56, 0.22, 0.78, 0.11],
    [0.37, 0.49, 0.15, -0.84],
  ];
  // Classic Vaswani sinusoid values across 4 toy dimensions
  const posEnc = tokens.map((_, pos) =>
    [0, 1, 2, 3].map((d) => {
      const denom = Math.pow(100, (2 * Math.floor(d / 2)) / 4);
      return Number((d % 2 === 0 ? Math.sin(pos / denom) : Math.cos(pos / denom)).toFixed(2));
    })
  );
  const showPos = ['position', 'add', 'ready'].includes(step.phase);
  const showSum = ['add', 'ready'].includes(step.phase);
  const focusIdx = step.focusTokenIdx ?? -1;

  const wavePath = (freq: number, isCos: boolean) => {
    const pts: string[] = [];
    for (let x = 0; x <= 260; x += 6) {
      const t = (x / 260) * Math.PI * 2 * freq;
      const y = 32 - (isCos ? Math.cos(t) : Math.sin(t)) * 20;
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="tf-scene tf-emb">
      <div className="tf-emb-grid">
        <div className="tf-vec-card">
          <div className="tf-vec-card__head tf-head-b">Token Embeddings (X)</div>
          {tokens.map((tok, r) => (
            <div
              key={tok + r}
              className={`tf-vec-row ${focusIdx === r ? 'is-focus' : ''} ${
                step.phase === 'embed' ? 'tf-pop-row' : ''
              }`}
              style={{ animationDelay: `${r * 65}ms` }}
            >
              <span className="tf-tok-tag">{tok}</span>
              <div className="tf-num-strip">
                {embs[r].map((v, c) => (
                  <span
                    key={c}
                    className="tf-num-cell"
                    style={{
                      background: v >= 0
                        ? `color-mix(in srgb, var(--role-b) ${Math.round(Math.abs(v) * 65 + 10)}%, var(--face))`
                        : `color-mix(in srgb, var(--role-a) ${Math.round(Math.abs(v) * 58 + 10)}%, var(--face))`,
                    }}
                  >
                    {v.toFixed(2)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`tf-op-circle ${showPos ? 'is-lit-c' : ''}`} aria-hidden="true">
          +
        </div>

        <div className={`tf-vec-card ${!showPos ? 'is-dimmed' : ''}`}>
          <div className="tf-vec-card__head tf-head-c">Positional Encoding (PE)</div>
          {tokens.map((_, r) => (
            <div
              key={r}
              className={`tf-vec-row ${focusIdx === r ? 'is-focus' : ''} ${
                step.phase === 'position' ? 'tf-pop-row' : ''
              }`}
              style={{ animationDelay: `${r * 65}ms` }}
            >
              <span className="tf-tok-tag tf-tok-tag--pos">pos {r}</span>
              <div className="tf-num-strip">
                {posEnc[r].map((v, c) => (
                  <span
                    key={c}
                    className="tf-num-cell"
                    style={{
                      background: `color-mix(in srgb, var(--role-c) ${Math.round(Math.abs(v) * 60 + 12)}%, var(--face))`,
                    }}
                  >
                    {v >= 0 ? `+${v.toFixed(2)}` : v.toFixed(2)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`tf-op-circle ${showSum ? 'is-lit-a' : ''}`} aria-hidden="true">
          =
        </div>

        <div className={`tf-vec-card ${!showSum ? 'is-dimmed' : ''}`}>
          <div className="tf-vec-card__head tf-head-a">Encoder Input (X + PE)</div>
          {tokens.map((tok, r) => (
            <div
              key={tok + r}
              className={`tf-vec-row ${focusIdx === r ? 'is-focus' : ''} ${
                showSum ? 'tf-pop-row' : ''
              }`}
              style={{ animationDelay: `${r * 70}ms` }}
            >
              <span className="tf-tok-tag tf-tok-tag--out">{tok}</span>
              <div className="tf-num-strip">
                {embs[r].map((v, c) => {
                  const sum = v + posEnc[r][c];
                  return (
                    <span
                      key={c}
                      className={`tf-num-cell ${showSum ? 'is-rr-flash-soft' : ''}`}
                    >
                      {sum.toFixed(2)}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Sinusoid Wavelength Strip */}
      <div className={`tf-wave-card ${showPos ? 'is-active' : ''}`}>
        <div className="tf-wave-label">
          <span>Sine / Cosine Wavelengths</span>
          <span className="tf-wave-meta">fast waves = nearby order · slow waves = long-range</span>
        </div>
        <svg viewBox="0 0 260 64" className="tf-wave-svg" aria-label="Positional encoding sine and cosine waves">
          <line x1={0} y1={32} x2={260} y2={32} stroke="var(--line-strong)" strokeWidth={1} strokeDasharray="3 3" />
          <path d={wavePath(1, false)} fill="none" stroke="var(--role-b)" strokeWidth={2.2} className="tf-wave-draw" />
          <path d={wavePath(2.4, true)} fill="none" stroke="var(--role-c)" strokeWidth={2} className="tf-wave-draw" />
          <path d={wavePath(4.5, false)} fill="none" stroke="var(--role-a)" strokeWidth={1.6} opacity={0.85} className="tf-wave-draw" />
          {[0, 1, 2, 3].map((p) => {
            const x = 22 + p * 72;
            return (
              <g key={p}>
                <line x1={x} y1={6} x2={x} y2={58} stroke={focusIdx === p ? 'var(--accent)' : 'var(--line)'} strokeWidth={focusIdx === p ? 2 : 1} />
                <circle cx={x} cy={32 - Math.sin((x / 260) * Math.PI * 2) * 20} r={focusIdx === p ? 4.5 : 3} fill="var(--role-b)" stroke="var(--ink)" strokeWidth={1.2} />
                <text x={x} y={62} textAnchor="middle" fontSize={8} fontFamily="var(--font-mono)" fill="var(--muted)">
                  {tokens[p]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* =========================================================
   3. Self-Attention Step-by-Step: Q, K, V Vectors
   ========================================================= */
function QkvVectorsScene({ data, step }: SceneProps) {
  const tokens = data.tokens;
  const focusIdx = step.focusTokenIdx ?? 2; // default focus: "it"
  const rawRow = (data.rawScores ?? [[1.2, 1.8, 4.1, 1.4]])[Math.min(focusIdx, (data.rawScores?.length ?? 1) - 1)] ?? [1.2, 5.4, 2.1, 1.6];
  const scaledRow = rawRow.map((v) => Number((v / Math.sqrt(64)).toFixed(2)));
  const softRow = (data.attentionWeights ?? [[0.06, 0.72, 0.14, 0.08]])[Math.min(focusIdx, (data.attentionWeights?.length ?? 1) - 1)] ?? [0.06, 0.72, 0.14, 0.08];

  const isPhase = (...p: string[]) => p.includes(step.phase);

  return (
    <div className="tf-scene tf-qkv">
      <div className="tf-qkv-cols">
        {/* Col 1: Tokens & Embeddings */}
        <div className="tf-qkv-col">
          <div className="tf-col-title">1. Input X</div>
          {tokens.map((tok, i) => (
            <div key={tok + i} className={`tf-qkv-tok ${i === focusIdx ? 'is-focus' : ''}`}>
              <span className="tf-tok-tag">{tok}</span>
              <div className="tf-mini-bars">
                {[42, 76, 54].map((w, j) => (
                  <span key={j} style={{ width: `${w}%` }} className="tf-mini-bar tf-bar-stone" />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Col 2: Q, K, V Projections */}
        <div className={`tf-qkv-col ${isPhase('embed') ? 'is-dimmed' : ''}`}>
          <div className="tf-col-title">2. Project × W_Q, W_K, W_V</div>
          {tokens.map((tok, i) => (
            <div key={tok + i} className={`tf-qkv-trio ${i === focusIdx ? 'is-focus' : ''}`}>
              <span className={`tf-vec-chip tf-chip-a ${i === focusIdx && isPhase('project', 'score') ? 'is-pop' : ''}`}>
                Q{i + 1}
              </span>
              <span className={`tf-vec-chip tf-chip-b ${isPhase('project', 'score') ? 'is-pop' : ''}`}>
                K{i + 1}
              </span>
              <span className={`tf-vec-chip tf-chip-c ${isPhase('weighted') ? 'is-pop' : ''}`}>
                V{i + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Col 3: Dot-Product Score & Scale */}
        <div className={`tf-qkv-col ${isPhase('embed', 'project') ? 'is-dimmed' : ''}`}>
          <div className="tf-col-title">
            {isPhase('scale', 'softmax', 'weighted') ? '3. Score ÷ √d_k' : '3. Q · K Score'}
          </div>
          {tokens.map((tok, i) => {
            const val = isPhase('scale', 'softmax', 'weighted') ? scaledRow[i] : rawRow[i];
            const isTop = i === softRow.indexOf(Math.max(...softRow));
            return (
              <div key={tok + i} className={`tf-score-row ${isTop && !isPhase('embed', 'project') ? 'is-winner' : ''}`}>
                <span className="tf-score-label">
                  Q{focusIdx + 1}·K{i + 1}
                </span>
                <span className="tf-score-num">{val.toFixed(2)}</span>
              </div>
            );
          })}
        </div>

        {/* Col 4: Softmax + Weighted Value Sum */}
        <div className={`tf-qkv-col tf-qkv-col--wide ${isPhase('embed', 'project', 'score', 'scale') ? 'is-dimmed' : ''}`}>
          <div className="tf-col-title">4. Softmax × V → z</div>
          {tokens.map((tok, i) => {
            const pct = Math.round((softRow[i] ?? 0) * 100);
            return (
              <div key={tok + i} className="tf-soft-row">
                <span className="tf-soft-tok">{tok}</span>
                <div className="tf-bar-track">
                  <div
                    className={`tf-bar-fill ${pct > 45 ? 'is-b' : 'is-c'}`}
                    style={{ width: isPhase('softmax', 'weighted') ? `${pct}%` : '4%' }}
                  />
                </div>
                <span className="tf-soft-pct">{softRow[i].toFixed(2)}</span>
              </div>
            );
          })}
          {isPhase('weighted') && (
            <div className="tf-output-z tf-pop-row">
              <strong>z({tokens[focusIdx]})</strong> = Σ weight × V<sub>i</sub>
            </div>
          )}
        </div>
      </div>

      {step.callout && <div className="tf-scene-foot">{step.callout}</div>}
    </div>
  );
}

/* =========================================================
   4. Matrix Form & Scaled Dot-Product Heatmap
   ========================================================= */
function MatrixAttentionScene({ data, step }: SceneProps) {
  const [hoverCell, setHoverCell] = useState<{ r: number; c: number } | null>(null);
  const tokens = data.tokens;
  const raw = data.rawScores ?? [
    [3.8, 1.9, 1.2, 1.5],
    [1.6, 4.9, 2.2, 2.8],
    [0.9, 5.6, 2.5, 1.8],
    [1.2, 3.7, 1.4, 4.2],
  ];
  const scaled = data.scaledScores ?? raw.map((row) => row.map((v) => Number((v / 2).toFixed(2))));
  const weights = data.attentionWeights ?? [
    [0.54, 0.19, 0.13, 0.14],
    [0.10, 0.56, 0.15, 0.19],
    [0.05, 0.72, 0.14, 0.09],
    [0.09, 0.34, 0.10, 0.47],
  ];

  const matrix =
    step.phase === 'softmax' || step.phase === 'output'
      ? weights
      : step.phase === 'scale'
        ? scaled
        : raw;
  const maxVal = step.phase === 'softmax' || step.phase === 'output' ? 0.75 : step.phase === 'scale' ? 3.0 : 6.0;
  const activeLabel =
    step.phase === 'softmax' || step.phase === 'output'
      ? 'softmax(Q·Kᵀ / √d_k)'
      : step.phase === 'scale'
        ? '(Q·Kᵀ) ÷ √d_k'
        : 'Q · Kᵀ (raw scores)';

  return (
    <div className="tf-scene tf-matrix">
      {/* Top Shape Strip */}
      <div className="tf-shape-strip">
        <div className={`tf-mat-pill ${step.phase === 'pack' ? 'is-hot-a' : ''}`}>
          <strong>Q</strong>
          <span>[4 × 64]</span>
        </div>
        <span className="tf-shape-op">×</span>
        <div className={`tf-mat-pill ${step.phase === 'pack' ? 'is-hot-b' : ''}`}>
          <strong>Kᵀ</strong>
          <span>[64 × 4]</span>
        </div>
        <span className="tf-shape-op">→</span>
        <div className={`tf-mat-pill ${['scores', 'scale', 'softmax'].includes(step.phase) ? 'is-hot-c' : ''}`}>
          <strong>Weights</strong>
          <span>[4 × 4]</span>
        </div>
        <span className="tf-shape-op">×</span>
        <div className={`tf-mat-pill ${step.phase === 'output' ? 'is-hot-b' : ''}`}>
          <strong>V</strong>
          <span>[4 × 64]</span>
        </div>
        <span className="tf-shape-op">=</span>
        <div className={`tf-mat-pill ${step.phase === 'output' ? 'is-hot-a' : ''}`}>
          <strong>Z</strong>
          <span>[4 × 64]</span>
        </div>
      </div>

      {/* Live 4×4 Heatmap */}
      <div className="tf-heat-wrap">
        <div className="tf-heat-head">
          <span className="tf-heat-title">{activeLabel}</span>
          <span className="tf-heat-hover">
            {hoverCell
              ? `${tokens[hoverCell.r]} → ${tokens[hoverCell.c]} : ${matrix[hoverCell.r][hoverCell.c].toFixed(2)}`
              : 'hover any cell to inspect'}
          </span>
        </div>
        <div className="tf-heat-grid">
          <div className="tf-heat-corner">Q \ K</div>
          {tokens.map((t, c) => (
            <div key={`col-${c}`} className="tf-heat-axis">
              {t}
            </div>
          ))}
          {tokens.map((rowTok, r) => (
            <div key={`row-${r}`} className="tf-heat-row-group">
              <div className="tf-heat-axis tf-heat-axis--row">{rowTok}</div>
              {matrix[r].map((val, c) => {
                const isHover = hoverCell?.r === r && hoverCell?.c === c;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    className={`tf-heat-cell ${isHover ? 'is-hover' : ''}`}
                    style={{
                      background:
                        step.phase === 'softmax' || step.phase === 'output'
                          ? HEAT_BG(val, maxVal)
                          : HEAT_BG_A(val, maxVal),
                    }}
                    onMouseEnter={() => setHoverCell({ r, c })}
                    onMouseLeave={() => setHoverCell(null)}
                    onFocus={() => setHoverCell({ r, c })}
                  >
                    {val.toFixed(2)}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. Multi-Head Attention
   ========================================================= */
function MultiHeadScene({ data, step }: SceneProps) {
  const heads = data.heads ?? [];
  const [pickedHead, setPickedHead] = useState<number | null>(null);
  const activeHeadIdx = pickedHead ?? step.focusHeadIdx ?? 0;
  const activeHead = heads[activeHeadIdx];
  const tokens = data.tokens;
  const focusTokenIdx = step.focusTokenIdx ?? 2;

  return (
    <div className="tf-scene tf-mha">
      <div className="tf-mha-flow">
        <div className={`tf-mha-box tf-mha-box--in ${step.phase === 'split' ? 'is-hot-b' : ''}`}>
          <strong>X</strong>
          <span>[4 × 512]</span>
        </div>

        <div className="tf-mha-arrow">→</div>

        <div className="tf-mha-heads">
          {heads.map((h, idx) => {
            const isSel = idx === activeHeadIdx;
            return (
              <button
                key={h.id}
                type="button"
                className={`tf-head-card tf-head-card--${h.tone} ${isSel ? 'is-selected' : ''} ${
                  step.phase === 'parallel' ? 'is-pulse-soft' : ''
                }`}
                onClick={() => setPickedHead(idx)}
              >
                <div className="tf-head-card__title">{h.label}</div>
                <div className="tf-head-card__focus">{h.focus}</div>
                <div className="tf-mini-matrix">
                  {h.weights.map((row, r) =>
                    row.map((v, c) => (
                      <span
                        key={`${r}-${c}`}
                        className="tf-mini-sq"
                        style={{
                          opacity: Math.max(0.18, v),
                          background:
                            h.tone === 'a'
                              ? 'var(--role-a)'
                              : h.tone === 'b'
                                ? 'var(--role-b)'
                                : 'var(--role-c)',
                        }}
                      />
                    ))
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="tf-mha-arrow">→</div>

        <div className={`tf-mha-box ${step.phase === 'concat' ? 'is-hot-c' : ''}`}>
          <strong>Concat</strong>
          <span>Z₀‖Z₁‖Z₂</span>
        </div>

        <div className="tf-mha-arrow">→</div>

        <div className={`tf-mha-box tf-mha-box--out ${step.phase === 'project' ? 'is-hot-a' : ''}`}>
          <strong>× W_O</strong>
          <span>[4 × 512]</span>
        </div>
      </div>

      {/* Selected Head Spotlight */}
      {activeHead && (
        <div className="tf-mha-spot">
          <div className="tf-mha-spot__meta">
            <span className={`tf-spot-pill tf-spot-pill--${activeHead.tone}`}>
              {activeHead.label}
            </span>
            <span>
              Token <strong>&ldquo;{tokens[focusTokenIdx]}&rdquo;</strong> attends most to:{' '}
              {tokens
                .map((t, i) => ({ t, w: activeHead.weights[focusTokenIdx]?.[i] ?? 0 }))
                .sort((a, b) => b.w - a.w)
                .slice(0, 2)
                .map((p) => `"${p.t}" (${Math.round(p.w * 100)}%)`)
                .join(' · ')}
            </span>
          </div>
          <div className="tf-mha-arcs">
            {tokens.map((t, i) => {
              const w = activeHead.weights[focusTokenIdx]?.[i] ?? 0;
              return (
                <div key={t + i} className="tf-arc-bar">
                  <span className="tf-arc-tok">{t}</span>
                  <div className="tf-bar-track">
                    <div
                      className={`tf-bar-fill is-${activeHead.tone}`}
                      style={{ width: `${Math.round(w * 100)}%` }}
                    />
                  </div>
                  <span className="tf-soft-pct">{w.toFixed(2)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   6. Residuals, LayerNorm & Feed-Forward Network
   ========================================================= */
function ResidualsFfnScene({ step }: SceneProps) {
  const active = new Set(step.activeBlocks ?? []);
  const normStabilized = ['norm1', 'ffn', 'norm2', 'output'].includes(step.phase);

  return (
    <div className="tf-scene tf-res">
      <div className="tf-res-stage">
        {/* Curved Residual Skip Connections */}
        <svg viewBox="0 0 560 220" className="tf-res-svg" aria-hidden="true">
          {/* Skip 1: around Self-Attention */}
          <path
            d="M 42 110 C 42 28, 224 28, 224 84"
            fill="none"
            stroke={active.has('skip1') ? 'var(--role-b)' : 'var(--wire)'}
            strokeWidth={active.has('skip1') ? 3 : 1.7}
            strokeDasharray="6 4"
            className={active.has('skip1') ? 'tf-dash-flow' : ''}
          />
          <text x={133} y={24} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--role-b-ink)" fontWeight={700}>
            residual: x + Attn(x)
          </text>

          {/* Skip 2: around Feed-Forward */}
          <path
            d="M 282 110 C 282 28, 492 28, 492 84"
            fill="none"
            stroke={active.has('skip2') ? 'var(--role-a)' : 'var(--wire)'}
            strokeWidth={active.has('skip2') ? 3 : 1.7}
            strokeDasharray="6 4"
            className={active.has('skip2') ? 'tf-dash-flow' : ''}
          />
          <text x={387} y={24} textAnchor="middle" fontSize={10} fontFamily="var(--font-mono)" fill="var(--role-a-ink)" fontWeight={700}>
            residual: h + FFN(h)
          </text>
        </svg>

        <div className="tf-res-nodes">
          <div className={`tf-res-node ${active.has('in') ? 'is-hot-b' : ''}`}>
            <strong>x</strong>
            <span>512</span>
          </div>
          <span className="tf-mha-arrow">→</span>
          <div className={`tf-res-node tf-res-node--attn ${active.has('attn') ? 'is-hot-b' : ''}`}>
            <strong>Self-Attn</strong>
            <span>mix context</span>
          </div>
          <span className="tf-mha-arrow">→</span>
          <div className={`tf-res-node tf-res-node--norm ${active.has('norm1') ? 'is-hot-c' : ''}`}>
            <strong>Add &amp; Norm</strong>
            <span>μ=0, σ=1</span>
          </div>
          <span className="tf-mha-arrow">→</span>
          <div className={`tf-res-node tf-res-node--ffn ${active.has('ffn') ? 'is-hot-a' : ''}`}>
            <strong>FFN</strong>
            <span>512→2048→512</span>
          </div>
          <span className="tf-mha-arrow">→</span>
          <div className={`tf-res-node tf-res-node--norm ${active.has('norm2') ? 'is-hot-c' : ''}`}>
            <strong>Add &amp; Norm</strong>
            <span>stable out</span>
          </div>
        </div>
      </div>

      {/* LayerNorm Stabilization Visual */}
      <div className="tf-norm-card">
        <div className="tf-norm-col">
          <span className="tf-norm-label">
            {normStabilized ? 'After LayerNorm (stable μ=0, σ=1)' : 'Before LayerNorm (drifting scale)'}
          </span>
          <div className="tf-norm-bars">
            {(normStabilized ? [44, 58, 36, 62, 48, 52] : [96, 12, 88, 6, 74, 18]).map((h, i) => (
              <div
                key={i}
                className={`tf-norm-bar ${normStabilized ? 'is-b' : 'is-a'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="tf-ffn-mini">
          <span className="tf-norm-label">Position-wise FFN (per token)</span>
          <div className="tf-ffn-shape">
            <span className="tf-ffn-pill">512</span>
            <span>→</span>
            <span className={`tf-ffn-pill is-tall ${active.has('ffn') ? 'is-hot-c' : ''}`}>
              2048 · ReLU
            </span>
            <span>→</span>
            <span className="tf-ffn-pill">512</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   7. Masked Decoder & Linear + Softmax Output
   ========================================================= */
function MaskedDecoderOutScene({ data, step }: SceneProps) {
  const tokens = data.outputTokens ?? ['<BOS>', 'pod', '503', 'retry'];
  const weights = data.maskedWeights ?? [
    [1.0, 0, 0, 0],
    [0.34, 0.66, 0, 0],
    [0.14, 0.52, 0.34, 0],
    [0.08, 0.24, 0.45, 0.23],
  ];
  const vocab = data.vocabItems ?? [
    { token: 'retry', logit: 8.4, prob: 0.72, picked: true },
    { token: 'timeout', logit: 6.1, prob: 0.14 },
    { token: 'alert', logit: 5.2, prob: 0.08 },
    { token: 'drop', logit: 4.1, prob: 0.04 },
    { token: '<EOS>', logit: 3.0, prob: 0.02 },
  ];
  const isMasked = ['mask', 'cross', 'logits', 'softmax'].includes(step.phase);
  const showProbs = ['logits', 'softmax'].includes(step.phase);

  return (
    <div className="tf-scene tf-dec">
      <div className="tf-dec-grid">
        {/* Causal Mask Triangle */}
        <div className="tf-heat-wrap tf-heat-wrap--compact">
          <div className="tf-heat-head">
            <span className="tf-heat-title">
              {isMasked ? 'Causal Mask (future = −∞ → 0.00)' : 'Unmasked Attention'}
            </span>
          </div>
          <div className="tf-heat-grid">
            <div className="tf-heat-corner">dec</div>
            {tokens.map((t, c) => (
              <div key={`c-${c}`} className="tf-heat-axis">
                {t}
              </div>
            ))}
            {tokens.map((rowTok, r) => (
              <div key={`r-${r}`} className="tf-heat-row-group">
                <div className="tf-heat-axis tf-heat-axis--row">{rowTok}</div>
                {tokens.map((_, c) => {
                  const future = c > r;
                  const val = weights[r][c];
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`tf-heat-cell tf-heat-cell--static ${
                        future && isMasked ? 'is-masked-cell' : ''
                      }`}
                      style={
                        future && isMasked
                          ? undefined
                          : { background: HEAT_BG(val || 0.2, 0.85) }
                      }
                    >
                      {future && isMasked ? (step.phase === 'mask' ? '−∞' : '0.00') : val.toFixed(2)}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Linear + Softmax Output Bars */}
        <div className={`tf-logits-card ${!showProbs ? 'is-dimmed' : ''}`}>
          <div className="tf-heat-head">
            <span className="tf-heat-title">
              {step.phase === 'softmax' ? 'Softmax Probabilities' : 'Linear Layer Logits'}
            </span>
            <span className="tf-heat-hover">vocab size: 50k+</span>
          </div>
          <div className="tf-logits-list">
            {vocab.map((item) => {
              const barPct =
                step.phase === 'softmax'
                  ? Math.round(item.prob * 100)
                  : Math.round((item.logit / 10) * 100);
              return (
                <div key={item.token} className={`tf-logit-row ${item.picked && step.phase === 'softmax' ? 'is-picked' : ''}`}>
                  <span className="tf-logit-tok">{item.token}</span>
                  <div className="tf-bar-track">
                    <div
                      className={`tf-bar-fill ${item.picked ? 'is-b' : 'is-c'}`}
                      style={{ width: showProbs ? `${barPct}%` : '6%' }}
                    />
                  </div>
                  <span className="tf-soft-pct">
                    {step.phase === 'softmax' ? item.prob.toFixed(2) : item.logit.toFixed(1)}
                  </span>
                </div>
              );
            })}
          </div>
          {step.phase === 'softmax' && (
            <div className="tf-output-z tf-pop-row">
              argmax → next token: <strong>&ldquo;{vocab.find((v) => v.picked)?.token}&rdquo;</strong>
            </div>
          )}
        </div>
      </div>

      {step.callout && <div className="tf-scene-foot">{step.callout}</div>}
    </div>
  );
}

/* =========================================================
   Scene Dispatcher
   ========================================================= */
export function TransformerScene({ data, step, stepIndex }: SceneProps) {
  switch (data.kind) {
    case 'enc-dec-overview':
      return <EncDecOverviewScene data={data} step={step} stepIndex={stepIndex} />;
    case 'embeddings-pos':
      return <EmbeddingsPosScene data={data} step={step} stepIndex={stepIndex} />;
    case 'qkv-vectors':
      return <QkvVectorsScene data={data} step={step} stepIndex={stepIndex} />;
    case 'matrix-attention':
      return <MatrixAttentionScene data={data} step={step} stepIndex={stepIndex} />;
    case 'multi-head':
      return <MultiHeadScene data={data} step={step} stepIndex={stepIndex} />;
    case 'residuals-ffn':
      return <ResidualsFfnScene data={data} step={step} stepIndex={stepIndex} />;
    case 'masked-decoder-out':
      return <MaskedDecoderOutScene data={data} step={step} stepIndex={stepIndex} />;
  }
}
