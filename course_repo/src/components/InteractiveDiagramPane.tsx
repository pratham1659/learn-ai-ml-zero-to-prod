import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Focus,
  Lock,
  Maximize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Unlock,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { DiagramEdge, DiagramNode, DiagramStep } from '../types/course';
import { DiagramStage } from './DiagramStage';
import { StateInspector } from './StateInspector';

interface InteractiveDiagramPaneProps {
  lessonKey: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  steps: DiagramStep[];
  step: DiagramStep;
  stepIndex: number;
  viewBox?: [number, number];
  isPlaying: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJump: (idx: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

export function InteractiveDiagramPane({
  lessonKey,
  nodes,
  edges,
  steps,
  step,
  stepIndex,
  viewBox,
  isPlaying,
  onPrev,
  onNext,
  onJump,
  onTogglePlay,
  onReset,
}: InteractiveDiagramPaneProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [locked, setLocked] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneClipRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number; active: boolean; moved: boolean }>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    active: false,
    moved: false,
  });

  const autoAdjustView = useCallback((maxScale = 1.15) => {
    const clip = sceneClipRef.current;
    const scene = sceneRef.current;
    if (!clip || !scene) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const dockEl = canvasRef.current?.querySelector('.wsq-dock') as HTMLElement | null;
    const clipRect = clip.getBoundingClientRect();
    const dockRect = dockEl?.getBoundingClientRect();
    const dockOverlap = dockRect ? Math.max(0, clipRect.bottom - dockRect.top) + 10 : 54;

    const style = window.getComputedStyle(clip);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const padTop = Math.max(parseFloat(style.paddingTop) || 0, 8);
    const padBottom = Math.max(parseFloat(style.paddingBottom) || 0, dockOverlap);

    const availW = Math.max(120, clip.clientWidth - padLeft - padRight);
    const availH = Math.max(120, clip.clientHeight - padTop - padBottom);
    const sceneW = Math.max(1, scene.offsetWidth);
    const sceneH = Math.max(1, scene.offsetHeight);
    const nextZoom = Math.min(
      maxScale,
      Math.max(0.45, Number(Math.min(availW / sceneW, availH / sceneH).toFixed(3)))
    );

    const targetCenterY = padTop + availH / 2;
    const unscaledCenterY = scene.offsetTop + sceneH / 2;
    const nextY = Math.round(targetCenterY - unscaledCenterY);

    setZoom(nextZoom);
    setPan({ x: 0, y: nextY });
  }, []);

  // Auto-fit & center the diagram by default on load, lesson switch, and resize
  useEffect(() => {
    setSelectedNodeId(null);
    const raf = window.requestAnimationFrame(() => autoAdjustView(1));
    const onResize = () => autoAdjustView(1);
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [lessonKey, autoAdjustView]);

  // Clear node spotlight on Escape
  useEffect(() => {
    if (!selectedNodeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNodeId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedNodeId]);

  // Smooth wheel / trackpad pinch zoom (disabled when locked so page scrolls normally)
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || locked) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const delta = e.ctrlKey ? -e.deltaY * 0.01 : -e.deltaY * 0.0025;
        setZoom((z) => Math.min(2.2, Math.max(0.5, Number((z + delta).toFixed(3)))));
      } else {
        setPan((p) => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }));
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [locked]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (locked || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('.wsq-dock') || target.closest('.wsq-canvas-top')) return;
    dragStart.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, active: true, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current.active) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (!dragStart.current.moved && Math.hypot(dx, dy) > 4) {
      dragStart.current.moved = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    if (dragStart.current.moved) {
      setPan({ x: dragStart.current.px + dx, y: dragStart.current.py + dy });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current.moved) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    dragStart.current.active = false;
    setDragging(false);
  };

  const fitView = () => {
    if (locked) return;
    autoAdjustView(1);
  };

  const zoomOut = () => {
    if (locked) return;
    setZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))));
  };
  const zoomIn = () => {
    if (locked) return;
    setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))));
  };

  const handleNodeClick = (nodeId: string) => {
    if (dragStart.current.moved) return;
    setSelectedNodeId((prev) => (prev === nodeId ? null : nodeId));
  };

  const selectedNode = selectedNodeId ? nodes.find((n) => n.id === selectedNodeId) : undefined;
  const totalSteps = steps.length;

  return (
    <section className="diag-pane" aria-label="Interactive diagram">
      <div className="diag-workspace">
        <div
          ref={canvasRef}
          className={`wsq-canvas diag-canvas ${dragging ? 'is-dragging' : ''} ${locked ? 'is-locked' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={fitView}
        >
          {/* GPU-composited blueprint grid (zero repaint on pan) */}
          <div
            className="wsq-grid-bg"
            style={{
              transform: `translate3d(${pan.x % 100}px, ${pan.y % 100}px, 0)`,
            }}
            aria-hidden="true"
          />

          {/* Top Floating Status Bar */}
          <div className="wsq-canvas-top">
            <span className="stage-card__label diag-top-label">
              <Play size={12} /> Interactive Walkthrough
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {selectedNode && (
                <button
                  type="button"
                  className="diag-focus-chip"
                  onClick={() => setSelectedNodeId(null)}
                  title="Clear node highlight (Esc)"
                >
                  Focused: {selectedNode.label} ×
                </button>
              )}
              {step.badge && <span className="stage-card__badge">{step.badge}</span>}
            </div>
          </div>

          {/* Pan/Zoom Inner Diagram Scene */}
          <div ref={sceneClipRef} className="wsq-scene-clip diag-scene-clip">
            <div
              ref={sceneRef}
              className="wsq-scene diag-scene"
              style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
            >
              <DiagramStage
                nodes={nodes}
                edges={edges}
                step={step}
                stepIndex={stepIndex}
                viewBox={viewBox}
                selectedNodeId={selectedNodeId}
                onSelectNode={handleNodeClick}
              />
            </div>
          </div>

          <span className="wsq-pan-hint">
            {locked
              ? 'pan & zoom locked · click lock icon to unlock'
              : 'drag to pan · scroll to zoom · click node to focus · double-click to fit'}
          </span>

          {/* Floating Play / Reset / Zoom / Lock Dock */}
          <div className="wsq-dock" role="toolbar" aria-label="Diagram controls">
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={onTogglePlay}
              title={isPlaying ? 'Pause' : 'Play'}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={onReset}
              title="Replay from start"
              aria-label="Replay from start"
            >
              <RotateCcw size={13} />
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={() => autoAdjustView(1.15)}
              title="Auto-adjust view to fit"
              aria-label="Auto-adjust view to fit"
            >
              <Focus size={14} />
            </button>
            <span className="wsq-dock-sep" aria-hidden="true" />
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={zoomOut}
              disabled={locked || zoom <= 0.5}
              title="Zoom out"
              aria-label="Zoom out"
            >
              <Minus size={14} />
            </button>
            <button
              type="button"
              className="wsq-dock-pct"
              onClick={fitView}
              disabled={locked}
              title="Reset zoom & position (100%)"
              aria-label="Reset zoom to 100%"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={fitView}
              disabled={locked}
              title="Fit view"
              aria-label="Fit view"
            >
              <Maximize2 size={12} />
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={zoomIn}
              disabled={locked || zoom >= 2.2}
              title="Zoom in"
              aria-label="Zoom in"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              className={`wsq-dock-btn ${locked ? 'is-locked' : ''}`}
              onClick={() => setLocked((l) => !l)}
              aria-pressed={locked}
              title={locked ? 'Unlock pan & zoom' : 'Lock pan & zoom'}
              aria-label={locked ? 'Unlock pan & zoom' : 'Lock pan & zoom'}
            >
              {locked ? <Lock size={13} /> : <Unlock size={13} />}
            </button>
          </div>
        </div>

        {/* Right Side: Step Narrative + Live State Inspector (matching SQL Studio) */}
        <aside className="diag-side">
          <div className="wsq-side-card wsq-narrative-in" key={`dnarr-${stepIndex}`}>
            <div className="wsq-step-meta">
              <span className="wsq-step-counter">
                STEP {stepIndex + 1} / {totalSteps}
              </span>
              {step.badge && <span className="wsq-step-tag">{step.badge}</span>}
            </div>

            <h2 className="wsq-side-title">{step.title}</h2>
            <p className="wsq-side-caption">{step.caption}</p>

            <div className="wsq-side-nav">
              <button
                type="button"
                className="btn-secondary"
                style={{ height: 36 }}
                disabled={stepIndex === 0}
                onClick={onPrev}
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ height: 36, flex: 1, fontSize: 13 }}
                disabled={stepIndex >= totalSteps - 1}
                onClick={onNext}
              >
                {stepIndex >= totalSteps - 1 ? 'Finished' : 'Next step'}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <StateInspector state={step.state} changedKeys={step.changedKeys} />
        </aside>
      </div>

      {/* Horizontal Numbered Step Timeline (matching SQL Studio) */}
      <div className="wsq-timeline" role="tablist" aria-label="Walkthrough steps">
        <button
          type="button"
          className="wsq-tl-arrow"
          disabled={stepIndex === 0}
          onClick={onPrev}
          aria-label="Previous step"
        >
          <ChevronLeft size={15} />
        </button>

        <div className="wsq-tl-track">
          {steps.map((s, idx) => {
            const isActive = idx === stepIndex;
            const isPast = idx < stepIndex;
            const isNextFromPlaying = isPlaying && idx === stepIndex + 1;
            return (
              <div key={idx} className="wsq-tl-seg">
                {idx > 0 && (
                  <span className={`wsq-tl-line ${isPast || isActive ? 'is-lit' : ''}`}>
                    {isNextFromPlaying && (
                      <span key={`fill-${stepIndex}`} className="wsq-tl-line-fill" />
                    )}
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`wsq-tl-chip ${isActive ? 'is-active' : ''} ${isActive && isPlaying ? 'is-playing' : ''} ${
                    isPast ? 'is-past' : ''
                  }`}
                  onClick={() => onJump(idx)}
                >
                  <span className="wsq-tl-num">{idx + 1}</span>
                  <span className="wsq-tl-label">{s.title}</span>
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="wsq-tl-arrow"
          disabled={stepIndex >= totalSteps - 1}
          onClick={onNext}
          aria-label="Next step"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}
