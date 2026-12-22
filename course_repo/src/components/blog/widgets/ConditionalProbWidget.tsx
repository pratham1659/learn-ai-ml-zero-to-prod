import { useState } from 'react';

export function ConditionalProbWidget() {
  const [pA, setPA] = useState(0.1);
  const [pBGivenA, setPBGivenA] = useState(0.9);
  const [pBGivenNotA, setPBGivenNotA] = useState(0.15);

  const pJoint = pA * pBGivenA;
  const pBFalse = (1 - pA) * pBGivenNotA;
  const pB = pJoint + pBFalse;
  const pAGivenB = pB > 0 ? pJoint / pB : 0;

  return (
    <div className="blog-widget" aria-label="Interactive conditional probability calculator">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Shrinking the Sample Space</span>
          <h3 className="blog-widget__title">Given alert B fired, how likely is real outage A?</h3>
        </div>
      </div>

      <div className="token-bar" role="img" aria-label="Conditional probability breakdown inside event B">
        <div
          className="token-bar__seg seg-prompt"
          style={{ width: `${(pAGivenB * 100).toFixed(1)}%` }}
          title="True positive: A ∩ B"
        />
        <div
          className="token-bar__seg seg-evidence"
          style={{ width: `${((1 - pAGivenB) * 100).toFixed(1)}%` }}
          title="False positive: Aᶜ ∩ B"
        />
      </div>

      <div className="token-legend">
        <span><i className="seg-prompt" />True Alert P(A ∩ B) = {pJoint.toFixed(3)}</span>
        <span><i className="seg-evidence" />False Alert P(Aᶜ ∩ B) = {pBFalse.toFixed(3)}</span>
      </div>

      <div className="blog-sliders-grid">
        <label className="blog-slider">
          <span>Base rate P(A = real outage)</span>
          <strong>{(pA * 100).toFixed(0)}%</strong>
          <input type="range" min={0.02} max={0.5} step={0.02} value={pA} onChange={(e) => setPA(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>Sensitivity P(B | A)</span>
          <strong>{(pBGivenA * 100).toFixed(0)}%</strong>
          <input type="range" min={0.5} max={0.99} step={0.01} value={pBGivenA} onChange={(e) => setPBGivenA(Number(e.target.value))} />
        </label>
        <label className="blog-slider">
          <span>False-alarm rate P(B | not A)</span>
          <strong>{(pBGivenNotA * 100).toFixed(0)}%</strong>
          <input type="range" min={0.01} max={0.4} step={0.01} value={pBGivenNotA} onChange={(e) => setPBGivenNotA(Number(e.target.value))} />
        </label>
      </div>

      <div className="blog-widget__status is-ok">
        <span>
          <code>P(A | B) = P(A ∩ B) / P(B)</code> = <strong>{(pAGivenB * 100).toFixed(1)}%</strong>
        </span>
        <span>When base rate P(A) is tiny, false alerts can dominate P(A | B)!</span>
      </div>
    </div>
  );
}
