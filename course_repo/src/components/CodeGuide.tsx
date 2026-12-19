import { Check, Copy, Download, FileText } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { LessonLab } from '../types/course';
import { tokenizePython } from '../utils/highlightPython';

interface CodeGuideProps {
  lab: LessonLab;
}

function HighlightedPython({ code }: { code: string }) {
  const tokens = useMemo(() => tokenizePython(code), [code]);
  return (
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
  );
}

export function CodeGuide({ lab }: CodeGuideProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      /* ignore */
    }
  };

  const uvCmd = `uv init --no-readme && uv add ${lab.uvPackages.join(' ')}`;
  const runCmd = `uv run ${lab.filename}`;
  const envSnippet = lab.envVars
    .map((v) => `# ${v.hint}\n${v.key}=${v.placeholder}`)
    .join('\n\n');

  const fullScript = useMemo(
    () =>
      [
        `"""${lab.title} — run locally with: ${runCmd}"""`,
        ...lab.cells.map((c) => `# ${c.title}\n# ${c.explanation}\n${c.code}`),
        '',
      ].join('\n\n'),
    [lab.title, lab.cells, runCmd]
  );

  const downloadScript = () => {
    const blob = new Blob([fullScript], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = lab.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const renderFileHeader = (keyPrefix: string, filename: string, copyContent: string) => {
    const nameCopied = copiedKey === `${keyPrefix}-name`;
    const codeCopied = copiedKey === `${keyPrefix}-code`;

    return (
      <div className="code-header">
        <button
          type="button"
          className={`copy-file-pill ${nameCopied ? 'is-copied' : ''}`}
          onClick={() => copyText(`${keyPrefix}-name`, filename)}
          title={`Copy filename "${filename}"`}
          aria-label={`Copy filename ${filename}`}
        >
          <FileText size={11} aria-hidden="true" />
          <span>{nameCopied ? `Copied: ${filename}` : filename}</span>
          {nameCopied ? <Check size={11} /> : <Copy size={11} />}
        </button>
        <button
          type="button"
          className={`copy-btn ${codeCopied ? 'is-copied' : ''}`}
          onClick={() => copyText(`${keyPrefix}-code`, copyContent)}
        >
          {codeCopied ? <Check size={12} /> : <Copy size={12} />}
          {codeCopied ? 'Copied' : 'Copy'}
        </button>
      </div>
    );
  };

  return (
    <div className="lab-wrap">
      <div className="lab-header">
        <div>
          <h3 className="lab-header__title">{lab.title}</h3>
          <p className="lab-header__desc">{lab.description}</p>
        </div>

        <div className="lab-toolbar">
          <button
            type="button"
            className="btn-secondary"
            style={{ height: 32, padding: '0 11px', fontSize: 12 }}
            onClick={() => copyText('top-filename', lab.filename)}
            title={`Copy filename "${lab.filename}"`}
          >
            {copiedKey === 'top-filename' ? <Check size={13} /> : <FileText size={13} />}
            {copiedKey === 'top-filename' ? 'Name Copied' : lab.filename}
          </button>

          <button
            type="button"
            className="btn-secondary"
            style={{ height: 32, padding: '0 11px', fontSize: 12 }}
            onClick={() => copyText('full-script', fullScript)}
            title={`Copy complete ${lab.filename} source code`}
          >
            {copiedKey === 'full-script' ? <Check size={13} /> : <Copy size={13} />}
            {copiedKey === 'full-script' ? 'Full Code Copied' : 'Copy Full File'}
          </button>

          <button
            type="button"
            className="btn-primary"
            style={{ height: 32, padding: '0 13px', fontSize: 12 }}
            onClick={downloadScript}
          >
            <Download size={13} /> Download .py
          </button>
        </div>
      </div>

      {/* Step 0: Local setup & .env */}
      <div className="lab-cell">
        <div className="lab-cell__head">
          <span className="lab-cell__num">Setup</span>
          <span className="lab-cell__title">Install Dependencies with uv &amp; Create .env</span>
        </div>
        <p className="lab-cell__explain">
          Create a local folder, install packages with <code>uv</code>, and optionally add a{' '}
          <code>.env</code> file for API keys.
        </p>

        <div className="code-wrap">
          {renderFileHeader('uv-setup', 'terminal', uvCmd)}
          <pre className="code-pre">
            <code>
              <span className="tok-function">uv</span> <span className="tok-variable">init</span>{' '}
              <span className="tok-punct">--no-readme</span>{' '}
              <span className="tok-keyword-ctrl">&amp;&amp;</span>{' '}
              <span className="tok-function">uv</span> <span className="tok-variable">add</span>{' '}
              <span className="tok-type">{lab.uvPackages.join(' ')}</span>
            </code>
          </pre>
        </div>

        <div className="code-wrap">
          {renderFileHeader('env-example', '.env', envSnippet)}
          <HighlightedPython code={envSnippet} />
        </div>
      </div>

      {/* Explained Code Sections */}
      {lab.cells.map((cell, idx) => (
        <div key={cell.id} className="lab-cell">
          <div className="lab-cell__head">
            <span className="lab-cell__num">[{idx + 1}]</span>
            <span className="lab-cell__title">{cell.title}</span>
          </div>
          <p className="lab-cell__explain">{cell.explanation}</p>
          <div className="code-wrap">
            {renderFileHeader(cell.id, lab.filename, cell.code)}
            <HighlightedPython code={cell.code} />
          </div>
        </div>
      ))}

      {/* Final run command */}
      <div className="lab-cell">
        <div className="lab-cell__head">
          <span className="lab-cell__num">Run</span>
          <span className="lab-cell__title">Execute Locally</span>
        </div>
        <p className="lab-cell__explain">
          Paste the sections above into <code>{lab.filename}</code> (or click{' '}
          <strong>Copy Full File</strong> / <strong>Download .py</strong>) and run it from your
          terminal.
        </p>
        <div className="code-wrap">
          {renderFileHeader('run-cmd', 'terminal', runCmd)}
          <pre className="code-pre">
            <code>
              <span className="tok-function">uv</span> <span className="tok-variable">run</span>{' '}
              <span className="tok-string">{lab.filename}</span>
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
