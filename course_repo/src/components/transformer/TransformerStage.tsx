import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Focus,
  Lock,
  Maximize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { TransformerStageData, TransformerStageStep } from '../../types/transformer';
import { StateInspector } from '../StateInspector';
import { TransformerScene } from './TransformerScenes';

interface TransformerStageProps {
  lessonKey: string;
  data: TransformerStageData;
  step: TransformerStageStep;
  stepIndex: number;
  isPlaying: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJump: (idx: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

export function TransformerStage({
  lessonKey,
  data,
  step,
  stepIndex,
  isPlaying,
  onPrev,
  onNext,
  onJump,
  onTogglePlay,
  onReset,
}: TransformerStageProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [locked, setLocked] = useState(true);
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

  const autoAdjustView = useCallback((maxScale = 1.05) => {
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
    const dockOverlap = dockRect ? Math.max(0, clipRect.bottom - dockRect.top) + 12 : 56;

    const style = window.getComputedStyle(clip);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const padTop = Math.max(parseFloat(style.paddingTop) || 0, 12);
    const padBottom = Math.max(parseFloat(style.paddingBottom) || 0, dockOverlap);

    const availW = Math.max(180, clip.clientWidth - padLeft - padRight);
    const availH = Math.max(180, clip.clientHeight - padTop - padBottom);
    const sceneW = Math.max(1, scene.offsetWidth);
    const sceneH = Math.max(1, scene.offsetHeight);
    const nextZoom = Math.min(
      maxScale,
      Math.max(0.48, Number(Math.min(availW / sceneW, availH / sceneH).toFixed(3)))
    );

    const targetCenterY = padTop + availH / 2;
    const unscaledCenterY = scene.offsetTop + sceneH / 2;
    const nextY = Math.round(targetCenterY - unscaledCenterY);

    setZoom(nextZoom);
    setPan({ x: 0, y: nextY });
  }, []);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => autoAdjustView(1));
    const onResize = () => autoAdjustView(1);
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [lessonKey, autoAdjustView]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || locked) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const delta = e.ctrlKey ? -e.deltaY * 0.01 : -e.deltaY * 0.0025;
        setZoom((z) => Math.min(2.2, Math.max(0.48, Number((z + delta).toFixed(3)))));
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
    if (
      target.closest('button') ||
      target.closest('a') ||
      target.closest('.wsq-dock') ||
      target.closest('.wsq-canvas-top')
    ) {
      return;
    }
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
    setZoom((z) => Math.max(0.48, Number((z - 0.15).toFixed(2))));
  };
  const zoomIn = () => {
    if (locked) return;
    setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))));
  };

  const totalSteps = data.steps.length;

  return (
    <section className="diag-pane tf-pane" aria-label="Interactive Transformer walkthrough">
      <div className="diag-workspace">
        <div
          ref={canvasRef}
          className={`wsq-canvas diag-canvas tf-canvas ${dragging ? 'is-dragging' : ''} ${locked ? 'is-locked' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={fitView}
        >
          {/* GPU-composited blueprint grid (matches SQL Studio) */}
          <div
            className="wsq-grid-bg"
            style={{
              transform: `translate3d(${pan.x % 100}px, ${pan.y % 100}px, 0)`,
            }}
            aria-hidden="true"
          />

          {/* Top Floating Bar with Illustrated Transformer Reference Link */}
          <div className="wsq-canvas-top">
            <span className="stage-card__label diag-top-label">
              <Sparkles size={12} /> Illustrated Transformer
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <a
                href={data.blogRefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tf-blog-pill"
                title="Open Jay Alammar's Illustrated Transformer blog"
              >
                <span>{data.blogRefLabel}</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              {step.badge && <span className="stage-card__badge">{step.badge}</span>}
            </div>
          </div>

          {/* Pan/Zoom Inner Transformer Scene */}
          <div ref={sceneClipRef} className="wsq-scene-clip diag-scene-clip tf-scene-clip">
            <div
              ref={sceneRef}
              className="wsq-scene diag-scene tf-scene-wrap"
              style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
            >
              <TransformerScene data={data} step={step} stepIndex={stepIndex} />
            </div>
          </div>

          <span className="wsq-pan-hint">
            {locked
              ? 'pan & zoom locked · click lock icon to unlock'
              : 'drag to pan · scroll to zoom · double-click to fit'}
          </span>

          {/* Floating Play / Reset / Fit / Zoom / Lock Dock */}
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
              onClick={() => autoAdjustView(1.05)}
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
              disabled={locked || zoom <= 0.48}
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
              title="Reset zoom & position"
              aria-label="Reset zoom"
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

        {/* Right Side: Step Narrative + Formula + Live State Inspector */}
        <aside className="diag-side">
          <div className="wsq-side-card wsq-narrative-in" key={`tfnarr-${lessonKey}-${stepIndex}`}>
            <div className="wsq-step-meta">
              <span className="wsq-step-counter">
                STEP {stepIndex + 1} / {totalSteps}
              </span>
              {step.badge && <span className="wsq-step-tag">{step.badge}</span>}
            </div>

            <h2 className="wsq-side-title">{step.title}</h2>
            <p className="wsq-side-caption">{step.caption}</p>

            {(data.formula || step.dimensions) && (
              <div className="tf-formula-box">
                {data.formula && <div className="tf-formula-line">{data.formula}</div>}
                {step.dimensions && <div className="tf-dim-line">{step.dimensions}</div>}
              </div>
            )}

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

      {/* Horizontal Numbered Step Timeline (matches SQL Studio) */}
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
          {data.steps.map((s, idx) => {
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
