import { useState } from 'react';

const MATRIX_DIM = 4096;

export function LoraRankWidget() {
  const [rank, setRank] = useState(16);
  const [qlora, setQlora] = useState(false);

  const fullParams = MATRIX_DIM * MATRIX_DIM;
  const loraParams = 2 * MATRIX_DIM * rank;
  const pctTrainable = ((loraParams / fullParams) * 100).toFixed(2);

  // Illustrative memory for a 7B model's base weights (FP16 ~14 GB, 4-bit ~3.5 GB)
  const baseGb = qlora ? 3.5 : 14.0;
  const adapterBarWidth = Math.max(10, Math.min(48, Math.round((rank / 64) * 48)));

  return (
    <div className="blog-widget" aria-label="Interactive LoRA and QLoRA matrix visual">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · W + s · (B × A)</span>
          <h3 className="blog-widget__title">Adjust low-rank r to see trainable weights shrink</h3>
        </div>
        <div className="blog-preset-row">
          <button
            type="button"
            className={`blog-preset-btn ${!qlora ? 'is-active' : ''}`}
            onClick={() => setQlora(false)}
          >
            LoRA (FP16 base)
          </button>
          <button
            type="button"
            className={`blog-preset-btn ${qlora ? 'is-active' : ''}`}
            onClick={() => setQlora(true)}
          >
            QLoRA (4-bit base)
          </button>
        </div>
      </div>

      <div className="lora-visual" role="img" aria-label="Frozen W matrix plus low-rank B and A adapters">
        <div className={`lora-box is-frozen ${qlora ? 'is-quant' : ''}`}>
          <span className="lora-box__title">Frozen W</span>
          <span className="lora-box__dim">4096 × 4096</span>
          <span className="lora-box__tag">{qlora ? '4-bit (~3.5 GB / 7B)' : 'FP16 (~14 GB / 7B)'}</span>
        </div>

        <span className="lora-op">+ s ·</span>

        <div className="lora-pair">
          <div className="lora-box is-adapter" style={{ width: adapterBarWidth + 46, height: 108 }}>
            <span className="lora-box__title">B</span>
            <span className="lora-box__dim">4096×{rank}</span>
          </div>
          <span className="lora-op">×</span>
          <div className="lora-box is-adapter" style={{ width: 108, height: adapterBarWidth + 32 }}>
            <span className="lora-box__title">A</span>
            <span className="lora-box__dim">{rank}×4096</span>
          </div>
        </div>
      </div>

      <label className="blog-slider" style={{ marginTop: 12 }}>
        <span>Adapter rank (r)</span>
        <strong>r = {rank}</strong>
        <input type="range" min={4} max={64} step={4} value={rank} onChange={(e) => setRank(Number(e.target.value))} />
      </label>

      <div className="blog-widget__status is-ok">
        <span>
          Trainable params per layer: <strong>{loraParams.toLocaleString()}</strong> vs {fullParams.toLocaleString()} full
        </span>
        <span>
          Only <strong>{pctTrainable}%</strong> updated · base weights ~{baseGb} GB (7B)
        </span>
      </div>
    </div>
  );
}
