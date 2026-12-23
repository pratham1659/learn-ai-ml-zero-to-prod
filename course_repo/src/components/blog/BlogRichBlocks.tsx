import { Fragment, useMemo, type ReactNode } from 'react';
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
  const sep = ' — ';
  const idx = text.indexOf(sep);
  if (idx > 1 && idx <= 48) {
    return { lead: text.slice(0, idx).trim(), rest: text.slice(idx + sep.length).trim() };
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
  const demoMatch = text.match(/^Demo challenge\s+—\s+(.+)$/s);
  if (demoMatch) {
    return (
      <div key={key} className="blog-rich__callout tone-amber">
        <span className="blog-rich__tag tone-amber">Demo challenge</span>
        <p className="blog-rich__callout-text">{renderInlineCode(demoMatch[1])}</p>
      </div>
    );
  }

  const phaseMatch = text.match(/^(Phases?\s+[\d,\sand]+)\s+·\s+([^.]+)\.\s+(.+)$/s);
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
  if (lead && /^(Note|Tip|Warning|Important|Key idea|Remember|Intent)$/i.test(lead.lead)) {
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

  if (s.endsWith('?')) return { kind: 'qa', badge: 'Q', title: s, hint: 'Answer' };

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

function collectLayerShorts(node: BlogTreeNode, out: string[] = []): string[] {
  const meta = LAYER_STYLES[Math.min(out.length, LAYER_STYLES.length - 1)];
  if (out.length < 4) out.push(meta.short);
  const next = node.children?.find((c) => c.highlight);
  if (next) return collectLayerShorts(next, out);
  return out;
}

function NestedLayer({ node, depth }: { node: BlogTreeNode; depth: number }) {
  const style = LAYER_STYLES[Math.min(depth, LAYER_STYLES.length - 1)];
  const children = node.children ?? [];
  const nextFocus = children.find((c) => c.highlight);
  const siblings = children.filter((c) => c !== nextFocus);

  if (children.length === 0) {
    return (
      <div className={`blog-nested__core tone-${style.key}`}>
        <div className="blog-nested__core-head">
          <span className={`blog-nested__pill tone-${style.key}`}>{style.badge}</span>
          <strong className="blog-nested__core-title">{node.title}</strong>
        </div>
        {node.note && <p className="blog-nested__core-note">{node.note}</p>}
      </div>
    );
  }

  return (
    <div className={`blog-nested__ring tone-${style.key}`}>
      <div className="blog-nested__head">
        <span className={`blog-nested__pill tone-${style.key}`}>{style.badge}</span>
        <div className="blog-nested__title-group">
          <strong className="blog-nested__title">{node.title}</strong>
          {node.note && <span className="blog-nested__note">{node.note}</span>}
        </div>
      </div>

      <div className="blog-nested__body">
        {siblings.length > 0 && (
          <div className="blog-nested__siblings">
            {siblings.map((sib, i) => (
              <div key={`${sib.title}-${i}`} className="blog-nested__sibling">
                <span className="blog-nested__sibling-tag">Also inside</span>
                <strong>{sib.title}</strong>
                {sib.note && <span className="blog-nested__sibling-note">— {sib.note}</span>}
              </div>
            ))}
          </div>
        )}
        {nextFocus && (
          <div className="blog-nested__inner">
            <NestedLayer node={nextFocus} depth={depth + 1} />
          </div>
        )}
      </div>
    </div>
  );
}

function NestedHierarchyIllustration({ root, caption }: { root: BlogTreeNode; caption?: string }) {
  const shorts = collectLayerShorts(root);
  return (
    <figure className="blog-rich__figure blog-nested-wrap">
      <div className="blog-nested__legend" aria-hidden="true">
        {shorts.map((short, idx) => {
          const style = LAYER_STYLES[idx];
          return (
            <Fragment key={short}>
              <span className="blog-nested__legend-chip">
                <span className={`blog-nested__dot tone-${style.key}`} />
                {short}
              </span>
              {idx < shorts.length - 1 && <span className="blog-nested__superset">⊃</span>}
            </Fragment>
          );
        })}
        <span className="blog-nested__legend-hint">each box sits inside the one around it</span>
      </div>
      <NestedLayer node={root} depth={0} />
      {caption && <figcaption className="blog-rich__figcap">{caption}</figcaption>}
    </figure>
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

export function BlogRichBlocks({ blocks }: { blocks: BlogRichBlock[] }) {
  const elements: ReactNode[] = [];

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
        elements.push(
          <div key={idx} className="blog-rich__flow" role="img" aria-label={block.steps.join(' to ')}>
            {block.steps.map((step, i) => {
              const tone = CARD_TONES[i % CARD_TONES.length];
              return (
                <Fragment key={i}>
                  <span className={`blog-rich__flow-step tone-${tone}`}>
                    <span className="blog-rich__flow-num" aria-hidden="true">{i + 1}</span>
                    {step}
                  </span>
                  {i < block.steps.length - 1 && (
                    <span className="blog-rich__flow-arrow" aria-hidden="true">→</span>
                  )}
                </Fragment>
              );
            })}
          </div>
        );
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
        elements.push(
          <details key={idx} className={`blog-rich__details kind-${meta.kind}`}>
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
              <BlogRichBlocks blocks={block.blocks} />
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
