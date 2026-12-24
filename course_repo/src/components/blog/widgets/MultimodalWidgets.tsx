import { useState } from 'react';

const PATCH_SIZES = [8, 16, 32] as const;

export function VitPatchCalcWidget() {
  const [patch, setPatch] = useState<number>(16);
  const side = 224 / patch;
  const patches = side * side;
  const pairs = patches * patches;
  const maxPairs = (224 / 8) ** 4;

  return (
    <div className="blog-widget" aria-label="Interactive Vision Transformer patch and attention pair calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · ViT Patch Grid (224 × 224)</span>
          <h3 className="blog-widget__title">Pick a patch size to watch quadratic attention cost explode</h3>
        </div>
        <div className="blog-preset-row">
          {PATCH_SIZES.map((p) => (
            <button
              key={p}
              type="button"
              className={`blog-preset-btn ${patch === p ? 'is-active' : ''}`}
              onClick={() => setPatch(p)}
            >
              {p} × {p} px
            </button>
          ))}
        </div>
      </div>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Patches ({side} × {side})</span>
            <span className="blog-rich__bar-pct">{patches.toLocaleString()}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${(patches / 784) * 100}%` }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Attention pairs (patches²)</span>
            <span className="blog-rich__bar-pct">{pairs.toLocaleString()}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-coral" style={{ width: `${Math.max(1, (pairs / maxPairs) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className={`blog-widget__status ${patch === 8 ? 'is-err' : 'is-ok'}`}>
        <span>
          <strong>
            {side} × {side} = {patches} patches · {pairs.toLocaleString()} attention pairs
          </strong>
        </span>
        <span>Halving patch width multiplies patches by 4× and attention pairs by 16×.</span>
      </div>
    </div>
  );
}

export function DiffusionNoiseWidget() {
  const [pct, setPct] = useState(64);
  const a = pct / 100;
  const signalWeight = Math.sqrt(a);
  const noiseWeight = Math.sqrt(1 - a);
  const noisyValue = 0.8 * signalWeight - 0.5 * noiseWeight;

  return (
    <div className="blog-widget" aria-label="Interactive diffusion forward noise step simulator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Forward Diffusion Step</span>
          <h3 className="blog-widget__title">Slide signal share (clean = 0.8, noise = −0.5)</h3>
        </div>
        <div className="blog-preset-row">
          {[90, 64, 10].map((v) => (
            <button
              key={v}
              type="button"
              className={`blog-preset-btn ${pct === v ? 'is-active' : ''}`}
              onClick={() => setPct(v)}
            >
              {v}%
            </button>
          ))}
        </div>
      </div>

      <label className="blog-slider" style={{ marginBottom: 14 }}>
        <span>Signal share (α)</span>
        <strong>{pct}%</strong>
        <input
          type="range"
          min={1}
          max={100}
          value={pct}
          onChange={(e) => setPct(Number(e.target.value))}
        />
      </label>

      <div className="blog-rich__bars" style={{ marginBottom: 12 }}>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Clean signal weight (√α)</span>
            <span className="blog-rich__bar-pct">{signalWeight.toFixed(3)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-teal" style={{ width: `${signalWeight * 100}%` }} />
          </div>
        </div>
        <div className="blog-rich__bar-row">
          <div className="blog-rich__bar-meta">
            <span className="blog-rich__bar-lbl">Noise weight (√(1−α))</span>
            <span className="blog-rich__bar-pct">{noiseWeight.toFixed(3)}</span>
          </div>
          <div className="blog-rich__bar-track">
            <div className="blog-rich__bar-fill tone-coral" style={{ width: `${noiseWeight * 100}%` }} />
          </div>
        </div>
      </div>

      <div className={`blog-widget__status ${pct < 25 ? 'is-err' : 'is-ok'}`}>
        <span>
          <strong>{pct}% · noisy value = {noisyValue.toFixed(3)}</strong>
        </span>
        <span>Lower signal share makes denoising harder and amplifies estimation error.</span>
      </div>
    </div>
  );
}

const TIMETABLE_ROWS: Record<string, [string, string]> = {
  Monday: ['9 AM', '6 PM'],
  Friday: ['9 AM', '4 PM'],
  Saturday: ['10 AM', '2 PM'],
};

const DAYS = ['Monday', 'Friday', 'Saturday', 'Sunday'] as const;

export function TimetableVoiceWidget() {
  const [day, setDay] = useState<string>('Friday');
  const [actionIdx, setActionIdx] = useState<0 | 1>(1);
  const action = actionIdx === 0 ? 'OPEN' : 'CLOSE';
  const row = TIMETABLE_ROWS[day];

  return (
    <div className="blog-widget" aria-label="Interactive timetable row and column lookup">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Multimodal Timetable Lookup</span>
          <h3 className="blog-widget__title">Pick a spoken day and action to inspect the cited cell</h3>
        </div>
        <div className="blog-preset-row">
          {(['OPEN', 'CLOSE'] as const).map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`blog-preset-btn ${actionIdx === idx ? 'is-active' : ''}`}
              onClick={() => setActionIdx(idx as 0 | 1)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="blog-preset-row" role="tablist" aria-label="Select weekday" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
        {DAYS.map((d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={day === d}
            className={`blog-preset-btn ${day === d ? 'is-active' : ''}`}
            onClick={() => setDay(d)}
          >
            {d}
          </button>
        ))}
      </div>

      <div className={`blog-widget__status ${row ? 'is-ok' : 'is-err'}`}>
        <span>
          <strong>
            {row ? `${day} · ${action} · ${row[actionIdx]} · page 1` : 'No Sunday rule in the notice.'}
          </strong>
        </span>
        <span>
          {row
            ? `“The library ${action === 'OPEN' ? 'opens' : 'closes'} at ${row[actionIdx]} on ${day}.”`
            : 'Abstain cleanly rather than guessing Saturday’s time.'}
        </span>
      </div>
    </div>
  );
}
