import { Fragment, useMemo } from 'react';
import type { BlogRichBlock, BlogTreeNode } from '../../types/blog';
import { tokenizePython } from '../../utils/highlightPython';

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
  return (
    <div className="blog-rich">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={idx} id={block.id} className="blog-h2 blog-rich__h2">
                {block.text}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={idx} className="blog-rich__h3">
                {block.text}
              </h3>
            );
          case 'p':
            return (
              <p key={idx} className="blog-rich__p">
                {block.text}
              </p>
            );
          case 'list':
            return block.ordered ? (
              <ol key={idx} className="blog-rich__list">
                {block.items.map((it, i) => (
                  <li key={i}>{it}</li>
                ))}
              </ol>
            ) : (
              <ul key={idx} className="blog-rich__list">
                {block.items.map((it, i) => (
                  <li key={i}>{it}</li>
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
          case 'details':
            return (
              <details key={idx} className="blog-rich__details">
                <summary className="blog-rich__summary">{block.summary}</summary>
                <div className="blog-rich__details-body">
                  <BlogRichBlocks blocks={block.blocks} />
                </div>
              </details>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
