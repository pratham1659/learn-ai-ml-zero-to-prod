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

const CARD_TONES = ['coral', 'teal', 'amber'] as const;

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

function parseQuickCheckSummary(summary: string): string | null {
  const match = summary.match(/^quick check\s*:?\s*(.*)$/i);
  if (!match) return null;
  return match[1].trim() || summary;
}

export function BlogRichBlocks({ blocks }: { blocks: BlogRichBlock[] }) {
  return (
    <div className="blog-rich">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'h2': {
            const isQuickCheck = /^quick check$/i.test(block.text.trim());
            return (
              <h2
                key={idx}
                id={block.id}
                className={`blog-rich__h2 ${isQuickCheck ? 'is-quick-check-h2' : ''}`}
              >
                {isQuickCheck && <span className="blog-qc-badge">Quick check</span>}
                {isQuickCheck ? 'Test Your Understanding' : block.text}
              </h2>
            );
          }
          case 'h3':
            return (
              <h3 key={idx} className="blog-rich__h3">
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p key={idx} className="blog-rich__p">
                {renderInlineCode(block.text)}
              </p>
            );
          case 'list':
            if (block.variant === 'cards') {
              return (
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
            }
            return block.ordered ? (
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
            );
          case 'flow':
            return (
              <div key={idx} className="blog-rich__flow" role="img" aria-label={block.steps.join(' to ')}>
                {block.steps.map((step, i) => (
                  <Fragment key={i}>
                    <span className="blog-rich__flow-step">{step}</span>
                    {i < block.steps.length - 1 && <span className="blog-rich__flow-arrow" aria-hidden="true">→</span>}
                  </Fragment>
                ))}
              </div>
            );
          case 'bars':
            return (
              <figure key={idx} className="blog-rich__figure">
                <div className="blog-rich__fig-title">{block.title}</div>
                <div className="blog-rich__bars">
                  {block.items.map((it, i) => (
                    <div key={i} className="blog-rich__bar-row">
                      <span className="blog-rich__bar-lbl">{it.label}</span>
                      <div className="blog-rich__bar-track">
                        <div className="blog-rich__bar-fill" style={{ width: `${Math.max(0, Math.min(100, it.pct))}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                {block.caption && <figcaption className="blog-rich__figcap">{block.caption}</figcaption>}
              </figure>
            );
          case 'tree':
            if (block.variant === 'nested') {
              return <NestedHierarchyIllustration key={idx} root={block.root} caption={block.caption} />;
            }
            return (
              <figure key={idx} className="blog-rich__figure">
                <ul className="blog-tree__list is-root">
                  <TreeBranch node={block.root} />
                </ul>
                {block.caption && <figcaption className="blog-rich__figcap">{block.caption}</figcaption>}
              </figure>
            );
          case 'code':
            return <RichCode key={idx} code={block.code} label={block.label} />;
          case 'table':
            return (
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
          case 'details': {
            const qcQuestion = parseQuickCheckSummary(block.summary);
            return (
              <details
                key={idx}
                className={`blog-rich__details ${qcQuestion ? 'is-quick-check' : ''}`}
              >
                <summary className="blog-rich__summary">
                  {qcQuestion ? (
                    <span className="blog-qc-summary">
                      <span className="blog-qc-badge">Quick check</span>
                      <span className="blog-qc-question">{qcQuestion}</span>
                      <span className="blog-qc-hint">Reveal answer</span>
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
          }
          default:
            return null;
        }
      })}
    </div>
  );
}
