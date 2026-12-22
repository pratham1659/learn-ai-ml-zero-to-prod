import { useState } from 'react';

const TEXT = 'PYTHON_DSA';

export function StringSlicingWidget() {
  const [start, setStart] = useState<number>(0);
  const [stop, setStop] = useState<number>(6);
  const [step, setStep] = useState<number>(1);
  const [reversePreset, setReversePreset] = useState(false);

  const chars = TEXT.split('');
  const n = chars.length;

  const selectedIndices: number[] = [];
  if (reversePreset) {
    for (let i = n - 1; i >= 0; i -= 1) selectedIndices.push(i);
  } else if (step > 0) {
    const s = Math.max(0, Math.min(n, start < 0 ? n + start : start));
    const e = Math.max(0, Math.min(n, stop < 0 ? n + stop : stop));
    for (let i = s; i < e; i += step) selectedIndices.push(i);
  } else {
    const s = Math.max(-1, Math.min(n - 1, start < 0 ? n + start : start));
    const e = Math.max(-1, Math.min(n - 1, stop < 0 ? n + stop : stop));
    for (let i = s; i > e; i += step) selectedIndices.push(i);
  }

  const sliced = selectedIndices.map((i) => chars[i]).join('');
  const expr = reversePreset
    ? 'text[::-1]'
    : step === 1
      ? `text[${start}:${stop}]`
      : `text[${start}:${stop}:${step}]`;

  const applyPreset = (s: number, e: number, st: number, rev = false) => {
    setStart(s);
    setStop(e);
    setStep(st);
    setReversePreset(rev);
  };

  return (
    <div className="blog-widget" aria-label="Interactive Python string slicing lab">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Python String Slicing</span>
          <h3 className="blog-widget__title">
            <code>{expr}</code> → <strong>"{sliced}"</strong>
          </h3>
        </div>
        <div className="blog-preset-row">
          <button type="button" className={`blog-preset-btn ${!reversePreset && start === 0 && stop === 6 && step === 1 ? 'is-active' : ''}`} onClick={() => applyPreset(0, 6, 1)}>[:6]</button>
          <button type="button" className={`blog-preset-btn ${!reversePreset && start === -3 && stop === 10 ? 'is-active' : ''}`} onClick={() => applyPreset(-3, 10, 1)}>[-3:]</button>
          <button type="button" className={`blog-preset-btn ${!reversePreset && step === 2 ? 'is-active' : ''}`} onClick={() => applyPreset(0, 10, 2)}>[::2]</button>
          <button type="button" className={`blog-preset-btn ${reversePreset ? 'is-active' : ''}`} onClick={() => applyPreset(9, -1, -1, true)}>[::-1]</button>
        </div>
      </div>

      <div className="py-slice-grid">
        {chars.map((ch, idx) => {
          const hitPos = selectedIndices.indexOf(idx);
          return (
            <div key={idx} className={`py-slice-cell ${hitPos >= 0 ? 'is-hit' : ''}`}>
              <span className="py-slice-idx">+{idx}</span>
              <span className="py-slice-ch">{ch}</span>
              <span className="py-slice-idx is-neg">{idx - n}</span>
            </div>
          );
        })}
      </div>

      <div className="blog-sliders-grid" style={{ marginTop: 12 }}>
        <label className="blog-slider">
          <span>start</span>
          <strong>{start}</strong>
          <input type="range" min={-10} max={10} step={1} value={start} onChange={(e) => { setReversePreset(false); setStart(Number(e.target.value)); }} />
        </label>
        <label className="blog-slider">
          <span>stop (exclusive)</span>
          <strong>{stop}</strong>
          <input type="range" min={-10} max={10} step={1} value={stop} onChange={(e) => { setReversePreset(false); setStop(Number(e.target.value)); }} />
        </label>
        <label className="blog-slider">
          <span>step</span>
          <strong>{step}</strong>
          <input
            type="range"
            min={-3}
            max={3}
            step={1}
            value={step}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v === 0) return;
              setReversePreset(false);
              setStep(v);
            }}
          />
        </label>
      </div>

      <div className="blog-widget__status is-ok">
        <span>Picked indices: <code>[{selectedIndices.join(', ')}]</code></span>
        <span>Remember: <strong>stop is exclusive</strong> and strings are immutable</span>
      </div>
    </div>
  );
}
