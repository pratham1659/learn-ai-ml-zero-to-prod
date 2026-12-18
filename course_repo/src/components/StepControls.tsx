import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

interface StepControlsProps {
  current: number;
  total: number;
  isPlaying: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onJump: (index: number) => void;
  onReset: () => void;
}

export function StepControls({
  current,
  total,
  isPlaying,
  onPrev,
  onNext,
  onTogglePlay,
  onJump,
  onReset,
}: StepControlsProps) {
  const atStart = current === 0;
  const atEnd = current >= total - 1;

  return (
    <div className="step-controls">
      <div className="step-controls__buttons">
        <button
          type="button"
          className="btn-secondary"
          onClick={onPrev}
          disabled={atStart}
          aria-label="Previous step"
        >
          <ChevronLeft size={15} />
          Prev
        </button>

        <button
          type="button"
          className="step-play-btn"
          onClick={atEnd && !isPlaying ? onReset : onTogglePlay}
          aria-label={isPlaying ? 'Pause walkthrough' : atEnd ? 'Replay walkthrough' : 'Play walkthrough'}
        >
          {isPlaying ? (
            <>
              <Pause size={14} /> Pause
            </>
          ) : atEnd ? (
            <>
              <RotateCcw size={14} /> Replay
            </>
          ) : (
            <>
              <Play size={14} /> Play
            </>
          )}
        </button>

        <button
          type="button"
          className="btn-secondary"
          onClick={onNext}
          disabled={atEnd}
          aria-label="Next step"
        >
          Next
          <ChevronRight size={15} />
        </button>
      </div>

      <div className="step-dots" role="tablist" aria-label="Walkthrough steps">
        {Array.from({ length: total }, (_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === current}
            aria-label={`Go to step ${idx + 1}`}
            className={`step-dot ${idx === current ? 'is-active' : idx < current ? 'is-past' : ''}`}
            onClick={() => onJump(idx)}
          />
        ))}
      </div>

      <span className="step-hint">Keys: ← / → · Space</span>
    </div>
  );
}
