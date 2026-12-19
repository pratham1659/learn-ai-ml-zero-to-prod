import type { DiagramEdge, DiagramNode, DiagramPacket, DiagramStep, NodeTone } from '../types/course';

interface DiagramStageProps {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  step: DiagramStep;
  stepIndex: number;
  viewBox?: [number, number];
  compact?: boolean;
  selectedNodeId?: string | null;
  onSelectNode?: (nodeId: string) => void;
}

const TONE_FILL: Record<NodeTone, string> = {
  sage: 'var(--node-sage)',
  lavender: 'var(--node-lavender)',
  sky: 'var(--node-sky)',
  amber: 'var(--node-amber)',
  coral: 'var(--node-coral)',
  mint: 'var(--node-mint)',
  stone: 'var(--node-stone)',
  accent: 'var(--accent-soft)',
};

const TONE_EDGE: Record<NodeTone, string> = {
  sage: 'var(--node-sage-edge)',
  lavender: 'var(--node-lavender-edge)',
  sky: 'var(--node-sky-edge)',
  amber: 'var(--node-amber-edge)',
  coral: 'var(--node-coral-edge)',
  mint: 'var(--node-mint-edge)',
  stone: 'var(--node-stone-edge)',
  accent: 'var(--accent)',
};

const DEFAULT_W = 136;
const DEFAULT_H = 56;
const TERMINAL_W = 86;
const TERMINAL_H = 38;

function getDims(node: DiagramNode) {
  const isTerminal = node.kind === 'terminal';
  return {
    w: node.w ?? (isTerminal ? TERMINAL_W : DEFAULT_W),
    h: node.h ?? (isTerminal ? TERMINAL_H : DEFAULT_H),
  };
}

function getAnchor(node: DiagramNode, targetX: number, targetY: number) {
  const { w, h } = getDims(node);
  const dx = targetX - node.x;
  const dy = targetY - node.y;
  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return { x: node.x, y: node.y };

  const halfW = w / 2;
  const halfH = h / 2;
  const tx = Math.abs(dx) > 0 ? halfW / Math.abs(dx) : Infinity;
  const ty = Math.abs(dy) > 0 ? halfH / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: node.x + dx * t, y: node.y + dy * t };
}

