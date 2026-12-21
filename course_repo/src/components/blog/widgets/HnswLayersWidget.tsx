import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const HNSW_STEPS = [
  {
    layer: 'L2',
    node: 'l2-1',
    title: 'Enter sparse top layer (L2)',
    detail: 'Search skips across wide regions using only a few long-range edges.',
  },
  {
    layer: 'L2 → L1',
    node: 'l1-2',
    title: 'Drop to middle layer (L1)',
    detail: 'Greedy jump moves closer to the target region and enters the denser L1 neighborhood.',
  },
  {
    layer: 'L1',
    node: 'l1-3',
    title: 'Refine region on L1',
    detail: 'Scans local neighbors to pick a stronger entry point before descending.',
  },
  {
    layer: 'L0',
    node: 'l0-5',
    title: 'Pinpoint nearest candidate on L0',
    detail: 'Explores dense base-layer connections to return the top approximate neighbors.',
  },
];

const LAYER_NODES = [
  { layer: 'L2', sub: 'Sparse navigation', y: 38, xs: [110, 290, 470], ids: ['l2-0', 'l2-1', 'l2-2'] },
  { layer: 'L1', sub: 'Region refinement', y: 98, xs: [80, 185, 290, 395, 500], ids: ['l1-0', 'l1-1', 'l1-2', 'l1-3', 'l1-4'] },
  { layer: 'L0', sub: 'Dense candidates', y: 158, xs: [60, 130, 200, 270, 340, 410, 480, 540], ids: ['l0-0', 'l0-1', 'l0-2', 'l0-3', 'l0-4', 'l0-5', 'l0-6', 'l0-7'] },
];

export function HnswLayersWidget() {
  const [stepIdx, setStepIdx] = useState(0);
  const visitedIds = new Set(HNSW_STEPS.slice(0, stepIdx + 1).map((s) => s.node));
  const activeId = HNSW_STEPS[stepIdx].node;

  return (
    <div className="blog-widget" aria-label="Interactive HNSW layered graph traversal">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · HNSW Layered Graph</span>
          <h3 className="blog-widget__title">Step downward from sparse express lanes to dense neighbors</h3>
        </div>
        <div className="blog-btn-row">
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={stepIdx >= HNSW_STEPS.length - 1}
            onClick={() => setStepIdx((i) => Math.min(HNSW_STEPS.length - 1, i + 1))}
          >
            Next hop <ArrowRight size={12} />
          </button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <svg viewBox="0 0 580 192" className="quad-svg" role="img" aria-label="HNSW L2 L1 L0 graph layers">
        {/* Horizontal edges per layer */}
        {LAYER_NODES.map((l) => (
          <g key={`layer-${l.layer}`}>
            <text x="14" y={l.y - 6} fontSize="11" fontWeight="700" fill="var(--ink)">
              {l.layer}
            </text>
            <text x="14" y={l.y + 8} fontSize="9.5" fill="var(--muted)">
              {l.sub}
            </text>
            <line
              x1={l.xs[0] + 62}
              y1={l.y}
              x2={l.xs[l.xs.length - 1] + 20}
              y2={l.y}
              stroke="var(--line-strong)"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Highlighted downward hop path */}
        {stepIdx >= 1 && (
          <line x1={290 + 20} y1={38} x2={290 + 20} y2={98} stroke="var(--accent)" strokeWidth="2.5" />
        )}
        {stepIdx >= 2 && (
          <line x1={290 + 20} y1={98} x2={395 + 20} y2={98} stroke="var(--accent)" strokeWidth="2.5" />
        )}
        {stepIdx >= 3 && (
          <line x1={395 + 20} y1={98} x2={410 + 20} y2={158} stroke="var(--accent)" strokeWidth="2.5" />
        )}

        {/* Nodes */}
        {LAYER_NODES.flatMap((l) =>
          l.xs.map((x, idx) => {
            const id = l.ids[idx];
            const isActive = id === activeId;
            const isVisited = visitedIds.has(id);
            const cx = x + (l.layer === 'L2' ? 20 : l.layer === 'L1' ? 20 : 20);
            return (
              <circle
                key={id}
                cx={cx}
                cy={l.y}
                r={isActive ? 9 : 6.5}
                fill={isActive ? 'var(--accent)' : isVisited ? 'var(--node-lavender-edge)' : 'var(--face)'}
                stroke={isActive || isVisited ? 'var(--ink)' : 'var(--wire)'}
                strokeWidth={isActive ? 2 : 1.4}
              />
            );
          })
        )}

        {/* Target marker on L0 */}
        <text x={430} y={182} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent-ink)">
          target match
        </text>
      </svg>

      <div className="blog-widget__status is-neutral">
        <span>
          Hop <strong>{stepIdx + 1}/{HNSW_STEPS.length}</strong> ({HNSW_STEPS[stepIdx].layer}) · {HNSW_STEPS[stepIdx].title}
        </span>
        <span>{HNSW_STEPS[stepIdx].detail}</span>
      </div>
    </div>
  );
}
