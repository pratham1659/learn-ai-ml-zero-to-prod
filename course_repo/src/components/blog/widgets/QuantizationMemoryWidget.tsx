import { useState } from 'react';

const MODEL_SIZES = [
  { label: '7B', paramsB: 7 },
  { label: '13B', paramsB: 13 },
  { label: '70B', paramsB: 70 },
];

const PRECISIONS = [
  { id: 'fp16', label: '16-bit (FP16 / BF16)', bytes: 2, cls: 'is-coral', note: 'Highest numerical fidelity; highest weight memory' },
  { id: 'int8', label: '8-bit quantized (INT8)', bytes: 1, cls: 'is-teal', note: '~2× smaller weights; kernel & quality vary' },
  { id: 'int4', label: '4-bit quantized (INT4)', bytes: 0.5, cls: 'is-amber', note: '~4× smaller weights; higher accuracy risk' },
];

export function QuantizationMemoryWidget() {
  const [paramsB, setParamsB] = useState(7);
  const maxGb = paramsB * 2; // FP16 baseline

  return (
    <div className="blog-widget" aria-label="Interactive model quantization memory chart">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Weight Memory Footprint (Approx.)</span>
          <h3 className="blog-widget__title">Compare FP16 vs 8-bit vs 4-bit weight storage</h3>
        </div>
        <div className="blog-preset-row">
          {MODEL_SIZES.map((m) => (
            <button
              key={m.label}
              type="button"
              className={`blog-preset-btn ${paramsB === m.paramsB ? 'is-active' : ''}`}
              onClick={() => setParamsB(m.paramsB)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="quant-bars">
        {PRECISIONS.map((p) => {
          const gb = paramsB * p.bytes;
          return (
            <div key={p.id} className="quant-row">
              <div className="quant-meta">
                <strong>{p.label}</strong>
                <span>{p.note}</span>
              </div>
              <div className="kv-bar-track">
                <div className={`kv-bar-fill ${p.cls}`} style={{ width: `${(gb / maxGb) * 100}%` }} />
              </div>
              <span className="kv-bar-val">~{gb.toFixed(1)} GB</span>
            </div>
          );
        })}
      </div>

      <div className="blog-widget__status is-neutral">
        <span>Weights-only estimate (~bytes × params)</span>
        <span>KV cache, activations, and runtime overhead add extra VRAM</span>
      </div>
    </div>
  );
}
