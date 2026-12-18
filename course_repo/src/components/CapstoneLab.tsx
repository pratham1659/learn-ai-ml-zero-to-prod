import {
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Play,
  RefreshCw,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { LabCell, LessonLab } from '../types/course';
import { tokenizePython } from '../utils/highlightPython';

const RUNNER_URL = 'http://127.0.0.1:8765';
const START_CMD = 'uv run course_repo/runner/local_runner.py';

interface CapstoneLabProps {
  lab: LessonLab;
}

interface CellOutput {
  ok: boolean;
  text: string;
  mode: 'local' | 'preview';
  durationMs?: number;
}

interface RunnerHealth {
  connected: boolean;
  uvAvailable: boolean;
  envReady: boolean;
}

function HighlightedCode({ code }: { code: string }) {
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

export function CapstoneLab({ lab }: CapstoneLabProps) {
  const [health, setHealth] = useState<RunnerHealth>({
    connected: false,
    uvAvailable: false,
    envReady: false,
  });
  const [checking, setChecking] = useState(false);
  const [settingUp, setSettingUp] = useState(false);
  const [setupOutput, setSetupOutput] = useState<CellOutput | null>(null);
  const [envValues, setEnvValues] = useState<Record<string, string>>({});
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [runningId, setRunningId] = useState<string | null>(null);
  const [outputs, setOutputs] = useState<Record<string, CellOutput>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [hitlDecision, setHitlDecision] = useState<'yes' | 'no'>('yes');

  const checkRunner = useCallback(async () => {
    setChecking(true);
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 1400);
      const res = await fetch(`${RUNNER_URL}/health`, { signal: controller.signal });
      window.clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as { uvAvailable?: boolean; envReady?: boolean };
        setHealth({
          connected: true,
          uvAvailable: Boolean(data.uvAvailable),
          envReady: Boolean(data.envReady),
        });
      } else {
        setHealth({ connected: false, uvAvailable: false, envReady: false });
      }
    } catch {
      setHealth({ connected: false, uvAvailable: false, envReady: false });
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    checkRunner();
  }, [checkRunner]);

  const uvCmd = `uv init --no-readme && uv add ${lab.uvPackages.join(' ')}`;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      /* ignore */
    }
  };

  const handleInstallDeps = async () => {
    if (!health.connected) {
      setSetupOutput({
        ok: true,
        mode: 'preview',
        text: `Preview mode: run "${START_CMD}" in your terminal to install locally.\nCommand: ${uvCmd}`,
      });
      return;
    }

    setSettingUp(true);
    setSetupOutput(null);
    try {
      const res = await fetch(`${RUNNER_URL}/setup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packages: lab.uvPackages }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        stdout?: string;
        stderr?: string;
        durationMs?: number;
      };
      setSetupOutput({
        ok: Boolean(data.ok),
        mode: 'local',
        durationMs: data.durationMs,
        text: (data.stdout || data.stderr || 'Setup finished.').trim(),
      });
      await checkRunner();
    } catch {
      setSetupOutput({
        ok: false,
        mode: 'local',
        text: 'Could not reach local runner at 127.0.0.1:8765.',
      });
    } finally {
      setSettingUp(false);
    }
  };

  const buildPreviewOutput = (cell: LabCell, decision: 'yes' | 'no') => {
    const svc = envValues.DEPLOY_TARGET_SERVICE?.trim() || 'payments-api';
    if (cell.isHitl && decision === 'no') {
      return `[abort] release rejected by SRE\nFinal state: {'service': '${svc}', 'checks': ['sec:0-vulns', 'load:p95-42ms'], 'risk': 'high', 'approved': False, 'deployed': False, 'status': 'aborted'}`;
    }
    return cell.simulatedOutput.replaceAll('payments-api', svc);
  };

  const runCell = async (index: number, decisionOverride?: 'yes' | 'no') => {
    const cell = lab.cells[index];
    const decision = decisionOverride ?? hitlDecision;
    setRunningId(cell.id);

    if (!health.connected) {
      await new Promise((r) => setTimeout(r, 320));
      setOutputs((prev) => ({
        ...prev,
        [cell.id]: {
          ok: true,
          mode: 'preview',
          text: buildPreviewOutput(cell, decision),
        },
      }));
      setRunningId(null);
      return;
    }

    // Run cumulative cells 0..index so local Python has full prior definitions & state
    const cumulativeCode = lab.cells
      .slice(0, index + 1)
      .map((c) => `# --- ${c.title} ---\n${c.code}`)
      .join('\n\n');

    const envPayload: Record<string, string> = { ...envValues, HITL_DECISION: decision };

    try {
      const res = await fetch(`${RUNNER_URL}/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: cumulativeCode, env: envPayload }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        stdout?: string;
        stderr?: string;
        durationMs?: number;
      };
      const combined = [data.stdout, data.stderr].filter(Boolean).join('\n').trim();
      setOutputs((prev) => ({
        ...prev,
        [cell.id]: {
          ok: Boolean(data.ok),
          mode: 'local',
          durationMs: data.durationMs,
          text: combined || '(finished with no output)',
        },
      }));
    } catch {
      setOutputs((prev) => ({
        ...prev,
        [cell.id]: {
          ok: false,
          mode: 'local',
          text: 'Connection lost to local runner at http://127.0.0.1:8765.',
        },
      }));
    } finally {
      setRunningId(null);
    }
  };

  const runAll = async () => {
    for (let i = 0; i < lab.cells.length; i++) {
      await runCell(i);
    }
  };

  const downloadScript = () => {
    const body = [
      `"""${lab.title} — run locally with: uv run ${lab.filename}"""`,
      ...lab.cells.map((c) => `# ${c.title}\n# ${c.explanation}\n${c.code}`),
      '',
    ].join('\n\n');
    const blob = new Blob([body], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = lab.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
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
            onClick={downloadScript}
          >
            <Download size={13} /> {lab.filename}
          </button>
          <button
            type="button"
            className="btn-primary"
            style={{ height: 32, padding: '0 13px', fontSize: 12 }}
            onClick={runAll}
            disabled={runningId !== null}
          >
            <Play size={12} /> Run All
          </button>
        </div>
      </div>

      {/* Runner Connection Bar */}
      <div className={`runner-bar ${health.connected ? 'is-live' : ''}`}>
        <div className="runner-bar__info">
          <Terminal size={14} />
          {health.connected ? (
            <span>
              <strong>Local uv Runner Connected</strong> · Real Python executes on{' '}
              <code>127.0.0.1:8765</code>
              {health.envReady ? ' · venv ready' : ' · install deps below'}
            </span>
          ) : (
            <span>
              <strong>Preview Mode</strong> · Start local runner to execute real code:{' '}
              <code>{START_CMD}</code>
            </span>
          )}
        </div>

        <div className="runner-bar__actions">
          {!health.connected && (
            <button
              type="button"
              className="btn-secondary"
              style={{ height: 28, padding: '0 9px', fontSize: 11 }}
              onClick={() => copyText('start-cmd', START_CMD)}
            >
              {copiedKey === 'start-cmd' ? <Check size={11} /> : <Copy size={11} />}
              {copiedKey === 'start-cmd' ? 'Copied' : 'Copy Cmd'}
            </button>
          )}
          <button
            type="button"
            className="btn-secondary"
            style={{ height: 28, padding: '0 9px', fontSize: 11 }}
            onClick={checkRunner}
            disabled={checking}
          >
            <RefreshCw size={11} className={checking ? 'spin' : undefined} />
            Check
          </button>
        </div>
      </div>

      {/* Cell 0: Setup & Env Vars */}
      <div className="lab-cell">
        <div className="lab-cell__head">
          <span className="lab-cell__num">Setup</span>
          <span className="lab-cell__title">Environment Variables &amp; uv Dependencies</span>
          <button
            type="button"
            className="btn-secondary"
            style={{ height: 28, padding: '0 10px', fontSize: 11.5, marginLeft: 'auto' }}
            onClick={handleInstallDeps}
            disabled={settingUp}
          >
            {settingUp ? <Loader2 size={12} className="spin" /> : <Play size={11} />}
            {health.connected ? 'Install via uv' : 'Preview Install'}
          </button>
        </div>

        <p className="lab-cell__explain">
          API keys stay strictly in browser memory and are forwarded only to your local{' '}
          <code>127.0.0.1:8765</code> subprocess (never saved to disk or sent to any server).
        </p>

        <div className="env-grid">
          {lab.envVars.map((item) => {
            const isSecret = item.key.includes('KEY') || item.key.includes('TOKEN');
            const shown = Boolean(showSecrets[item.key]);
            return (
              <label key={item.key} className="env-field">
                <span className="env-field__label">
                  <code>{item.key}</code>
                  <span className="env-field__hint">{item.hint}</span>
                </span>
                <div className="env-input-wrap">
                  <input
                    className="env-input"
                    type={isSecret && !shown ? 'password' : 'text'}
                    placeholder={item.placeholder}
                    value={envValues[item.key] ?? ''}
                    onChange={(e) =>
                      setEnvValues((prev) => ({ ...prev, [item.key]: e.target.value }))
                    }
                    autoComplete="off"
                  />
                  {isSecret && (
                    <button
                      type="button"
                      className="env-eye-btn"
                      onClick={() =>
                        setShowSecrets((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                      }
                      aria-label={shown ? 'Hide secret' : 'Show secret'}
                    >
                      {shown ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  )}
                </div>
              </label>
            );
          })}
        </div>

        <div className="code-wrap" style={{ marginTop: 12 }}>
          <div className="code-header">
            <span>shell · uv setup</span>
            <button type="button" className="copy-btn" onClick={() => copyText('uv-cmd', uvCmd)}>
              {copiedKey === 'uv-cmd' ? <Check size={12} /> : <Copy size={12} />}
              {copiedKey === 'uv-cmd' ? 'Copied' : 'Copy'}
            </button>
          </div>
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

        {setupOutput && (
          <div className={`lab-output ${setupOutput.ok ? '' : 'is-err'}`}>
            <div className="lab-output__head">
              <span>{setupOutput.mode === 'local' ? 'uv output' : 'preview output'}</span>
              {setupOutput.durationMs !== undefined && <span>{setupOutput.durationMs}ms</span>}
            </div>
            <pre>{setupOutput.text}</pre>
          </div>
        )}
      </div>

      {/* Notebook Cells */}
      {lab.cells.map((cell, idx) => {
        const out = outputs[cell.id];
        const isRunning = runningId === cell.id;

        return (
          <div key={cell.id} className="lab-cell">
            <div className="lab-cell__head">
              <span className="lab-cell__num">[{idx + 1}]</span>
              <span className="lab-cell__title">{cell.title}</span>
              <button
                type="button"
                className="btn-secondary"
                style={{ height: 28, padding: '0 10px', fontSize: 11.5, marginLeft: 'auto' }}
                onClick={() => runCell(idx)}
                disabled={runningId !== null}
              >
                {isRunning ? <Loader2 size={12} className="spin" /> : <Play size={11} />}
                {isRunning ? 'Running' : 'Run Cell'}
              </button>
            </div>

            <p className="lab-cell__explain">{cell.explanation}</p>

            <div className="code-wrap">
              <div className="code-header">
                <span>
                  {lab.filename} · cell {idx + 1}
                </span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyText(cell.id, cell.code)}
                >
                  {copiedKey === cell.id ? <Check size={12} /> : <Copy size={12} />}
                  {copiedKey === cell.id ? 'Copied' : 'Copy'}
                </button>
              </div>
              <HighlightedCode code={cell.code} />
            </div>

            {cell.isHitl && (
              <div className="hitl-bar">
                <span className="hitl-bar__prompt">
                  <ShieldCheck size={14} color="var(--accent-ink)" />
                  {cell.hitlPrompt ?? 'Resume interrupt() with:'}
                </span>
                <div className="hitl-bar__btns">
                  <button
                    type="button"
                    className={`btn-secondary hitl-btn ${hitlDecision === 'yes' ? 'is-ok' : ''}`}
                    onClick={() => {
                      setHitlDecision('yes');
                      runCell(idx, 'yes');
                    }}
                  >
                    <Check size={13} /> Approve ("yes")
                  </button>
                  <button
                    type="button"
                    className={`btn-secondary hitl-btn ${hitlDecision === 'no' ? 'is-no' : ''}`}
                    onClick={() => {
                      setHitlDecision('no');
                      runCell(idx, 'no');
                    }}
                  >
                    <XCircle size={13} /> Reject ("no")
                  </button>
                </div>
              </div>
            )}

            {out && (
              <div className={`lab-output ${out.ok ? '' : 'is-err'}`}>
                <div className="lab-output__head">
                  <span>
                    {out.mode === 'local' ? 'stdout (local uv)' : 'stdout (preview mode)'}
                  </span>
                  {out.durationMs !== undefined && <span>{out.durationMs}ms</span>}
                </div>
                <pre>{out.text}</pre>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
