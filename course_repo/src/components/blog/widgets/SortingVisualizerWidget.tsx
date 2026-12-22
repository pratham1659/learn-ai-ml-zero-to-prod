import { useEffect, useState } from 'react';

type Algo = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick';

interface SortFrame {
  arr: number[];
  active: number[];
  sorted: number[];
  comps: number;
  swaps: number;
}

const ALGO_INFO: Record<Algo, { label: string; time: string; space: string; stable: string }> = {
  bubble: { label: 'Bubble', time: 'O(n²)', space: 'O(1)', stable: 'Yes' },
  selection: { label: 'Selection', time: 'O(n²)', space: 'O(1)', stable: 'No' },
  insertion: { label: 'Insertion', time: 'O(n²)', space: 'O(1)', stable: 'Yes' },
  merge: { label: 'Merge', time: 'O(n log n)', space: 'O(n)', stable: 'Yes' },
  quick: { label: 'Quick', time: 'O(n log n) avg', space: 'O(log n)', stable: 'No' },
};

function buildFrames(input: number[], algo: Algo): SortFrame[] {
  const a = [...input];
  const frames: SortFrame[] = [{ arr: [...a], active: [], sorted: [], comps: 0, swaps: 0 }];
  let comps = 0;
  let swaps = 0;
  const done = new Set<number>();

  const push = (active: number[] = []) => {
    frames.push({ arr: [...a], active, sorted: [...done], comps, swaps });
  };

  if (algo === 'bubble') {
    for (let i = 0; i < a.length; i += 1) {
      for (let j = 0; j < a.length - i - 1; j += 1) {
        comps += 1;
        push([j, j + 1]);
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swaps += 1;
          push([j, j + 1]);
        }
      }
      done.add(a.length - i - 1);
    }
  } else if (algo === 'selection') {
    for (let i = 0; i < a.length; i += 1) {
      let minIdx = i;
      for (let j = i + 1; j < a.length; j += 1) {
        comps += 1;
        push([minIdx, j]);
        if (a[j] < a[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [a[i], a[minIdx]] = [a[minIdx], a[i]];
        swaps += 1;
      }
      done.add(i);
      push([i]);
    }
  } else if (algo === 'insertion') {
    done.add(0);
    for (let i = 1; i < a.length; i += 1) {
      let j = i;
      while (j > 0) {
        comps += 1;
        push([j - 1, j]);
        if (a[j - 1] > a[j]) {
          [a[j - 1], a[j]] = [a[j], a[j - 1]];
          swaps += 1;
          j -= 1;
          push([j]);
        } else break;
      }
      done.add(i);
    }
  } else if (algo === 'merge') {
    const sortRange = (l: number, r: number) => {
      if (l >= r) return;
      const m = Math.floor((l + r) / 2);
      sortRange(l, m);
      sortRange(m + 1, r);
      const merged: number[] = [];
      let i = l;
      let j = m + 1;
      while (i <= m && j <= r) {
        comps += 1;
        push([i, j]);
        if (a[i] <= a[j]) merged.push(a[i++]);
        else merged.push(a[j++]);
      }
      while (i <= m) merged.push(a[i++]);
      while (j <= r) merged.push(a[j++]);
      for (let k = 0; k < merged.length; k += 1) {
        a[l + k] = merged[k];
        swaps += 1;
        push([l + k]);
      }
    };
    sortRange(0, a.length - 1);
    a.forEach((_, idx) => done.add(idx));
  } else {
    const qs = (l: number, r: number) => {
      if (l > r) return;
      if (l === r) { done.add(l); return; }
      const pivot = a[r];
      let i = l;
      for (let j = l; j < r; j += 1) {
        comps += 1;
        push([j, r]);
        if (a[j] < pivot) {
          [a[i], a[j]] = [a[j], a[i]];
          swaps += 1;
          i += 1;
          push([i - 1, j]);
        }
      }
      [a[i], a[r]] = [a[r], a[i]];
      swaps += 1;
      done.add(i);
      push([i]);
      qs(l, i - 1);
      qs(i + 1, r);
    };
    qs(0, a.length - 1);
  }

  frames.push({ arr: [...a], active: [], sorted: a.map((_, i) => i), comps, swaps });
  return frames;
}

const DEFAULT_ARR = [38, 14, 52, 23, 61, 9, 44, 19];

export function SortingVisualizerWidget() {
  const [algo, setAlgo] = useState<Algo>('bubble');
  const [baseArr, setBaseArr] = useState<number[]>(DEFAULT_ARR);
  const [frames, setFrames] = useState<SortFrame[]>(() => buildFrames(DEFAULT_ARR, 'bubble'));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (step >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 220);
    return () => window.clearTimeout(id);
  }, [playing, step, frames.length]);

  const rebuild = (nextAlgo: Algo, arr = baseArr) => {
    setPlaying(false);
    setAlgo(nextAlgo);
    setBaseArr(arr);
    setFrames(buildFrames(arr, nextAlgo));
    setStep(0);
  };

  const shuffle = () => {
    const copy = [...baseArr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    rebuild(algo, copy);
  };

  const frame = frames[Math.min(step, frames.length - 1)];
  const maxVal = Math.max(...frame.arr, 1);
  const meta = ALGO_INFO[algo];

  return (
    <div className="blog-widget" aria-label="Interactive sorting algorithms visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Sorting Step-by-Step</span>
          <h3 className="blog-widget__title">
            {meta.label} Sort · {meta.time} · Space {meta.space} · Stable: {meta.stable}
          </h3>
        </div>
        <div className="blog-preset-row">
          {(Object.keys(ALGO_INFO) as Algo[]).map((k) => (
            <button key={k} type="button" className={`blog-preset-btn ${algo === k ? 'is-active' : ''}`} onClick={() => rebuild(k)}>
              {ALGO_INFO[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="dist-bars py-sort-bars">
        {frame.arr.map((v, idx) => {
          const isActive = frame.active.includes(idx);
          const isSorted = frame.sorted.includes(idx);
          return (
            <div key={idx} className="dist-col">
              <div className="dist-track">
                <div
                  className={`dist-fill ${isActive ? 'is-accent' : isSorted ? 'is-sorted' : ''}`}
                  style={{ height: `${(v / maxVal) * 100}%` }}
                />
              </div>
              <span className="dist-k">{v}</span>
            </div>
          );
        })}
      </div>

      <div className="blog-btn-row" style={{ marginTop: 10 }}>
        <button type="button" className="btn-primary blog-compact-btn" onClick={() => { if (step >= frames.length - 1) setStep(0); setPlaying((p) => !p); }}>
          {playing ? 'Pause' : step >= frames.length - 1 ? 'Replay' : 'Play'}
        </button>
        <button type="button" className="blog-preset-btn" onClick={() => { setPlaying(false); setStep((s) => Math.min(frames.length - 1, s + 1)); }}>
          Step →
        </button>
        <button type="button" className="blog-preset-btn" onClick={shuffle}>
          Shuffle
        </button>
      </div>

      <div className="blog-widget__status is-neutral">
        <span>Step <strong>{step} / {frames.length - 1}</strong> · Comparisons: <strong>{frame.comps}</strong> · Writes: <strong>{frame.swaps}</strong></span>
        <span>Coral = active · teal = unsorted · gold/dark = finalized</span>
      </div>
    </div>
  );
}
