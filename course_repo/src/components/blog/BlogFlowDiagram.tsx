import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { BlogFlowSpec } from '../../types/blog';

interface BlogFlowDiagramProps {
  spec: BlogFlowSpec;
  resetKey: string;
}

export function BlogFlowDiagram({ spec, resetKey }: BlogFlowDiagramProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [resetKey]);

  const active = spec.steps[Math.min(activeIdx, spec.steps.length - 1)];
  const count = spec.steps.length;
  const loop = spec.loopBack;

  return (
    <div className="blog-flow" role="region" aria-label="Interactive process diagram">
      <div className="blog-flow__track">
        {spec.steps.map((step, idx) => {
          const isActive = idx === activeIdx;
          const isFinal = idx === count - 1;
          const tone = step.tone ?? (isFinal ? 'lavender' : idx === 0 ? 'stone' : 'sky');

          return (
            <div key={step.id} className="blog-flow__slot">
              <button
                type="button"
                className={`blog-flow__node tone-${tone} ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
              >
                <span className="blog-flow__index">0{idx + 1}</span>
                <span className="blog-flow__label">{step.label}</span>
                {step.sublabel && <span className="blog-flow__sublabel">{step.sublabel}</span>}
              </button>

              {idx < count - 1 && (
                <span className="blog-flow__arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              )}
            </div>
          );
        })}
      </div>

      {loop && (
        <div className="blog-flow__loop" aria-hidden="true">
          <svg
            viewBox="0 0 640 30"
            className="blog-flow__loop-svg"
            preserveAspectRatio="none"
          >
            <path
              d="M 590 2 L 590 18 Q 590 24 580 24 L 60 24 Q 50 24 50 18 L 50 4"
              fill="none"
              stroke="var(--wire)"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
            <polygon points="45,8 50,1 55,8" fill="var(--wire)" />
          </svg>
          <span className="blog-flow__loop-label">{loop.label}</span>
        </div>
      )}

      <div className="blog-flow__inspector">
        <span className="blog-flow__inspector-step">
          Step {activeIdx + 1}/{count} · <strong>{active.label}</strong>
        </span>
        <p className="blog-flow__inspector-detail">{active.detail}</p>
      </div>

      {spec.caption && <p className="blog-flow__caption">{spec.caption}</p>}
    </div>
  );
}