function buildEdgePath(edge: DiagramEdge, nodeMap: Map<string, DiagramNode>) {
  const from = nodeMap.get(edge.from);
  const to = nodeMap.get(edge.to);
  if (!from || !to) return { d: '', lx: 0, ly: 0 };

  const fd = getDims(from);
  const td = getDims(to);

  if (edge.route === 'loop-top') {
    const startX = from.x;
    const startY = from.y - fd.h / 2;
    const endX = to.x;
    const endY = to.y - td.h / 2;
    const arch = edge.curve ?? 64;
    const topY = Math.min(startY, endY) - arch;
    const d = `M ${startX} ${startY} C ${startX} ${topY}, ${endX} ${topY}, ${endX} ${endY}`;
    return {
      d,
      lx: (startX + endX) / 2 + (edge.labelOffsetX ?? 0),
      ly: Math.min(startY, endY) - arch * 0.74 + (edge.labelOffsetY ?? 0),
    };
  }

  if (edge.route === 'loop-bottom') {
    const startX = from.x;
    const startY = from.y + fd.h / 2;
    const endX = to.x;
    const endY = to.y + td.h / 2;
    const arch = edge.curve ?? 64;
    const botY = Math.max(startY, endY) + arch;
    const d = `M ${startX} ${startY} C ${startX} ${botY}, ${endX} ${botY}, ${endX} ${endY}`;
    return {
      d,
      lx: (startX + endX) / 2 + (edge.labelOffsetX ?? 0),
      ly: Math.max(startY, endY) + arch * 0.74 + (edge.labelOffsetY ?? 0),
    };
  }

  if (edge.route === 'elbow-h') {
    const dir = to.x >= from.x ? 1 : -1;
    const startX = from.x + dir * (fd.w / 2);
    const startY = from.y;
    const endX = to.x;
    const endY = to.y + (to.y >= from.y ? -td.h / 2 : td.h / 2);
    const d = `M ${startX} ${startY} Q ${endX} ${startY}, ${endX} ${endY}`;
    return {
      d,
      lx: (startX + endX) / 2 + (edge.labelOffsetX ?? 0),
      ly: startY - 10 + (edge.labelOffsetY ?? 0),
    };
  }

  if (edge.route === 'elbow-v') {
    const dir = to.y >= from.y ? 1 : -1;
    const startX = from.x;
    const startY = from.y + dir * (fd.h / 2);
    const endX = to.x + (to.x >= from.x ? -td.w / 2 : td.w / 2);
    const endY = to.y;
    const d = `M ${startX} ${startY} Q ${startX} ${endY}, ${endX} ${endY}`;
    return {
      d,
      lx: (startX + endX) / 2 + (edge.labelOffsetX ?? 0),
      ly: endY - 10 + (edge.labelOffsetY ?? 0),
    };
  }

  const p1 = getAnchor(from, to.x, to.y);
  const p2 = getAnchor(to, from.x, from.y);
  const curve = edge.curve ?? 0;

  if (Math.abs(curve) > 0.5) {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const cx = mx + nx * curve;
    const cy = my + ny * curve;
    const d = `M ${p1.x} ${p1.y} Q ${cx} ${cy}, ${p2.x} ${p2.y}`;
    return {
      d,
      lx: mx + nx * curve * 0.54 + (edge.labelOffsetX ?? 0),
      ly: my + ny * curve * 0.54 + (edge.labelOffsetY ?? 0),
    };
  }

  const d = `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`;
  return {
    d,
    lx: (p1.x + p2.x) / 2 + (edge.labelOffsetX ?? 0),
    ly: (p1.y + p2.y) / 2 + (edge.labelOffsetY ?? 0),
  };
}

function getKindTag(kind?: DiagramNode['kind']) {
  switch (kind) {
    case 'router':
      return 'ROUTER';
    case 'human':
      return 'HITL GATE';
    case 'tool':
      return 'TOOL';
    case 'store':
      return 'STORE';
    case 'subgraph':
      return 'SUBGRAPH';
    default:
      return null;
  }
}

