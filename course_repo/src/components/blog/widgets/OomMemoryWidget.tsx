import { useState } from 'react';

export function OomMemoryWidget() {
  const [precision, setPrecision] = useState<'fp32' | 'bf16' | 'qlora'>('fp32');
  const [lora, setLora] = useState(false);
  const [ckpt, setCkpt] = useState(false);
  const [batchSize, setBatchSize] = useState(4);

  const weightsGb = precision === 'qlora' ? 4.2 : precision === 'bf16' ? 14 : 28;
  const gradsGb = lora || precision === 'qlora' ? 0.6 : precision === 'bf16' ? 14 : 28;
  const optGb = lora || precision === 'qlora' ? 1.8 : 56; // AdamW FP32 states for 7B full FT
  const actGb = (ckpt ? 1.8 : 7.5) * batchSize;

  const totalGb = weightsGb + gradsGb + optGb + actGb;
  const limitGb = 80;
  const isOom = totalGb > limitGb;
  const scale = Math.max(limitGb + 10, totalGb);

  const pct = (v: number) => `${Math.max(0, (v / scale) * 100).toFixed(1)}%`;

  return (
    <div className="blog-widget" aria-label="Interactive 7B fine-tune 80GB A100 memory debugger">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · 7B Fine-Tune on 80GB A100</span>
          <h3 className="blog-widget__title">Toggle optimizations to fit training inside 80 GB VRAM</h3>
        </div>
        <div className="blog-preset-row">
          {(['fp32', 'bf16', 'qlora'] as const).map((p) => (
            <button
              key={p}
              type="button"
              className={`blog-preset-btn ${precision === p ? 'is-active' : ''}`}
              onClick={() => setPrecision(p)}
            >
              {p === 'fp32' ? 'FP32' : p === 'bf16' ? 'BF16' : 'QLoRA 4-bit'}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-preset-row" style={{ marginBottom: 12 }}>
        <button type="button" className={`blog-preset-btn ${lora ? 'is-active' : ''}`} onClick={() => setLora((v) => !v)}>
          LoRA Adapters: {lora ? 'ON' : 'OFF'}
        </button>
        <button type="button" className={`blog-preset-btn ${ckpt ? 'is-active' : ''}`} onClick={() => setCkpt((v) => !v)}>
          Grad Checkpointing: {ckpt ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          className={`blog-preset-btn ${batchSize === 1 ? 'is-active' : ''}`}
          onClick={() => setBatchSize((b) => (b === 4 ? 1 : 4))}
        >
          Micro-batch: {batchSize}
        </button>
      </div>

      <div className="token-bar" role="img" aria-label={`Estimated VRAM ${totalGb.toFixed(1)} GB of 80 GB`}>
        <div className="token-bar__seg seg-prompt" style={{ width: pct(weightsGb) }} title={`Weights: ${weightsGb} GB`} />
        <div className="token-bar__seg seg-evidence" style={{ width: pct(gradsGb) }} title={`Gradients: ${gradsGb} GB`} />
        <div className="token-bar__seg seg-history" style={{ width: pct(optGb) }} title={`Optimizer: ${optGb} GB`} />
        <div className="token-bar__seg seg-output" style={{ width: pct(actGb) }} title={`Activations: ${actGb} GB`} />
        <div className="token-bar__limit-line" style={{ left: `${(limitGb / scale) * 100}%` }} title="80 GB A100 limit" />
      </div>

      <div className="token-legend">
        <span><i className="seg-prompt" />Weights ({weightsGb.toFixed(1)} GB)</span>
        <span><i className="seg-evidence" />Gradients ({gradsGb.toFixed(1)} GB)</span>
        <span><i className="seg-history" />Optimizer ({optGb.toFixed(1)} GB)</span>
        <span><i className="seg-output" />Activations ({actGb.toFixed(1)} GB)</span>
      </div>

      <div className={`blog-widget__status ${isOom ? 'is-err' : 'is-ok'}`}>
        <span>
          Estimated VRAM: <strong>{totalGb.toFixed(1)} GB</strong> / 80 GB A100
        </span>
        <span>
          {isOom ? `OOM by ${(totalGb - limitGb).toFixed(1)} GB — enable BF16, LoRA, or checkpointing` : `Fits with ${(limitGb - totalGb).toFixed(1)} GB headroom`}
        </span>
      </div>
    </div>
  );
}
