import { useMemo, useState } from 'react';
import type { Vector2DPoint } from '../../types/rag';

interface Scatter2DProps {
  points: Vector2DPoint[];
  linkedChunkIndices?: number[];
  highlightedChunkIndex?: number | null;
  onPointClick?: (chunkIndex: number) => void;
  emptyMessage?: string;
}

const VIEW_W = 680;
const VIEW_H = 470;
const PAD_LEFT = 64;
const PAD_RIGHT = 38;
const PAD_TOP = 46;
const PAD_BOTTOM = 60;

/** Computes clean human-friendly axis ticks (e.g. 0.5, 1.0, 2.0, 5.0 steps). */
function computeNiceTicks(minVal: number, maxVal: number, targetCount = 6): {
  min: number;
  max: number;
  ticks: number[];
  step: number;
} {
  const rawRange = Math.max(1e-4, maxVal - minVal);
  const roughStep = rawRange / Math.max(2, targetCount - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const normalized = roughStep / magnitude;

  let niceNorm = 1;
  if (normalized <= 1) niceNorm = 1;
  else if (normalized <= 2) niceNorm = 2;
  else if (normalized <= 2.5) niceNorm = 2.5;
  else if (normalized <= 5) niceNorm = 5;
  else niceNorm = 10;

  const step = niceNorm * magnitude;
  const niceMin = Math.floor(minVal / step) * step;
  const niceMax = Math.ceil(maxVal / step) * step;

  const ticks: number[] = [];
  for (let v = niceMin; v <= niceMax + step * 0.001; v += step) {
    ticks.push(Number(v.toFixed(6)));
  }
  return { min: niceMin, max: niceMax, ticks, step };
}

function formatTick(val: number, step: number): string {
  if (Math.abs(val) < 1e-9) return '0';
  if (step >= 1) return String(Math.round(val));
  if (step >= 0.1) return val.toFixed(1);
  return val.toFixed(2);
}

export function Scatter2D({
  points,
  linkedChunkIndices = [],
  highlightedChunkIndex = null,
  onPointClick,
  emptyMessage = 'Add at least 3 chunks to plot the 2D UMAP map.',
}: Scatter2DProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const chart = useMemo(() => {
    if (points.length === 0) return null;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of points) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    // Add 6% breathing room on all sides before computing nice ticks
    const padX = Math.max(0.05, (maxX - minX) * 0.08);
    const padY = Math.max(0.05, (maxY - minY) * 0.08);
    const xAxis = computeNiceTicks(minX - padX, maxX + padX, 7);
    const yAxis = computeNiceTicks(minY - padY, maxY + padY, 6);

    const plotW = VIEW_W - PAD_LEFT - PAD_RIGHT;
    const plotH = VIEW_H - PAD_TOP - PAD_BOTTOM;
    const spanX = Math.max(1e-6, xAxis.max - xAxis.min);
    const spanY = Math.max(1e-6, yAxis.max - yAxis.min);

    const mapX = (x: number) => PAD_LEFT + ((x - xAxis.min) / spanX) * plotW;
    const mapY = (y: number) => VIEW_H - PAD_BOTTOM - ((y - yAxis.min) / spanY) * plotH;

    return {
      xAxis,
      yAxis,
      plotW,
      plotH,
      mapX,
      mapY,
      nodes: points.map((p) => ({ ...p, sx: mapX(p.x), sy: mapY(p.y) })),
    };
  }, [points]);

  if (!chart || chart.nodes.length < 3) {
    return (
      <div className="rag-empty-plot">
        <span>{emptyMessage}</span>
      </div>
    );
  }

  const queryPt = chart.nodes.find((p) => p.kind === 'query');
  const linkedSet = new Set(linkedChunkIndices);
  const activeNode =
    hoveredIdx !== null
      ? chart.nodes[hoveredIdx]
      : highlightedChunkIndex !== null
        ? chart.nodes.find((p) => p.kind === 'chunk' && p.chunkIndex === highlightedChunkIndex)
        : undefined;

  const activePctX = activeNode ? (activeNode.sx / VIEW_W) * 100 : 0;
  const activePctY = activeNode ? (activeNode.sy / VIEW_H) * 100 : 0;
  const placeBelow = activeNode ? activeNode.sy < PAD_TOP + 64 : false;
  const horizAlign = activePctX < 28 ? 'left' : activePctX > 72 ? 'right' : 'center';

  return (
    <div className="rag-scatter-wrap" style={{ position: 'relative' }}>
      <svg
        className="rag-scatter-svg"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        role="img"
        aria-label="2D UMAP embedding scatter plot"
      >
        {/* Top Legend */}
        <g transform={`translate(${VIEW_W / 2}, 20)`} className="rag-chart-legend">
          {queryPt ? (
            <g transform="translate(-108, 0)">
              <rect x="0" y="-7" width="22" height="12" rx="3" fill="var(--role-b)" fillOpacity="0.45" stroke="var(--role-b)" strokeWidth="1.3" />
              <text x="28" y="3" className="rag-legend-text">Chunks</text>

              <polygon points="94,-6 100,0 94,6 88,0" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.2" />
              <text x="108" y="3" className="rag-legend-text">Query</text>

              <line x1="156" y1="-1" x2="176" y2="-1" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
              <text x="182" y="3" className="rag-legend-text">Top 5</text>
            </g>
          ) : (
            <g transform="translate(-40, 0)">
              <rect x="0" y="-7" width="26" height="12" rx="3" fill="var(--role-b)" fillOpacity="0.45" stroke="var(--role-b)" strokeWidth="1.3" />
              <text x="33" y="3" className="rag-legend-text">Chunks</text>
            </g>
          )}
        </g>

        {/* Full Clean Grid */}
        {chart.xAxis.ticks.map((tick) => {
          const tx = chart.mapX(tick);
          return (
            <g key={`xg-${tick}`}>
              <line
                x1={tx}
                y1={PAD_TOP}
                x2={tx}
                y2={VIEW_H - PAD_BOTTOM}
                className="rag-grid-line"
              />
              <line
                x1={tx}
                y1={VIEW_H - PAD_BOTTOM}
                x2={tx}
                y2={VIEW_H - PAD_BOTTOM + 5}
                className="rag-axis"
              />
              <text
                x={tx}
                y={VIEW_H - PAD_BOTTOM + 20}
                textAnchor="middle"
                className="rag-tick-label"
              >
                {formatTick(tick, chart.xAxis.step)}
              </text>
            </g>
          );
        })}

        {chart.yAxis.ticks.map((tick) => {
          const ty = chart.mapY(tick);
          return (
            <g key={`yg-${tick}`}>
              <line
                x1={PAD_LEFT}
                y1={ty}
                x2={VIEW_W - PAD_RIGHT}
                y2={ty}
                className="rag-grid-line"
              />
              <line
                x1={PAD_LEFT - 5}
                y1={ty}
                x2={PAD_LEFT}
                y2={ty}
                className="rag-axis"
              />
              <text
                x={PAD_LEFT - 10}
                y={ty + 4}
                textAnchor="end"
                className="rag-tick-label"
              >
                {formatTick(tick, chart.yAxis.step)}
              </text>
            </g>
          );
        })}

        {/* Outer Chart Border */}
        <rect
          x={PAD_LEFT}
          y={PAD_TOP}
          width={chart.plotW}
          height={chart.plotH}
          fill="none"
          className="rag-plot-frame"
        />

        {/* Axis Titles */}
        <text
          x={PAD_LEFT + chart.plotW / 2}
          y={VIEW_H - 16}
          textAnchor="middle"
          className="rag-axis-title"
        >
          X Axis
        </text>
        <text
          x={18}
          y={PAD_TOP + chart.plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 18 ${PAD_TOP + chart.plotH / 2})`}
          className="rag-axis-title"
        >
          Y Axis
        </text>

        {/* Dashed similarity lines from Query to Top-5 matches */}
        {queryPt &&
          chart.nodes
            .filter((p) => p.kind === 'chunk' && p.chunkIndex !== undefined && linkedSet.has(p.chunkIndex))
            .map((p) => {
              const isHi = highlightedChunkIndex === p.chunkIndex;
              return (
                <line
                  key={`link-${p.chunkIndex}`}
                  x1={queryPt.sx}
                  y1={queryPt.sy}
                  x2={p.sx}
                  y2={p.sy}
                  className={`rag-link-line ${isHi ? 'is-hi' : ''}`}
                />
              );
            })}

        {/* Chunk Points */}
        {chart.nodes.map((p, i) => {
          if (p.kind === 'query') return null;
          const ci = p.chunkIndex ?? i;
          const isLinked = linkedSet.has(ci);
          const isHi = highlightedChunkIndex === ci || hoveredIdx === i;

          return (
            <g
              key={`pt-${ci}`}
              className="rag-pt-group"
              transform={`translate(${p.sx}, ${p.sy})`}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => onPointClick?.(ci)}
              role={onPointClick ? 'button' : undefined}
              tabIndex={onPointClick ? 0 : undefined}
              aria-label={`${p.title} (${p.x.toFixed(2)}, ${p.y.toFixed(2)})${
                p.score !== undefined ? ` similarity ${p.score.toFixed(3)}` : ''
              }`}
              onKeyDown={(e) => {
                if (onPointClick && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onPointClick(ci);
                }
              }}
            >
              {isHi && (
                <circle
                  r="13"
                  fill={isHi ? 'var(--accent)' : 'var(--role-b)'}
                  opacity="0.22"
                />
              )}
              <circle
                r={isHi ? 8 : isLinked ? 7.5 : 6.8}
                fill={isHi ? 'var(--accent)' : 'var(--role-b)'}
                fillOpacity={isHi ? 0.92 : isLinked ? 0.72 : 0.48}
                stroke={isHi ? 'var(--ink)' : 'var(--role-b-ink)'}
                strokeWidth={isHi ? 1.8 : 1.3}
              />
            </g>
          );
        })}

        {/* Query Diamond Marker */}
        {queryPt && (
          <g
            transform={`translate(${queryPt.sx}, ${queryPt.sy})`}
            onMouseEnter={() => setHoveredIdx(chart.nodes.indexOf(queryPt))}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{ cursor: 'default' }}
          >
            <circle r="13" fill="var(--accent)" opacity="0.2" />
            <polygon
              points="0,-9 9,0 0,9 -9,0"
              fill="var(--accent)"
              stroke="var(--ink)"
              strokeWidth="1.8"
            />
          </g>
        )}
      </svg>

      {activeNode && (
        <div
          className={`rag-html-tip ${placeBelow ? 'is-below' : ''} is-${horizAlign}`}
          style={{
            left: `${activePctX}%`,
            top: `${activePctY}%`,
          }}
          role="tooltip"
        >
          <div className="rag-html-tip__title">
            {activeNode.kind === 'query' ? `Query: ${activeNode.title}` : activeNode.title}
          </div>
          <div className="rag-html-tip__meta">
            {activeNode.score !== undefined
              ? `cos ${activeNode.score.toFixed(3)} · (${activeNode.x.toFixed(2)}, ${activeNode.y.toFixed(2)})`
              : `x: ${activeNode.x.toFixed(2)} · y: ${activeNode.y.toFixed(2)}`}
          </div>
        </div>
      )}
    </div>
  );
}
