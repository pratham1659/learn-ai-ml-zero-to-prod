import { useState } from 'react';

type Mode = 'immutable' | 'alias' | 'shallow' | 'deep';

const META: Record<Mode, { title: string; op: string; idA: string; idB: string; isSame: boolean; eq: boolean; note: string }> = {
  immutable: {
    title: 'Immutable (int)',
    op: 'b = a; b += 1',
    idA: '0x1010',
    idB: '0x1030',
    isSame: false,
    eq: false,
    note: 'Integers cannot change in place, so Python creates a new int object and rebinds b.',
  },
  alias: {
    title: 'Alias (b = a)',
    op: 'b = a; b.append(9)',
    idA: '0x2040',
    idB: '0x2040',
    isSame: true,
    eq: true,
    note: 'Both names point to the SAME list object — mutating b mutates a too!',
  },
  shallow: {
    title: 'Shallow Copy',
    op: 'b = a.copy(); b[0].append(9)',
    idA: '0x2040',
    idB: '0x2080',
    isSame: false,
    eq: true,
    note: 'Outer lists differ, so b is not a — BUT inner nested list [1, 2] is still shared!',
  },
  deep: {
    title: 'Deep Copy',
    op: 'b = copy.deepcopy(a); b[0].append(9)',
    idA: '0x2040',
    idB: '0x20C0',
    isSame: false,
    eq: false,
    note: 'Every nested object is cloned recursively — a stays completely untouched.',
  },
};

export function MemoryRefsWidget() {
  const [mode, setMode] = useState<Mode>('alias');
  const [mutated, setMutated] = useState(false);

  const info = META[mode];

  const aDisplay =
    mode === 'immutable'
      ? '10'
      : mode === 'alias'
        ? mutated ? '[1, 2, 9]' : '[1, 2]'
        : mode === 'shallow'
          ? mutated ? '[[1, 2, 9]]' : '[[1, 2]]'
          : '[[1, 2]]';

  const bDisplay =
    mode === 'immutable'
      ? mutated ? '11' : '10'
      : mode === 'alias'
        ? mutated ? '[1, 2, 9]' : '[1, 2]'
        : mutated ? '[[1, 2, 9]]' : '[[1, 2]]';

  const changeMode = (m: Mode) => {
    setMode(m);
    setMutated(false);
  };

  return (
    <div className="blog-widget" aria-label="Interactive Python memory reference and copy visualizer">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · References, Aliasing & Copy</span>
          <h3 className="blog-widget__title">
            <code>{info.op}</code>
          </h3>
        </div>
        <div className="blog-preset-row">
          {(Object.keys(META) as Mode[]).map((m) => (
            <button key={m} type="button" className={`blog-preset-btn ${mode === m ? 'is-active' : ''}`} onClick={() => changeMode(m)}>
              {META[m].title}
            </button>
          ))}
        </div>
      </div>

      <div className="py-mem-board">
        <div className="py-mem-card">
          <span className="py-mem-label">Variable <code>a</code></span>
          <div className="py-mem-box">
            <span className="py-mem-id">{info.idA}</span>
            <strong className="py-mem-val">{aDisplay}</strong>
          </div>
        </div>
        <div className="py-mem-mid">
          <span className={`py-mem-badge ${info.isSame ? 'is-shared' : ''}`}>
            {info.isSame ? 'SAME OBJECT (a is b)' : 'DISTINCT (a is not b)'}
          </span>
        </div>
        <div className="py-mem-card">
          <span className="py-mem-label">Variable <code>b</code></span>
          <div className={`py-mem-box ${mutated ? 'is-mutated' : ''}`}>
            <span className="py-mem-id">{mutated && mode === 'immutable' ? info.idB : mode === 'immutable' ? info.idA : info.idB}</span>
            <strong className="py-mem-val">{bDisplay}</strong>
          </div>
        </div>
      </div>

      <div className="blog-btn-row" style={{ marginTop: 10 }}>
        <button type="button" className="btn-primary blog-compact-btn" onClick={() => setMutated(true)} disabled={mutated}>
          Run mutation
        </button>
        <button type="button" className="blog-preset-btn" onClick={() => setMutated(false)}>
          Reset
        </button>
      </div>

      <div className={`blog-widget__status ${mode === 'alias' || (mode === 'shallow' && mutated) ? 'is-neutral' : 'is-ok'}`}>
        <span><code>a == b</code>: <strong>{mutated ? String(info.eq) : 'True'}</strong> · <code>a is b</code>: <strong>{mutated || mode !== 'immutable' ? String(info.isSame) : 'True'}</strong></span>
        <span>{info.note}</span>
      </div>
    </div>
  );
}
