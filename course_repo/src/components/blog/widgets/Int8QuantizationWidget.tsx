import { useState } from 'react';

export function Int8QuantizationWidget() {
  const [mode, setMode] = useState<'symmetric' | 'asymmetric'>('symmetric');
  const [minVal, setMinVal] = useState(-1.2);
  const [maxVal, setMaxVal] = useState(3.4);
  const [sample, setSample] = useState(1.75);

  const safeMax = Math.max(maxVal, minVal + 0.1);
  const qmin = -128;
  const qmax = 127;

  const absMax = Math.max(Math.abs(minVal), Math.abs(safeMax), 0.05);
  const scale = mode === 'symmetric' ? absMax / 127 : (safeMax - minVal) / (qmax - qmin);
  const zeroPoint = mode === 'symmetric' ? 0 : Math.round(qmin - minVal / scale);

  const qRaw = Math.round(sample / scale + zeroPoint);
  const qClamped = Math.max(qmin, Math.min(qmax, qRaw));
  const dequant = (qClamped - zeroPoint) * scale;
  const err = Math.abs(sample - dequant);

  const normPos = (v: number) => `${Math.max(0, Math.min(100, ((v - -5) / 10) * 100)).toFixed(1)}%`;

  return (
    <div className="blog-widget" aria-label="Interactive FP32 to signed INT8 quantization calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · FP32 → Signed INT8</span>
          <h3 className="blog-widget__title">Compare symmetric vs asymmetric scale & zero-point</h3>
        </div>
        <div className="blog-preset-row">
          <button
            type="button"
            className={`blog-preset-btn ${mode === 'symmetric' ? 'is-active' : ''}`}
            onClick={() => setMode('symmetric')}
          >
            Symmetric
          </button>
          <button
            type="button"
            className={`blog-preset-btn ${mode === 'asymmetric' ? 'is-active' : ''}`}
            onClick={() => setMode('asymmetric')}
          >
            Asymmetric
          </button>
        </div>
      </div>

      <div className="quant-axis">
        <div className="quant-range" style={{ left: normPos(minVal), right: `${100 - parseFloat(normPos(safeMax))}%` }} />
        <div className="quant-pin is-zero" style={{ left: normPos(0) }} title="0.0" />
        <div className="quant-pin is-sample" style={{ left: normPos(sample) }} title={`Sample ${sample.toFixed(2)}`} />
        <span className="quant-axis__lbl left">−5.0</span>
        <span className="quant-axis__lbl mid">0</span>
        <span className="quant-axis__lbl right">+5.0</span>
      </div>

      <div className="blog-sliders-grid" style={{ marginTop: 12 }}>
        <label className="blog-slider">
          <span>Observed min</span>
          <strong>{minVal.toFixed(1)}</strong>
          <input type="range" min={-5} max={2} step={0.1} value={minVal} onChange={(e) => setMinVal(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Observed max</span>
          <strong>{safeMax.toFixed(1)}</strong>
          <input type="range" min={-1} max={5} step={0.1} value={safeMax} onChange={(e) => setMaxVal(Number(e.target.value))} />
        </label>
      </div>

      <label className="blog-slider" style={{ marginTop: 10 }}>
        <span>Test FP32 value (try pushing outside range to clip!)</span>
        <strong>{sample.toFixed(2)}</strong>
        <input type="range" min={-5} max={5} step={0.05} value={sample} onChange={(e) => setSample(Number(e.target.value))} />
      </label>

      <div className="metrics-cards" style={{ marginTop: 14 }}>
        <div className="metric-tile">
          <span>scale (s)</span>
          <strong>{scale.toFixed(4)}</strong>
          <small>{mode === 'symmetric' ? 'max(|x|)/127' : '(max−min)/255'}</small>
        </div>
        <div className="metric-tile">
          <span>zero_point (z)</span>
          <strong>{zeroPoint}</strong>
          <small>{mode === 'symmetric' ? 'fixed at 0' : 'maps min → −128'}</small>
        </div>
        <div className="metric-tile">
          <span>INT8 value</span>
          <strong>{qClamped}</strong>
          <small>{qRaw !== qClamped ? 'clipped!' : 'in range'}</small>
        </div>
        <div className="metric-tile">
          <span>Dequantized</span>
          <strong>{dequant.toFixed(3)}</strong>
          <small>err = {err.toFixed(3)}</small>
        </div>
      </div>
    </div>
  );
}
