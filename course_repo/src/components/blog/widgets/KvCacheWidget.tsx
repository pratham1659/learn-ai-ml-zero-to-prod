import { useState } from 'react';

export function KvCacheWidget() {
  const [promptLen, setPromptLen] = useState(500);
  const [genTokens, setGenTokens] = useState(120);

  // Total token projections across autoregressive decode steps
  let withoutCache = 0;
  for (let i = 0; i < genTokens; i += 1) {
    withoutCache += promptLen + i;
  }
  const withCache = promptLen + genTokens;
  const speedup = (withoutCache / Math.max(1, withCache)).toFixed(1);

  // Illustrative FP16 KV-cache footprint for a small 32-layer, 4096-dim style budget (approx ~0.5 MB/tok)
  const kvMb = ((promptLen + genTokens) * 0.5).toFixed(0);
  const maxBar = Math.max(withoutCache, withCache, 1);

  return (
    <div className="blog-widget" aria-label="Interactive KV cache simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · KV Cache vs Recompute</span>
          <h3 className="blog-widget__title">Compare total K/V projections during generation</h3>
        </div>
      </div>

      <div className="blog-sliders-grid">
        <label className="blog-slider">
          <span>Prompt tokens (prefill)</span>
          <strong>{promptLen.toLocaleString()}</strong>
          <input type="range" min={100} max={2000} step={100} value={promptLen} onChange={(e) => setPromptLen(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Generated tokens (decode)</span>
          <strong>{genTokens.toLocaleString()}</strong>
          <input type="range" min={10} max={400} step={10} value={genTokens} onChange={(e) => setGenTokens(Number(e.target.value))} />
        </label>
      </div>

      <div className="kv-bars">
        <div className="kv-bar-row">
          <span className="kv-bar-label">Without KV cache</span>
          <div className="kv-bar-track">
            <div className="kv-bar-fill is-coral" style={{ width: `${(withoutCache / maxBar) * 100}%` }} />
          </div>
          <span className="kv-bar-val">{withoutCache.toLocaleString()}</span>
        </div>
        <div className="kv-bar-row">
          <span className="kv-bar-label">With KV cache</span>
          <div className="kv-bar-track">
            <div className="kv-bar-fill is-teal" style={{ width: `${Math.max(2, (withCache / maxBar) * 100)}%` }} />
          </div>
          <span className="kv-bar-val">{withCache.toLocaleString()}</span>
        </div>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <strong>{speedup}x fewer</strong> K/V token projections using cached keys & values
        </span>
        <span>Approx. KV memory (illustrative ~0.5 MB/tok): ~{Number(kvMb).toLocaleString()} MB</span>
      </div>
    </div>
  );
}