export function DiagramStage({
  nodes,
  edges,
  step,
  stepIndex,
  viewBox = [760, 320],
  compact = false,
  selectedNodeId = null,
  onSelectNode,
}: DiagramStageProps) {
  const [vbW, vbH] = viewBox;
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const activeNodeSet = new Set(step.activeNodes);
  const visitedNodeSet = new Set(step.visitedNodes ?? []);
  const activeEdgeSet = new Set(step.activeEdges ?? []);

  // Click-to-spotlight neighbor set
  const spotNeighbors = new Set<string>();
  const spotEdges = new Set<string>();
  if (selectedNodeId) {
    spotNeighbors.add(selectedNodeId);
    for (const edge of edges) {
      if (edge.from === selectedNodeId || edge.to === selectedNodeId) {
        spotEdges.add(edge.id);
        spotNeighbors.add(edge.from);
        spotNeighbors.add(edge.to);
      }
    }
  }

  const packets: DiagramPacket[] = step.packets
    ? step.packets
    : step.packet
      ? [step.packet]
      : [];

  const pathMap = new Map<string, { d: string; lx: number; ly: number }>();
  for (const edge of edges) {
    pathMap.set(edge.id, buildEdgePath(edge, nodeMap));
  }

  const markerId = compact ? 'arrow-compact' : 'arrow-main';
  const markerActiveId = compact ? 'arrow-active-compact' : 'arrow-active-main';

  return (
    <svg
      className="diagram-svg"
      viewBox={`0 0 ${vbW} ${vbH}`}
      role="img"
      aria-label={`Diagram step ${stepIndex + 1}: ${step.title}`}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--wire)" />
        </marker>
        <marker
          id={markerActiveId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="var(--wire-active)" />
        </marker>
      </defs>

      {/* Edges */}
      <g>
        {edges.map((edge) => {
          const info = pathMap.get(edge.id);
          if (!info?.d) return null;
          const isActive = activeEdgeSet.has(edge.id);
          const isEdgeSpot = spotEdges.has(edge.id);
          const isEdgeSpotDim = Boolean(selectedNodeId) && !isEdgeSpot;
          const stroke = isActive || isEdgeSpot ? 'var(--wire-active)' : 'var(--wire)';
          const labelW = edge.label ? Math.max(46, edge.label.length * 6.8 + 14) : 0;

          return (
            <g key={edge.id} opacity={isEdgeSpotDim ? 0.2 : 1} style={{ transition: 'opacity 0.2s ease' }}>
              <path
                d={info.d}
                fill="none"
                stroke={stroke}
                strokeWidth={isActive || isEdgeSpot ? 2.6 : 1.75}
                strokeDasharray={edge.dashed && !isActive && !isEdgeSpot ? '5 4' : undefined}
                strokeLinecap="round"
                className={isActive || isEdgeSpot ? 'edge-active-flow' : undefined}
                markerEnd={`url(#${isActive || isEdgeSpot ? markerActiveId : markerId})`}
                opacity={isActive || isEdgeSpot ? 1 : 0.72}
              />
              {edge.label && (
                <g transform={`translate(${info.lx}, ${info.ly})`}>
                  <rect
                    x={-labelW / 2}
                    y={-10}
                    width={labelW}
                    height={19}
                    rx={6}
                    fill="var(--card)"
                    stroke={isActive ? 'var(--wire-active)' : 'var(--line-strong)'}
                    strokeWidth={isActive ? 1.4 : 1}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily="var(--font-mono)"
                    fontSize={10}
                    fontWeight={isActive ? 700 : 500}
                    fill={isActive ? 'var(--accent-ink)' : 'var(--muted)'}
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* Nodes */}
      <g>
        {nodes.map((node) => {
          const { w, h } = getDims(node);
          const x = node.x - w / 2;
          const y = node.y - h / 2;
          const isActive = activeNodeSet.has(node.id);
          const isSpotActive = spotNeighbors.has(node.id);
          const isSpotDim = Boolean(selectedNodeId) && !isSpotActive;
          const isVisited = visitedNodeSet.has(node.id);
          const isPaused = step.pausedNode === node.id;
          const isTerminal = node.kind === 'terminal';
          const rx = isTerminal ? h / 2 : node.kind === 'router' ? 14 : 11;
          const fill = TONE_FILL[node.tone];
          const highlightStroke = isPaused
            ? 'var(--warn-ink)'
            : isActive || (selectedNodeId === node.id)
              ? 'var(--accent)'
              : isVisited
                ? TONE_EDGE[node.tone]
                : 'var(--stroke)';
          const tag = getKindTag(node.kind);

          return (
            <g
              key={node.id}
              style={{
                transition: 'opacity 0.2s ease',
                cursor: onSelectNode ? 'pointer' : 'default',
              }}
              opacity={
                isSpotDim
                  ? 0.24
                  : !isActive && !isVisited && activeNodeSet.size > 0 && !isTerminal
                    ? 0.78
                    : 1
              }
              onClick={onSelectNode ? () => onSelectNode(node.id) : undefined}
              role={onSelectNode ? 'button' : undefined}
              tabIndex={onSelectNode ? 0 : undefined}
              onKeyDown={
                onSelectNode
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectNode(node.id);
                      }
                    }
                  : undefined
              }
            >
              {/* Tactile offset shadow */}
              <rect
                x={x + (isActive ? 3 : 2)}
                y={y + (isActive ? 4 : 3)}
                width={w}
                height={h}
                rx={rx}
                fill={isActive ? 'var(--ink)' : 'rgba(29, 27, 24, 0.2)'}
              />

              {/* Pause / Interrupt glowing pulse ring */}
              {isPaused && (
                <rect
                  className="node-pause-ring"
                  x={x - 6}
                  y={y - 6}
                  width={w + 12}
                  height={h + 12}
                  rx={rx + 4}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                />
              )}

              {/* Active outer highlight ring */}
              {isActive && !isPaused && (
                <rect
                  x={x - 3.5}
                  y={y - 3.5}
                  width={w + 7}
                  height={h + 7}
                  rx={rx + 2.5}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2}
                  opacity={0.85}
                />
              )}

              {/* Node body */}
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={rx}
                fill={fill}
                stroke={highlightStroke}
                strokeWidth={isActive ? 2.2 : 1.7}
                strokeDasharray={node.kind === 'human' || node.kind === 'subgraph' ? '5 3' : undefined}
              />

              {/* Tiny kind pill sitting on top edge */}
              {tag && (
                <g transform={`translate(${node.x}, ${y})`}>
                  <rect
                    x={-(tag.length * 5.8 + 10) / 2}
                    y={-8}
                    width={tag.length * 5.8 + 10}
                    height={14}
                    rx={4}
                    fill={isPaused ? 'var(--accent)' : 'var(--ink)'}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    y={-1}
                    fontFamily="var(--font-mono)"
                    fontSize={8}
                    fontWeight={700}
                    letterSpacing={0.5}
                    fill="#fdfbf7"
                  >
                    {tag}
                  </text>
                </g>
              )}

              {/* Main Label */}
              <text
                x={node.x}
                y={node.sublabel ? node.y - 6 : node.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily={isTerminal ? 'var(--font-mono)' : 'var(--font-sans)'}
                fontSize={isTerminal ? 11.5 : 12.5}
                fontWeight={isTerminal ? 700 : 600}
                fill="var(--ink)"
              >
                {node.label}
              </text>

              {/* Sublabel */}
              {node.sublabel && (
                <text
                  x={node.x}
                  y={node.y + 12}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="var(--font-mono)"
                  fontSize={9.5}
                  fill="var(--ink-2)"
                  opacity={0.86}
                >
                  {node.sublabel}
                </text>
              )}

              {/* Visited checkmark dot */}
              {isVisited && !isActive && !isTerminal && (
                <g transform={`translate(${x + w - 9}, ${y + 9})`}>
                  <circle r={7} fill="var(--ok-bg)" stroke="var(--ok-ink)" strokeWidth={1.3} />
                  <path
                    d="M -3 0 L -0.8 2.2 L 3.2 -2"
                    fill="none"
                    stroke="var(--ok-ink)"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* Animated traveling state packets */}
      <g>
        {packets.map((pkt, idx) => {
          const info = pathMap.get(pkt.edgeId);
          if (!info?.d) return null;
          const pw = Math.max(46, pkt.label.length * 6.5 + 16);
          const bg = pkt.tone ? TONE_FILL[pkt.tone] : 'var(--accent)';
          const isAccent = !pkt.tone || pkt.tone === 'accent';

          return (
            <g key={`${stepIndex}-${pkt.edgeId}-${idx}`}>
              <animateMotion
                dur={compact ? '1.3s' : '1.15s'}
                repeatCount="indefinite"
                path={info.d}
              />
              <rect
                x={-pw / 2}
                y={-11}
                width={pw}
                height={22}
                rx={11}
                fill={isAccent ? 'var(--accent)' : bg}
                stroke="var(--ink)"
                strokeWidth={1.5}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="var(--font-mono)"
                fontSize={9.5}
                fontWeight={700}
                fill={isAccent ? '#fdfbf7' : 'var(--ink)'}
              >
                {pkt.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
