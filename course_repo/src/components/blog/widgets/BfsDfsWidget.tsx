import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';

const NODES = [
  { id: 'A', x: 240, y: 34 },
  { id: 'B', x: 130, y: 100 },
  { id: 'C', x: 350, y: 100 },
  { id: 'D', x: 75, y: 162 },
  { id: 'E', x: 185, y: 162 },
  { id: 'F', x: 350, y: 162 },
];

const EDGES: [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['B', 'E'],
  ['C', 'F'],
];

const ORDER = {
  bfs: ['A', 'B', 'C', 'D', 'E', 'F'],
  dfs: ['A', 'B', 'D', 'E', 'C', 'F'],
};

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

export function BfsDfsWidget() {
  const [mode, setMode] = useState<'bfs' | 'dfs'>('bfs');
  const [step, setStep] = useState(0);

  const seq = ORDER[mode];
  const visited = new Set(seq.slice(0, step + 1));
  const current = seq[step];

  return (
    <div className="blog-widget" aria-label="Interactive BFS vs DFS traversal visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · {mode === 'bfs' ? 'BFS (Queue · Level Order)' : 'DFS (Stack / Recursion · Deep First)'}</span>
          <h3 className="blog-widget__title">Compare exploration order over the same tree/graph</h3>
        </div>
        <div className="blog-btn-row">
          <button type="button" className={`blog-preset-btn ${mode === 'bfs' ? 'is-active' : ''}`} onClick={() => { setMode('bfs'); setStep(0); }}>
            BFS
          </button>
          <button type="button" className={`blog-preset-btn ${mode === 'dfs' ? 'is-active' : ''}`} onClick={() => { setMode('dfs'); setStep(0); }}>
            DFS
          </button>
          <button
            type="button"
            className="btn-primary blog-compact-btn"
            disabled={step >= seq.length - 1}
            onClick={() => setStep((s) => Math.min(seq.length - 1, s + 1))}
          >
            Next <ArrowRight size={12} />
          </button>
          <button type="button" className="btn-secondary blog-compact-btn" onClick={() => setStep(0)}>
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <svg viewBox="0 0 480 192" className="quad-svg" role="img" aria-label="BFS vs DFS tree diagram">
        {EDGES.map(([u, v]) => (
          <line
            key={`${u}-${v}`}
            x1={NODE_MAP[u].x}
            y1={NODE_MAP[u].y}
            x2={NODE_MAP[v].x}
            y2={NODE_MAP[v].y}
            stroke="var(--wire)"
            strokeWidth="2"
          />
        ))}
        {NODES.map((n) => {
          const isCur = n.id === current;
          const isVis = visited.has(n.id);
          return (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={isCur ? 19 : 16}
                fill={isCur ? 'var(--accent)' : isVis ? 'var(--node-sky)' : 'var(--face)'}
                stroke="var(--ink)"
                strokeWidth={isCur ? 2.4 : 1.6}
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isCur ? 'var(--face)' : 'var(--ink)'}
              >
                {n.id}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="blog-widget__status is-neutral">
        <span>Visited order: <code>{seq.slice(0, step + 1).join(' → ')}</code></span>
        <span>{mode === 'bfs' ? 'First visit = minimum edges' : 'Finishes one branch before backtracking'}</span>
      </div>
    </div>
  );
}
