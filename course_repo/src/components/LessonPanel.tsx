import { Check, Code2, Copy, FileCode2, FileText, HelpCircle, Sparkles, Table2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { Lesson } from '../types/course';
import { tokenizePython } from '../utils/highlightPython';
import { tokenizeSql } from '../utils/highlightSql';
import { splitCodeOutput } from '../utils/splitCodeOutput';
import { CodeGuide } from './CodeGuide';
import { DocLinksBar } from './DocLinksBar';

type TabId = 'takeaways' | 'code' | 'compare' | 'quiz' | 'lab';

interface LessonPanelProps {
  lesson: Lesson;
  courseShortTitle?: string;
  isCompleted: boolean;
  savedQuizAnswer?: number | null;
  onSelectQuizAnswer?: (optionIndex: number) => void;
  onPassQuiz: () => void;
}

export function LessonPanel({
  lesson,
  courseShortTitle,
  isCompleted,
  savedQuizAnswer = null,
  onSelectQuizAnswer,
  onPassQuiz,
}: LessonPanelProps) {
  const [tab, setTab] = useState<TabId>('code');
  const [copied, setCopied] = useState(false);
  const [copiedFile, setCopiedFile] = useState(false);
  const [picked, setPicked] = useState<number | null>(savedQuizAnswer);
  const isSql = lesson.code.filename.toLowerCase().endsWith('.sql');
  const isGenAi = courseShortTitle === 'Generative AI';
  const { mainSnippet, hiddenOutput } = useMemo(
    () => splitCodeOutput(lesson.code.snippet, !isSql && isGenAi),
    [lesson.code.snippet, isSql, isGenAi]
  );
  const codeTokens = useMemo(
    () => (isSql ? tokenizeSql(mainSnippet) : tokenizePython(mainSnippet)),
    [isSql, mainSnippet]
  );

  useEffect(() => {
    setPicked(savedQuizAnswer);
  }, [lesson.id, savedQuizAnswer]);

  useEffect(() => {
    setCopied(false);
    setCopiedFile(false);
    setTab(lesson.lab ? 'lab' : 'code');
  }, [lesson.id, lesson.lab]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(mainSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard may be blocked in insecure contexts */
    }
  };

  const handleCopyFilename = async () => {
    try {
      await navigator.clipboard.writeText(lesson.code.filename);
      setCopiedFile(true);
      setTimeout(() => setCopiedFile(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const handlePick = (idx: number) => {
    setPicked(idx);
    onSelectQuizAnswer?.(idx);
    if (idx === lesson.quiz.correctIndex) {
      onPassQuiz();
    }
  };

  return (
    <section className="detail-card" aria-label="Lesson reference">
      <div className="tabs-bar" role="tablist">
        {lesson.lab && (
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'lab'}
            className={`tab-btn ${tab === 'lab' ? 'is-active' : ''}`}
            onClick={() => setTab('lab')}
          >
            <FileCode2 size={14} /> Full Code
          </button>
        )}

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'code'}
          className={`tab-btn ${tab === 'code' ? 'is-active' : ''}`}
          onClick={() => setTab('code')}
        >
          <Code2 size={14} /> {isSql ? 'SQL Pattern' : 'Python Pattern'}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'takeaways'}
          className={`tab-btn ${tab === 'takeaways' ? 'is-active' : ''}`}
          onClick={() => setTab('takeaways')}
        >
          <Sparkles size={14} /> Key Takeaways
        </button>

        {lesson.comparison && (
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'compare'}
            className={`tab-btn ${tab === 'compare' ? 'is-active' : ''}`}
            onClick={() => setTab('compare')}
          >
            <Table2 size={14} /> Compare
          </button>
        )}

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'quiz'}
          className={`tab-btn ${tab === 'quiz' ? 'is-active' : ''}`}
          onClick={() => setTab('quiz')}
        >
          <HelpCircle size={14} /> Quick Check
          {isCompleted && <Check size={13} color="var(--ok-ink)" />}
        </button>
      </div>

      <div className="tab-body">
        {tab === 'lab' && lesson.lab && <CodeGuide lab={lesson.lab} />}

        {tab === 'code' && (
          <div>
            <div className="code-wrap">
              <div className="code-header">
                <button
                  type="button"
                  className={`copy-file-pill ${copiedFile ? 'is-copied' : ''}`}
                  onClick={handleCopyFilename}
                  title={`Copy filename "${lesson.code.filename}"`}
                  aria-label={`Copy filename ${lesson.code.filename}`}
                >
                  <FileText size={11} aria-hidden="true" />
                  <span>{copiedFile ? `Copied: ${lesson.code.filename}` : lesson.code.filename}</span>
                  {copiedFile ? <Check size={11} /> : <Copy size={11} />}
                </button>
                <button
                  type="button"
                  className={`copy-btn ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopy}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copied' : 'Copy'}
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
            {lesson.code.note && <p className="code-note">{lesson.code.note}</p>}
            {hiddenOutput && (
              <details className="blog-rich__details kind-output" style={{ marginTop: 10 }}>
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
          </div>
        )}

        {tab === 'takeaways' && (
          <ul className="takeaways">
            {lesson.keyTakeaways.map((point, idx) => (
              <li key={idx} className="takeaway-item">
                <span className="takeaway-bullet">{idx + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === 'compare' && lesson.comparison && (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  {lesson.comparison.headers.filter(Boolean).map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lesson.comparison.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.filter((c): c is string => c !== undefined).map((cell, cIdx) => (
                      <td key={cIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'quiz' && (
          <div>
            <p className="quiz-question">{lesson.quiz.question}</p>
            <div className="quiz-options">
              {lesson.quiz.options.map((opt, idx) => {
                const isSelected = picked === idx;
                const isCorrect = idx === lesson.quiz.correctIndex;
                let cls = 'quiz-option';
                if (picked !== null) {
                  if (isCorrect) cls += ' is-correct';
                  else if (isSelected) cls += ' is-wrong';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    onClick={() => handlePick(idx)}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        fontWeight: 700,
                        opacity: 0.7,
                      }}
                    >
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div className="quiz-feedback">
                <strong>
                  {picked === lesson.quiz.correctIndex ? 'Correct — lesson marked complete. ' : 'Not quite. '}
                </strong>
                {lesson.quiz.explanation}
              </div>
            )}
          </div>
        )}
      </div>
      {lesson.docLinks && lesson.docLinks.length > 0 && (
        <DocLinksBar links={lesson.docLinks} />
      )}
    </section>
  );
}
