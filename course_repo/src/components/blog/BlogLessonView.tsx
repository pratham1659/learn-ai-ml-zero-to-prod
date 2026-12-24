import { ArrowUpRight, BookOpen, Check, Copy, Download, FileText, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Lesson } from '../../types/course';
import { tokenizePython } from '../../utils/highlightPython';
import { getNotebookLinks } from '../../utils/notebookLinks';
import { splitCodeOutput } from '../../utils/splitCodeOutput';
import { DocLinksBar } from '../DocLinksBar';
import { BlogFlowDiagram } from './BlogFlowDiagram';
import { BlogRichBlocks } from './BlogRichBlocks';
import { BlogWidgetRenderer } from './widgets/BlogWidgetRenderer';

interface BlogLessonViewProps {
  lesson: Lesson;
  courseShortTitle: string;
  moduleOrder: number;
  moduleTitle: string;
  lessonIndex: number;
  totalInCourse: number;
  openDetails?: string[];
  onToggleDetail?: (key: string, open: boolean) => void;
  onNavigateLesson: (lessonId: string) => void;
}

export function BlogLessonView({
  lesson,
  courseShortTitle,
  moduleOrder,
  moduleTitle,
  lessonIndex,
  totalInCourse,
  openDetails = [],
  onToggleDetail,
  onNavigateLesson,
}: BlogLessonViewProps) {
  const doc = lesson.blogDoc;
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedFile, setCopiedFile] = useState(false);
  const [activeCodeIdx, setActiveCodeIdx] = useState(0);
  const [activeNbIdx, setActiveNbIdx] = useState(0);

  const notebookRefs = useMemo(() => {
    if (!doc) return [];
    if (doc.notebookPaths && doc.notebookPaths.length > 0) return doc.notebookPaths;
    return doc.notebookPath ? [{ label: 'Notebook', path: doc.notebookPath }] : [];
  }, [doc]);

  const safeNbIdx = activeNbIdx < notebookRefs.length ? activeNbIdx : 0;
  const activeNotebook = notebookRefs[safeNbIdx] ?? null;
  const notebookLinks = useMemo(
    () => (activeNotebook ? getNotebookLinks(activeNotebook.path) : null),
    [activeNotebook]
  );

  const codeBlocks = useMemo(() => {
    if (!doc) return [];
    if (doc.codeExamples && doc.codeExamples.length > 0) return doc.codeExamples;
    return doc.code ? [doc.code] : [];
  }, [doc]);

  const safeCodeIdx = activeCodeIdx < codeBlocks.length ? activeCodeIdx : 0;
  const activeCode = codeBlocks[safeCodeIdx] ?? null;

  const isGenAi = courseShortTitle === 'Generative AI';

  const { mainSnippet, hiddenOutput } = useMemo(
    () => (activeCode ? splitCodeOutput(activeCode.snippet, isGenAi) : { mainSnippet: '', hiddenOutput: '' }),
    [activeCode, isGenAi]
  );

  const codeTokens = useMemo(
    () => (mainSnippet ? tokenizePython(mainSnippet) : []),
    [mainSnippet]
  );

  useEffect(() => {
    setCopiedCode(false);
    setCopiedFile(false);
    setActiveCodeIdx(0);
    setActiveNbIdx(0);
  }, [lesson.id]);

  if (!doc) return null;

  const richToc = useMemo(() => {
    if (!doc?.richBlocks) return [];
    return doc.richBlocks
      .filter((b): b is { type: 'h2'; text: string; id?: string } => b.type === 'h2' && Boolean(b.id))
      .map((b) => ({ id: b.id!, label: b.text }));
  }, [doc]);

  const tocItems = [
    { id: 'blog-overview', label: 'Overview' },
    ...richToc,
    ...(doc.diagram ? [{ id: 'blog-diagram', label: 'Visual Flow' }] : []),
    ...(doc.widget ? [{ id: 'blog-interactive', label: 'Interactive Lab' }] : []),
    ...(doc.callout ? [{ id: 'blog-callout', label: doc.callout.kind === 'worked' ? 'Worked Example' : 'Example & Note' }] : []),
    ...(doc.table ? [{ id: 'blog-compare', label: 'Comparison' }] : []),
    ...(doc.checklist ? [{ id: 'blog-checklist', label: 'Key Points' }] : []),
    ...(codeBlocks.length > 0 ? [{ id: 'blog-code', label: codeBlocks.length > 1 ? `Python Code (${codeBlocks.length})` : 'Python Code' }] : []),
    ...(notebookLinks ? [{ id: 'blog-notebook', label: 'Notebook' }] : []),
    ...(doc.practiceLinks && doc.practiceLinks.length > 0 ? [{ id: 'blog-practice', label: `Practice (${doc.practiceLinks.length})` }] : []),
    ...(doc.crossLink ? [{ id: 'blog-playground', label: 'Live Playground' }] : []),
  ];

  const handleCopyCode = async () => {
    if (!mainSnippet) return;
    try {
      await navigator.clipboard.writeText(mainSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const handleCopyFilename = async () => {
    if (!activeCode) return;
    try {
      await navigator.clipboard.writeText(activeCode.filename);
      setCopiedFile(true);
      setTimeout(() => setCopiedFile(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const calloutLabel =
    doc.callout?.kind === 'worked'
      ? 'Worked Example'
      : doc.callout?.kind === 'warning'
        ? 'Important Caveat'
        : doc.callout?.kind === 'note'
          ? 'Mental Model'
          : 'Example';

  return (
    <div className="blog-layout">
      <article className="blog-article">
        <header id="blog-overview" className="blog-header">
          <div className="blog-meta">
            <span className="module-badge tone-sage">
              {courseShortTitle} · {String(moduleOrder).padStart(2, '0')} {moduleTitle}
            </span>
            <span className="blog-pill">{doc.difficulty}</span>
            <span className="blog-meta__muted">
              <BookOpen size={12} aria-hidden="true" /> {doc.readTime}
            </span>
            <span className="blog-meta__muted">
              Lesson {lessonIndex + 1} of {totalInCourse}
            </span>
          </div>

          <h1 className="blog-title">{lesson.title}</h1>

          {doc.definition && (
            <div className="blog-rich__callout tone-teal" style={{ margin: '12px 0 18px' }}>
              <span className="blog-rich__tag tone-teal">Definition</span>
              <p className="blog-rich__callout-text">{doc.definition}</p>
            </div>
          )}

          <div className="blog-prose">
            {doc.leadParagraphs.map((p, idx) => (
              <p key={`lead-${idx}`}>{p}</p>
            ))}
          </div>
        </header>

        {doc.diagram && (
          <section id="blog-diagram" className="blog-section">
            <h2 className="blog-h2">Visual Flow</h2>
            <BlogFlowDiagram spec={doc.diagram} resetKey={lesson.id} />
          </section>
        )}

        {doc.widget && (
          <section id="blog-interactive" className="blog-section">
            <h2 className="blog-h2">Interactive Explorer</h2>
            <BlogWidgetRenderer widget={doc.widget} />
          </section>
        )}

        {doc.callout && (
          <section id="blog-callout" className={`blog-callout kind-${doc.callout.kind}`}>
            <div className="blog-callout__eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              <span>{calloutLabel}</span>
            </div>
            <h3 className="blog-callout__title">{doc.callout.title}</h3>
            <p className="blog-callout__body">{doc.callout.body}</p>
          </section>
        )}

        {doc.table && (
          <section id="blog-compare" className="blog-section">
            <h2 className="blog-h2">Side-by-Side Comparison</h2>
            <div className="compare-table-wrap blog-table-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    {doc.table.headers.map((h, i) => (
                      <th key={`th-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {doc.table.rows.map((row, rIdx) => (
                    <tr key={`tr-${rIdx}`}>
                      {row.map((cell, cIdx) => (
                        <td key={`td-${rIdx}-${cIdx}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {doc.checklist && (
          <section id="blog-checklist" className="blog-section">
            <h2 className="blog-h2">Key Points</h2>
            <ul className="blog-checklist">
              {doc.checklist.map((item, idx) => (
                <li key={`chk-${idx}`} className="blog-checklist__item">
                  <span className="takeaway-bullet">{idx + 1}</span>
                  <span>
                    <strong>{item.label}:</strong> {item.body}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {doc.bodyParagraphs && doc.bodyParagraphs.length > 0 && (
          <section className="blog-prose blog-closing-prose">
            {doc.bodyParagraphs.map((p, idx) => (
              <p key={`body-${idx}`}>{p}</p>
            ))}
          </section>
        )}

        {doc.richBlocks && doc.richBlocks.length > 0 && (
          <section id="blog-rich-content" className="blog-section">
            <BlogRichBlocks
              blocks={doc.richBlocks}
              openDetails={openDetails}
              onToggleDetail={onToggleDetail}
            />
          </section>
        )}

        {activeCode && (
          <section id="blog-code" className="blog-section">
            <h2 className="blog-h2">
              {codeBlocks.length > 1 ? `Python Examples (${codeBlocks.length})` : 'Python Example'}
            </h2>
            {codeBlocks.length > 1 && (
              <div className="blog-code-tabs" role="tablist" aria-label="Python code examples">
                {codeBlocks.map((blk, idx) => (
                  <button
                    key={`${blk.filename}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeCodeIdx}
                    className={`blog-preset-btn ${idx === safeCodeIdx ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveCodeIdx(idx);
                      setCopiedCode(false);
                      setCopiedFile(false);
                    }}
                  >
                    {blk.label ?? blk.filename}
                  </button>
                ))}
              </div>
            )}
            <div className="code-wrap">
              <div className="code-header">
                <button
                  type="button"
                  className={`copy-file-pill ${copiedFile ? 'is-copied' : ''}`}
                  onClick={handleCopyFilename}
                  title={`Copy filename "${activeCode.filename}"`}
                  aria-label={`Copy filename ${activeCode.filename}`}
                >
                  <FileText size={11} aria-hidden="true" />
                  <span>{copiedFile ? `Copied: ${activeCode.filename}` : activeCode.filename}</span>
                  {copiedFile ? <Check size={11} /> : <Copy size={11} />}
                </button>
                <button
                  type="button"
                  className={`copy-btn ${copiedCode ? 'is-copied' : ''}`}
                  onClick={handleCopyCode}
                >
                  {copiedCode ? <Check size={12} /> : <Copy size={12} />}
                  {copiedCode ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="code-pre">
                <code>
                  {codeTokens.map((tok, i) =>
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
            {activeCode.note && <p className="code-note">{activeCode.note}</p>}
            {hiddenOutput && (
              <details
                className="blog-rich__details kind-output"
                style={{ marginTop: 10 }}
                open={onToggleDetail ? openDetails.includes(`code-output:${safeCodeIdx}`) : undefined}
                onToggle={
                  onToggleDetail
                    ? (e) => {
                        onToggleDetail(
                          `code-output:${safeCodeIdx}`,
                          (e.currentTarget as HTMLDetailsElement).open
                        );
                      }
                    : undefined
                }
              >
                <summary className="blog-rich__summary">
                  <span className="blog-acc-summary">
                    <span className="blog-rich__badge kind-output">Output</span>
                    <span className="blog-acc-title">Show output</span>
                  </span>
                </summary>
                <div className="blog-rich__details-body">
                  <div className="code-wrap blog-rich-code">
                    <pre className="code-pre">
                      <code>{hiddenOutput}</code>
                    </pre>
                  </div>
                </div>
              </details>
            )}
          </section>
        )}

        {activeNotebook && notebookLinks && (
          <section id="blog-notebook" className="blog-notebook-bar" aria-label="Companion Jupyter notebook">
            <div className="blog-notebook-bar__info">
              <span className="blog-crosslink__eyebrow">Companion Notebook</span>
              {notebookRefs.length > 1 ? (
                <div className="blog-code-tabs" style={{ marginBottom: 0, marginTop: 4 }}>
                  {notebookRefs.map((nb, idx) => (
                    <button
                      key={nb.path}
                      type="button"
                      className={`blog-preset-btn ${idx === safeNbIdx ? 'is-active' : ''}`}
                      onClick={() => setActiveNbIdx(idx)}
                    >
                      {nb.label}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="blog-notebook-bar__desc">
                  Run every cell live in Google Colab, inspect it on GitHub, or download the <code>.ipynb</code> file.
                </p>
              )}
            </div>
            <div className="blog-btn-row">
              <a href={notebookLinks.colabUrl} target="_blank" rel="noreferrer" className="btn-primary blog-compact-btn">
                Open in Colab <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={notebookLinks.viewUrl} target="_blank" rel="noreferrer" className="blog-preset-btn blog-link-pill">
                View Notebook
              </a>
              <a href={notebookLinks.downloadUrl} target="_blank" rel="noreferrer" download className="blog-preset-btn blog-link-pill">
                <Download size={12} aria-hidden="true" /> Download .ipynb
              </a>
            </div>
          </section>
        )}

        {doc.practiceLinks && doc.practiceLinks.length > 0 && (
          <section id="blog-practice" className="blog-section">
            <h2 className="blog-h2">Practice Questions ({doc.practiceLinks.length})</h2>
            <div className="practice-grid">
              {doc.practiceLinks.map((q) => (
                <a
                  key={q.url}
                  href={q.url}
                  target="_blank"
                  rel="noreferrer"
                  className="practice-card"
                >
                  <span className="practice-card__num">{q.num}</span>
                  <span className="practice-card__title">{q.title}</span>
                  <ArrowUpRight size={13} className="practice-card__icon" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}

        {doc.crossLink && (
          <section id="blog-playground" className="blog-crosslink">
            <div>
              <span className="blog-crosslink__eyebrow">Try It Interactively</span>
              <h3 className="blog-crosslink__title">{doc.crossLink.label}</h3>
              <p className="blog-crosslink__desc">{doc.crossLink.description}</p>
            </div>
            <button
              type="button"
              className="btn-primary blog-compact-btn"
              onClick={() => onNavigateLesson(doc.crossLink!.lessonId)}
            >
              Open Lab <ArrowUpRight size={14} />
            </button>
          </section>
        )}

        {doc.docLinks && doc.docLinks.length > 0 && (
          <div className="blog-links-wrap">
            <DocLinksBar links={doc.docLinks} />
          </div>
        )}
      </article>

      <aside className="blog-toc" aria-label="On this page">
        <div className="blog-toc__card">
          <span className="blog-toc__title">On this page</span>
          <ul className="blog-toc__list">
            {tocItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="blog-toc__link"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
