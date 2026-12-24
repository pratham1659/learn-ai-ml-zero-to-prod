import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { BlogRichBlock, BlogTreeNode } from '../../types/blog';
import { tokenizePython } from '../../utils/highlightPython';

const LAYER_STYLES = [
  { key: 'ai', badge: 'Layer 1 · AI', short: 'AI' },
  { key: 'ml', badge: 'Layer 2 · ML', short: 'ML' },
  { key: 'dl', badge: 'Layer 3 · DL', short: 'DL' },
  { key: 'genai', badge: 'Layer 4 · GenAI', short: 'GenAI' },
  { key: 'llm', badge: 'Core Example', short: 'LLM' },
] as const;

const CARD_TONES = ['coral', 'teal', 'amber', 'lavender'] as const;

function renderInlineCode(text: string): ReactNode {
  const jsonRe = /(\{"[^"]+":[^}]+\})/g;
  const parts = text.split(jsonRe);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="blog-inline-code">
        {part}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

function splitLeadItem(text: string): { lead: string; rest: string } | null {
  for (const sep of [' — ', ' → ']) {
    const idx = text.indexOf(sep);
    if (idx > 1 && idx <= 48) {
      return { lead: text.slice(0, idx).trim(), rest: text.slice(idx + sep.length).trim() };
    }
  }
  return null;
}

function renderListItemContent(text: string) {
  const split = splitLeadItem(text);
  if (!split) return renderInlineCode(text);
  return (
    <>
      <strong className="blog-rich__item-lead">{split.lead}</strong>
      <span className="blog-rich__item-sep" aria-hidden="true">—</span>
      <span className="blog-rich__item-desc">{renderInlineCode(split.rest)}</span>
    </>
  );
}

function isGlossaryParagraph(block: BlogRichBlock): { term: string; def: string } | null {
  if (block.type !== 'p') return null;
  const text = block.text.trim();
  const sep = ' — ';
  const idx = text.indexOf(sep);
  if (idx <= 1 || idx > 28) return null;
  const term = text.slice(0, idx).trim();
  const def = text.slice(idx + sep.length).trim();
  if (!def || /^demo challenge$/i.test(term)) return null;
  if (!/^[A-Z][A-Za-z0-9\s\-()]+$/.test(term)) return null;
  return { term, def };
}

function renderRichParagraph(text: string, key: number) {
  const promptMatch = text.match(/^(Prompt|Output)\s+—\s+(.+)$/s);
  if (promptMatch) {
    const isOut = /^output$/i.test(promptMatch[1]);
    return (
      <div key={key} className={`blog-rich__callout ${isOut ? 'tone-teal' : 'tone-amber'}`}>
        <span className={`blog-rich__tag ${isOut ? 'tone-teal' : 'tone-amber'}`}>{promptMatch[1]}</span>
        <p className="blog-rich__callout-text">{renderInlineCode(promptMatch[2])}</p>
      </div>
    );
  }

  const demoMatch = text.match(/^Demo challenge\s+—\s+(.+)$/s);
  if (demoMatch) {
    return (
      <div key={key} className="blog-rich__callout tone-amber">
        <span className="blog-rich__tag tone-amber">Demo challenge</span>
        <p className="blog-rich__callout-text">{renderInlineCode(demoMatch[1])}</p>
      </div>
    );
  }

  const phaseMatch = text.match(/^(Phases?\s+[\d,\sand–-]+|Math & ML|Deep Learning|Embeddings & RAG|APIs & Agents|Prompting & LLMs|LLMOps & Fine-Tuning)\s+·\s+([^.]+)\.\s+(.+)$/s);
  if (phaseMatch) {
    return (
      <div key={key} className="blog-rich__phase-card">
        <div className="blog-rich__phase-head">
          <span className="blog-rich__phase-pill">{phaseMatch[1]}</span>
          <strong className="blog-rich__phase-title">{phaseMatch[2]}</strong>
        </div>
        <p className="blog-rich__phase-body">{renderInlineCode(phaseMatch[3])}</p>
      </div>
    );
  }

  const lead = splitLeadItem(text);
  if (lead && /^(Definition|Note|Tip|Warning|Important|Key idea|Remember|Intent)$/i.test(lead.lead)) {
    const tone = /^warning$/i.test(lead.lead) ? 'coral' : 'teal';
    return (
      <div key={key} className={`blog-rich__callout tone-${tone}`}>
        <span className={`blog-rich__tag tone-${tone}`}>{lead.lead}</span>
        <p className="blog-rich__callout-text">{renderInlineCode(lead.rest)}</p>
      </div>
    );
  }

  const checkMatch = text.match(/^(Check your understanding\.)\s+(.+)$/s);
  if (checkMatch) {
    return (
      <p key={key} className="blog-rich__p">
        <strong className="blog-rich__q-lead">{checkMatch[1]}</strong>{' '}
        <span className="blog-rich__q-lead">{renderInlineCode(checkMatch[2])}</span>
      </p>
    );
  }

  const qMatch = text.match(/^([^?.!]{6,110}\?)\s+(.+)$/s);
  if (qMatch) {
    return (
      <p key={key} className="blog-rich__p">
        <strong className="blog-rich__q-lead">{qMatch[1]}</strong>{' '}
        <span className="blog-rich__q-answer">{renderInlineCode(qMatch[2])}</span>
      </p>
    );
  }

  return (
    <p key={key} className="blog-rich__p">
      {renderInlineCode(text)}
    </p>
  );
}

function parseH2Meta(text: string): { kind: 'default' | 'qc' | 'examples' | 'interview' | 'deep' | 'project' | 'numbered'; badge?: string; title: string } {
  const t = text.trim();
  if (/^quick check$/i.test(t)) return { kind: 'qc', badge: 'Quick check', title: 'Test Your Understanding' };
  if (/^three more examples$/i.test(t)) return { kind: 'examples', badge: 'Examples', title: t };
  if (/^interview q&a$/i.test(t)) return { kind: 'interview', badge: 'Interview Prep', title: t };
  if (/^go deeper$/i.test(t)) return { kind: 'deep', badge: 'Deep Dive', title: t };

  const projMatch = t.match(/^(\d+)\.\s+(.+)$/);
  if (projMatch) {
    const num = projMatch[1].padStart(2, '0');
    return { kind: 'project', badge: `Project ${num}`, title: projMatch[2] };
  }

  const secMatch = t.match(/^(\d+\.\d+)\s+(.+)$/);
  if (secMatch) {
    return { kind: 'default', title: secMatch[2] };
  }

  return { kind: 'default', title: t };
}

function parseH3Meta(text: string): { kind: 'default' | 'example' | 'step' | 'interview' | 'numbered'; badge?: string; tone?: 'coral' | 'teal' | 'amber' | 'lavender'; title: string } {
  const t = text.trim();
  const exMatch = t.match(/^Example\s+(\d+)\s+—\s+(.+)$/i);
  if (exMatch) {
    const n = Number(exMatch[1]) || 1;
    return { kind: 'example', badge: `Example ${exMatch[1]}`, tone: CARD_TONES[(n - 1) % CARD_TONES.length], title: exMatch[2] };
  }

  const stepMatch = t.match(/^Step\s+(\d+)\s+—\s+(.+)$/i);
  if (stepMatch) {
    return { kind: 'step', badge: `Step ${stepMatch[1]}`, tone: 'teal', title: stepMatch[2] };
  }

  const intMatch = t.match(/^Interview question\s+—\s+(.+)$/i);
  if (intMatch) {
    return { kind: 'interview', badge: 'Interview Q', tone: 'coral', title: intMatch[1] };
  }

  const numMatch = t.match(/^(\d+\.\d+)\s+(.+)$/);
  if (numMatch) {
    return { kind: 'numbered', badge: numMatch[1], tone: 'lavender', title: numMatch[2] };
  }

  return { kind: 'default', title: t };
}

type DetailsKind = 'default' | 'qc' | 'deep' | 'lab' | 'output' | 'tryit' | 'interview' | 'reasoning' | 'qa';

function parseDetailsMeta(summary: string): { kind: DetailsKind; badge?: string; title: string; hint?: string } {
  const s = summary.trim();
  const qc = s.match(/^quick check\s*:?\s*(.*)$/i);
  if (qc) return { kind: 'qc', badge: 'Quick check', title: qc[1].trim() || s, hint: 'Reveal answer' };
  if (/^how it works,\s*step by step$/i.test(s)) return { kind: 'deep', badge: 'Deep dive', title: s, hint: 'Expand' };
  if (/^python lab with output$/i.test(s)) return { kind: 'lab', badge: 'Python lab', title: s, hint: 'Open lab' };
  if (/^show output$/i.test(s)) return { kind: 'output', badge: 'Output', title: 'Show output' };
  const recap = s.match(/^Quick recap\s*[—:-]\s*(.+)$/i);
  if (recap) return { kind: 'reasoning', badge: 'Quick recap', title: recap[1].trim(), hint: 'Reveal answer' };
  if (/^show the reasoning$/i.test(s)) return { kind: 'reasoning', badge: 'Reasoning', title: s };

  const prac = s.match(/^Practical question\s+·\s+(.+)$/i);
  if (prac) return { kind: 'tryit', badge: 'Try it', title: prac[1], hint: 'Reveal note' };

  const intC = s.match(/^Interview challenge\s+—\s+(.+)$/i);
  if (intC) return { kind: 'interview', badge: 'Interview', title: intC[1], hint: 'Reveal answer' };

  if (s.endsWith('?')) return { kind: 'qa', badge: 'Question', title: s, hint: 'Reveal answer' };

  return { kind: 'default', title: s };
}

function TreeBranch({ node }: { node: BlogTreeNode }) {
  return (
    <li className="blog-tree__item">
      <div className={`blog-tree__node ${node.highlight ? 'is-path' : ''}`}>
        <strong>{node.title}</strong>
        {node.note && <span>{node.note}</span>}
      </div>
      {node.children && node.children.length > 0 && (
        <ul className="blog-tree__list">
          {node.children.map((child, idx) => (
            <TreeBranch key={`${child.title}-${idx}`} node={child} />
          ))}
        </ul>
      )}
    </li>
  );
}

interface SelectedTreeNode {
  title: string;
  note?: string;
  badge: string;
  toneKey: string;
  path: string[];
}

function collectLayerShorts(node: BlogTreeNode, out: { short: string; title: string; note?: string; key: string; badge: string; path: string[] }[] = [], trail: string[] = []) {
  const meta = LAYER_STYLES[Math.min(out.length, LAYER_STYLES.length - 1)];
  const nextTrail = [...trail, meta.short];
  if (out.length < 4) {
    out.push({ short: meta.short, title: node.title, note: node.note, key: meta.key, badge: meta.badge, path: nextTrail });
  }
  const next = node.children?.find((c) => c.highlight);
  if (next) return collectLayerShorts(next, out, nextTrail);
  return out;
}

function NestedLayer({
  node,
  depth,
  trail,
  selectedTitle,
  onSelect,
}: {
  node: BlogTreeNode;
  depth: number;
  trail: string[];
  selectedTitle: string | null;
  onSelect: (info: SelectedTreeNode) => void;
}) {
  const style = LAYER_STYLES[Math.min(depth, LAYER_STYLES.length - 1)];
  const children = node.children ?? [];
  const nextFocus = children.find((c) => c.highlight);
  const siblings = children.filter((c) => c !== nextFocus);
  const currentTrail = [...trail, style.short];
  const isSelected = selectedTitle === node.title;
  const hasSelection = selectedTitle !== null;

  if (children.length === 0) {
    return (
      <button
        type="button"
        className={`blog-nested__core tone-${style.key} is-interactive ${isSelected ? 'is-selected' : ''} ${hasSelection && !isSelected ? 'is-dimmed' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onSelect({ title: node.title, note: node.note, badge: style.badge, toneKey: style.key, path: currentTrail });
        }}
        aria-pressed={isSelected}
      >
        <div className="blog-nested__core-head">
          <span className={`blog-nested__pill tone-${style.key}`}>{style.badge}</span>
          <strong className="blog-nested__core-title">{node.title}</strong>
        </div>
        {node.note && <p className="blog-nested__core-note">{node.note}</p>}
      </button>
    );
  }

  return (
    <div
      className={`blog-nested__ring tone-${style.key} ${isSelected ? 'is-selected' : ''} ${hasSelection && !isSelected ? 'is-dimmed-ring' : ''}`}
    >
      <button
        type="button"
        className="blog-nested__head is-interactive"
        onClick={(e) => {
          e.stopPropagation();
          onSelect({ title: node.title, note: node.note, badge: style.badge, toneKey: style.key, path: currentTrail });
        }}
        aria-pressed={isSelected}
      >
        <span className={`blog-nested__pill tone-${style.key}`}>{style.badge}</span>
        <span className="blog-nested__title-group">
          <strong className="blog-nested__title">{node.title}</strong>
          {node.note && <span className="blog-nested__note">{node.note}</span>}
        </span>
      </button>

      <div className="blog-nested__body">
        {siblings.length > 0 && (
          <div className="blog-nested__siblings">
            {siblings.map((sib, i) => {
              const sibSelected = selectedTitle === sib.title;
              return (
                <button
                  type="button"
                  key={`${sib.title}-${i}`}
                  className={`blog-nested__sibling is-interactive ${sibSelected ? 'is-selected' : ''} ${hasSelection && !sibSelected ? 'is-dimmed' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect({
                      title: sib.title,
                      note: sib.note,
                      badge: `Inside ${style.short}`,
                      toneKey: style.key,
                      path: [...currentTrail, sib.title],
                    });
                  }}
                  aria-pressed={sibSelected}
                >
                  <span className="blog-nested__sibling-tag">Also inside</span>
                  <strong>{sib.title}</strong>
                  {sib.note && <span className="blog-nested__sibling-note">— {sib.note}</span>}
                </button>
              );
            })}
          </div>
        )}
        {nextFocus && (
          <div className="blog-nested__inner">
            <NestedLayer
              node={nextFocus}
              depth={depth + 1}
              trail={currentTrail}
              selectedTitle={selectedTitle}
              onSelect={onSelect}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function NestedHierarchyIllustration({ root, caption }: { root: BlogTreeNode; caption?: string }) {
  const layers = useMemo(() => collectLayerShorts(root), [root]);
  const [selected, setSelected] = useState<SelectedTreeNode | null>(null);

  const handleSelect = (info: SelectedTreeNode) => {
    setSelected((prev) => (prev?.title === info.title ? null : info));
  };

  return (
    <figure className="blog-rich__figure blog-nested-wrap">
      <div className="blog-nested__legend" role="tablist" aria-label="Select a layer to inspect">
        {layers.map((layer, idx) => {
          const isSel = selected?.title === layer.title;
          return (
            <Fragment key={layer.short}>
              <button
                type="button"
                role="tab"
                aria-selected={isSel}
                className={`blog-nested__legend-chip is-interactive ${isSel ? 'is-active' : ''}`}
                onClick={() =>
                  handleSelect({
                    title: layer.title,
                    note: layer.note,
                    badge: layer.badge,
                    toneKey: layer.key,
                    path: layer.path,
                  })
                }
              >
                <span className={`blog-nested__dot tone-${layer.key}`} />
                {layer.short}
              </button>
              {idx < layers.length - 1 && (
                <span className="blog-nested__superset" aria-hidden="true">⊃</span>
              )}
            </Fragment>
          );
        })}
        {selected ? (
          <button
            type="button"
            className="blog-nested__reset"
            onClick={() => setSelected(null)}
          >
            All layers
          </button>
        ) : (
          <span className="blog-nested__legend-hint">click any box to inspect</span>
        )}
      </div>

      <NestedLayer
        node={root}
        depth={0}
        trail={[]}
        selectedTitle={selected?.title ?? null}
        onSelect={handleSelect}
      />

      {selected && (
        <div className={`blog-nested__inspector tone-${selected.toneKey}`} role="status" aria-live="polite">
          <div className="blog-nested__inspector-top">
            <span className={`blog-nested__pill tone-${selected.toneKey}`}>{selected.badge}</span>
            <span className="blog-nested__breadcrumb">{selected.path.join(' › ')}</span>
          </div>
          <strong className="blog-nested__inspector-title">{selected.title}</strong>
          {selected.note && <p className="blog-nested__inspector-note">{selected.note}</p>}
        </div>
      )}

      {caption && <figcaption className="blog-rich__figcap">{caption}</figcaption>}
    </figure>
  );
}

function RichFlow({ steps, details }: { steps: string[]; details?: string[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
    } else {
      if (activeIdx >= steps.length - 1) setActiveIdx(0);
      setPlaying(true);
    }
  };

  const activeTone = CARD_TONES[activeIdx % CARD_TONES.length];
  const activeDetail = details?.[activeIdx];

  return (
    <div className="blog-rich__flow-card" aria-label={`Interactive flow: ${steps.join(' to ')}`}>
      <div className="blog-rich__flow-toolbar">
        <span className="blog-rich__flow-status">
          Step {activeIdx + 1} of {steps.length}
        </span>
        <div className="blog-rich__flow-controls">
          <button
            type="button"
            className="blog-rich__flow-btn"
            disabled={activeIdx === 0}
            onClick={() => { setPlaying(false); setActiveIdx((i) => Math.max(0, i - 1)); }}
          >
            Prev
          </button>
          <button
            type="button"
            className="blog-rich__flow-btn is-primary"
            onClick={handleTogglePlay}
          >
            {playing ? 'Pause' : activeIdx >= steps.length - 1 ? 'Replay' : 'Play'}
          </button>
          <button
            type="button"
            className="blog-rich__flow-btn"
            disabled={activeIdx >= steps.length - 1}
            onClick={() => { setPlaying(false); setActiveIdx((i) => Math.min(steps.length - 1, i + 1)); }}
          >
            Next
          </button>
        </div>
      </div>

      <div className={`blog-rich__flow ${steps.length >= 5 ? 'is-dense' : ''}`} role="tablist">
        {steps.map((step, i) => {
          const tone = CARD_TONES[i % CARD_TONES.length];
          const isActive = i === activeIdx;
          const isDone = i < activeIdx;
          return (
            <Fragment key={i}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`blog-rich__flow-step is-interactive tone-${tone} ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                onClick={() => { setPlaying(false); setActiveIdx(i); }}
              >
                <span className="blog-rich__flow-num" aria-hidden="true">{i + 1}</span>
                <span>{step}</span>
              </button>
              {i < steps.length - 1 && (
                <span
                  className={`blog-rich__flow-arrow ${i < activeIdx ? 'is-active' : ''}`}
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </Fragment>
          );
        })}
      </div>

      {activeDetail && (
        <div className={`blog-rich__flow-detail tone-${activeTone}`} role="status" aria-live="polite">
          <strong>{steps[activeIdx]}:</strong> {activeDetail}
        </div>
      )}
    </div>
  );
}

function BranchFanIllustration({ root, caption }: { root: BlogTreeNode; caption?: string }) {
  const branches = root.children ?? [];
  return (
    <figure className="blog-rich__figure blog-branches-wrap">
      <div className="blog-branches__root">
        <span className="blog-branches__root-tag">Start</span>
        <strong>{root.title}</strong>
        {root.note && <span>{root.note}</span>}
      </div>
      <div className="blog-branches__stem" aria-hidden="true" />
      <div className="blog-branches__grid">
        {branches.map((branch, idx) => {
          const tone = CARD_TONES[idx % CARD_TONES.length];
          const [label, role] = branch.title.split(' · ');
          return (
            <div key={`${branch.title}-${idx}`} className={`blog-branches__card tone-${tone}`}>
              <div className="blog-branches__card-head">
                <span className={`blog-rich__tag tone-${tone}`}>{role ?? `Branch ${idx + 1}`}</span>
                <strong>{label}</strong>
              </div>
              {branch.note && <p>{branch.note}</p>}
            </div>
          );
        })}
      </div>
      {caption && <figcaption className="blog-rich__figcap">{caption}</figcaption>}
    </figure>
  );
}

function RichCode({ code, label }: { code: string; label?: string }) {
  const tokens = useMemo(() => tokenizePython(code), [code]);
  return (
    <div className="code-wrap blog-rich-code">
      {label && (
        <div className="code-header">
          <span className="blog-rich-code__lbl">{label}</span>
        </div>
      )}
      <pre className="code-pre">
        <code>
          {tokens.map((tok, i) =>
            tok.type === 'plain' ? (
              tok.text
            ) : (
              <span key={i} className={`tok-${tok.type}`}>
                {tok.text}
              </span>
            )
          )}
        </code>
      </pre>
    </div>
  );
}

interface BlogRichBlocksProps {
  blocks: BlogRichBlock[];
  openDetails?: string[];
  onToggleDetail?: (key: string, open: boolean) => void;
  pathPrefix?: string;
}

export function BlogRichBlocks({
  blocks,
  openDetails = [],
  onToggleDetail,
  pathPrefix = 'root',
}: BlogRichBlocksProps) {
  const elements: ReactNode[] = [];
  const openSet = new Set(openDetails);

  for (let idx = 0; idx < blocks.length; idx++) {
    const block = blocks[idx];

    // Group 3+ consecutive "Term — Definition" paragraphs into a crisp 2-column Glossary grid
    const maybeGlossary = isGlossaryParagraph(block);
    if (maybeGlossary) {
      const items = [maybeGlossary];
      let j = idx + 1;
      while (j < blocks.length) {
        const nextG = isGlossaryParagraph(blocks[j]);
        if (!nextG) break;
        items.push(nextG);
        j++;
      }
      if (items.length >= 3) {
        elements.push(
          <dl key={`glossary-${idx}`} className="blog-glossary">
            {items.map((it, gIdx) => (
              <div key={gIdx} className={`blog-glossary__item tone-${CARD_TONES[gIdx % CARD_TONES.length]}`}>
                <dt className="blog-glossary__term">{it.term}</dt>
                <dd className="blog-glossary__def">{it.def}</dd>
              </div>
            ))}
          </dl>
        );
        idx = j - 1;
        continue;
      }
    }

    switch (block.type) {
      case 'h2': {
        const meta = parseH2Meta(block.text);
        elements.push(
          <h2 key={idx} id={block.id} className={`blog-rich__h2 kind-${meta.kind}`}>
            {meta.badge && <span className={`blog-rich__badge kind-${meta.kind}`}>{meta.badge}</span>}
            <span>{meta.title}</span>
          </h2>
        );
        break;
      }
      case 'h3': {
        const meta = parseH3Meta(block.text);
        elements.push(
          <h3 key={idx} className={`blog-rich__h3 kind-${meta.kind}`}>
            {meta.badge && (
              <span className={`blog-rich__tag tone-${meta.tone ?? 'teal'}`}>{meta.badge}</span>
            )}
            <span>{meta.title}</span>
          </h3>
        );
        break;
      }
      case 'p':
        elements.push(renderRichParagraph(block.text, idx));
        break;
      case 'list':
        if (block.variant === 'chips') {
          elements.push(
            <ul key={idx} className="blog-rich__chips">
              {block.items.map((it, i) => (
                <li key={i} className={`blog-rich__chip tone-${CARD_TONES[i % CARD_TONES.length]}`}>
                  {it}
                </li>
              ))}
            </ul>
          );
          break;
        }
        if (block.variant === 'cards') {
          elements.push(
            <ul key={idx} className="blog-rich__cards">
              {block.items.map((it, i) => {
                const split = splitLeadItem(it);
                const tone = CARD_TONES[i % CARD_TONES.length];
                return (
                  <li key={i} className={`blog-rich__card tone-${tone}`}>
                    <span className="blog-rich__card-num" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div className="blog-rich__card-body">
                      {split ? (
                        <>
                          <strong className="blog-rich__card-title">{split.lead}</strong>
                          <p className="blog-rich__card-desc">{renderInlineCode(split.rest)}</p>
                        </>
                      ) : (
                        <p className="blog-rich__card-desc">{renderInlineCode(it)}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          );
          break;
        }
        elements.push(
          block.ordered ? (
            <ol key={idx} className="blog-rich__list is-ordered">
              {block.items.map((it, i) => (
                <li key={i}>{renderListItemContent(it)}</li>
              ))}
            </ol>
          ) : (
            <ul key={idx} className="blog-rich__list">
              {block.items.map((it, i) => (
                <li key={i}>{renderListItemContent(it)}</li>
              ))}
            </ul>
          )
        );
        break;
      case 'flow':
        elements.push(<RichFlow key={idx} steps={block.steps} details={block.details} />);
        break;
      case 'bars':
        elements.push(
          <figure key={idx} className="blog-rich__figure blog-rich__bars-card">
            <div className="blog-rich__fig-head">
              <span className="blog-rich__tag tone-teal">Visual comparison</span>
              <div className="blog-rich__fig-title">{block.title}</div>
            </div>
            <div className="blog-rich__bars">
              {block.items.map((it, i) => {
                const tone = CARD_TONES[i % CARD_TONES.length];
                return (
                  <div key={i} className="blog-rich__bar-row">
                    <div className="blog-rich__bar-meta">
                      <span className="blog-rich__bar-lbl">{it.label}</span>
                      <span className="blog-rich__bar-pct">{Math.round(it.pct)}%</span>
                    </div>
                    <div className="blog-rich__bar-track">
                      <div
                        className={`blog-rich__bar-fill tone-${tone}`}
                        style={{ width: `${Math.max(0, Math.min(100, it.pct))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            {block.caption && <figcaption className="blog-rich__figcap">{block.caption}</figcaption>}
          </figure>
        );
        break;
      case 'tree':
        if (block.variant === 'nested') {
          elements.push(<NestedHierarchyIllustration key={idx} root={block.root} caption={block.caption} />);
          break;
        }
        if (block.variant === 'branches') {
          elements.push(<BranchFanIllustration key={idx} root={block.root} caption={block.caption} />);
          break;
        }
        elements.push(
          <figure key={idx} className="blog-rich__figure blog-nested-wrap">
            <ul className="blog-tree__list is-root">
              <TreeBranch node={block.root} />
            </ul>
            {block.caption && <figcaption className="blog-rich__figcap">{block.caption}</figcaption>}
          </figure>
        );
        break;
      case 'code':
        elements.push(<RichCode key={idx} code={block.code} label={block.label} />);
        break;
      case 'table':
        elements.push(
          <div key={idx} className="compare-table-wrap blog-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        break;
      case 'details': {
        const meta = parseDetailsMeta(block.summary);
        const detailKey = `${pathPrefix}:${idx}:${block.summary}`;
        const isOpen = openSet.has(detailKey);
        elements.push(
          <details
            key={detailKey}
            className={`blog-rich__details kind-${meta.kind}`}
            open={onToggleDetail ? isOpen : undefined}
            onToggle={
              onToggleDetail
                ? (e) => {
                    onToggleDetail(detailKey, (e.currentTarget as HTMLDetailsElement).open);
                  }
                : undefined
            }
          >
            <summary className="blog-rich__summary">
              {meta.kind !== 'default' ? (
                <span className="blog-acc-summary">
                  {meta.badge && (
                    <span className={`blog-rich__badge kind-${meta.kind}`}>{meta.badge}</span>
                  )}
                  <span className="blog-acc-title">{meta.title}</span>
                  {meta.hint && <span className="blog-acc-hint">{meta.hint}</span>}
                </span>
              ) : (
                block.summary
              )}
            </summary>
            <div className="blog-rich__details-body">
              <BlogRichBlocks
                blocks={block.blocks}
                openDetails={openDetails}
                onToggleDetail={onToggleDetail}
                pathPrefix={detailKey}
              />
            </div>
          </details>
        );
        break;
      }
      default:
        break;
    }
  }

  return <div className="blog-rich">{elements}</div>;
}
