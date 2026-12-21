import { useState } from 'react';

type FamilyId = 'encoder' | 'decoder' | 'enc-dec';

const FAMILIES: Record<
  FamilyId,
  { title: string; badge: string; desc: string; bestFor: string }
> = {
  encoder: {
    title: 'Encoder-only (Bidirectional)',
    badge: 'Sees left + right context',
    desc: 'Every token attends to all other tokens in the sequence simultaneously.',
    bestFor: 'Classification, reranking, dense embeddings',
  },
  decoder: {
    title: 'Decoder-only (Causal)',
    badge: 'Sees past tokens only',
    desc: 'Causal mask blocks future positions so next-token prediction works left-to-right.',
    bestFor: 'Chat assistants, code generation, agents',
  },
  'enc-dec': {
    title: 'Encoder-Decoder (Seq2Seq)',
    badge: 'Bidirectional + Cross-Attn',
    desc: 'Encoder reads the full input; Decoder attends to its own past plus Encoder K, V.',
    bestFor: 'Translation, structured summarization',
  },
};

export function ArchFamiliesWidget() {
  const [active, setActive] = useState<FamilyId>('decoder');
  const info = FAMILIES[active];

  return (
    <div className="blog-widget" aria-label="Interactive transformer architecture families visual">
      <div className="blog-widget__head">
        <div>
          <span className="blog-widget__eyebrow">Interactive · Attention Connectivity</span>
          <h3 className="blog-widget__title">Compare how tokens see each other across model families</h3>
        </div>
        <div className="blog-preset-row">
          {(['encoder', 'decoder', 'enc-dec'] as FamilyId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`blog-preset-btn ${active === id ? 'is-active' : ''}`}
              onClick={() => setActive(id)}
            >
              {id === 'encoder' ? 'Encoder-only' : id === 'decoder' ? 'Decoder-only' : 'Enc-Dec'}
            </button>
          ))}
        </div>
      </div>

      <div className="arch-stage">
        <div className="arch-mini-grid">
          {['T1', 'T2', 'T3', 'T4'].map((row, r) => (
            <div key={row} className="arch-mini-row">
              {['T1', 'T2', 'T3', 'T4'].map((col, c) => {
                const allowed = active === 'encoder' ? true : c <= r;
                return (
                  <span
                    key={`${row}-${col}`}
                    className={`arch-dot ${allowed ? 'is-on' : 'is-off'} ${active === 'enc-dec' && c <= r ? 'is-cross' : ''}`}
                    title={allowed ? `${row} attends to ${col}` : `${row} masked from ${col}`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="arch-info">
          <span className="blog-pill">{info.badge}</span>
          <h4>{info.title}</h4>
          <p>{info.desc}</p>
          <span className="arch-best">Best for: <strong>{info.bestFor}</strong></span>
        </div>
      </div>
    </div>
  );
}
