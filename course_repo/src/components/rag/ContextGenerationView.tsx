import { Check, CheckCircle2, Circle, Copy, Info, Lightbulb, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useRagPlayground } from '../../hooks/useRagPlayground';

export function ContextGenerationView() {
  const {
    strategy,
    query,
    topContext,
    systemPrompt,
    setSystemPrompt,
    userPrompt,
    setUserPrompt,
    resetPrompts,
    temperature,
    setTemperature,
    maxTokens,
    setMaxTokens,
  } = useRagPlayground();

  const [copiedKey, setCopiedKey] = useState<'prompt' | 'python' | null>(null);

  const hasContext = topContext.length > 0 && query.trim().length > 0;
  const fullPromptText = `=== SYSTEM ===\n${systemPrompt}\n\n=== USER ===\n${userPrompt}`;

  const pythonSnippet = `from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

system_msg = ${JSON.stringify(systemPrompt)}
user_msg = ${JSON.stringify(userPrompt)}

prompt = ChatPromptTemplate.from_messages([
    ("system", "{system_prompt}"),
    ("human", "{question}"),
])

llm = ChatOpenAI(model="gpt-4o-mini", temperature=${temperature}, max_tokens=${maxTokens})
chain = prompt | llm | StrOutputParser()
print(chain.invoke({"system_prompt": system_msg, "question": user_msg}))`;

  const handleCopy = async (kind: 'prompt' | 'python', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(kind);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      /* ignore */
    }
  };

  const steps = [
    {
      label: `Got ${topContext.length} matching context chunk${topContext.length === 1 ? '' : 's'}`,
      done: topContext.length > 0,
    },
    {
      label: 'Built grounded system + user prompt',
      done: hasContext,
    },
    {
      label: 'Ready to copy into your local LCEL script',
      done: hasContext,
    },
  ];

  return (
    <div className="rag-panel">
      {/* Status Checklist */}
      <div className="rag-checklist">
        {steps.map((step) => (
          <span key={step.label} className={`rag-check-item ${step.done ? 'is-done' : ''}`}>
            {step.done ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            {step.label}
          </span>
        ))}
      </div>

      {/* Single Compact Toolbar: Temperature + Max tokens + Action Buttons */}
      <div className="rag-sep-bar">
        <div className="rag-compact-bar rag-gen-toolbar">
          <div className="rag-compact-nums">
            <label className="rag-inline-num">
              <span>Temperature</span>
              <input
                type="number"
                min={0}
                max={2}
                step={0.1}
                value={temperature}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val)) setTemperature(val);
                }}
                onBlur={() => setTemperature(Math.max(0, Math.min(2, Number(temperature.toFixed(2)) || 0)))}
              />
            </label>

            <label className="rag-inline-num">
              <span>Max tokens</span>
              <input
                type="number"
                min={50}
                max={8192}
                step={50}
                value={maxTokens}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val) && val >= 0) setMaxTokens(val);
                }}
                onBlur={() => setMaxTokens(Math.max(50, Math.min(8192, Math.round(maxTokens || 1000))))}
              />
            </label>
          </div>

          <div className="rag-gen-actions">
            <button type="button" className="btn-secondary rag-reset-btn" onClick={resetPrompts}>
              <RotateCcw size={12} /> Reset Prompt
            </button>
            <button
              type="button"
              className="btn-secondary rag-reset-btn"
              disabled={!hasContext}
              onClick={() => handleCopy('prompt', fullPromptText)}
            >
              {copiedKey === 'prompt' ? <Check size={12} /> : <Copy size={12} />}
              {copiedKey === 'prompt' ? 'Prompt Copied' : 'Copy Prompt'}
            </button>
            <button
              type="button"
              className="btn-primary"
              style={{ height: 30, padding: '0 12px', fontSize: 12 }}
              disabled={!hasContext}
              onClick={() => handleCopy('python', pythonSnippet)}
            >
              {copiedKey === 'python' ? <Check size={12} /> : <Copy size={12} />}
              {copiedKey === 'python' ? 'Python Copied' : 'Copy Python LCEL'}
            </button>
          </div>
        </div>
      </div>

      <div className="rag-info-note" role="note">
        <Info size={14} className="rag-info-note__icon" aria-hidden="true" />
        <span>
          <strong>Backend-free preview:</strong> You can inspect the exact grounded prompt the LLM would receive, tweak{' '}
          <code>temperature</code> / <code>max_tokens</code>, and copy the ready-to-run{' '}
          <strong>Python LCEL script</strong> into your local machine (with Groq / OpenAI / Ollama) to generate the actual answer.
        </span>
      </div>

      <div className="rag-gen-guide" role="note" aria-label="How Context Generation works">
        <div className="rag-gen-guide__col">
          <div className="rag-gen-guide__head">
            <Lightbulb size={13} className="rag-split-note__icon" aria-hidden="true" />
            <strong>Analogy: Briefing an On-Call Engineer</strong>
          </div>
          <p className="rag-gen-guide__text">
            Before asking an engineer to answer a question, you hand them a folder containing{' '}
            <strong>only the 3 most relevant runbook pages</strong> and say:{' '}
            <em>&ldquo;Answer only from these pages — don&apos;t guess.&rdquo;</em>
          </p>
          <div className="rag-gen-guide__sub">How to Try It (3 Steps)</div>
          <ol className="rag-gen-guide__steps">
            <li>
              <strong>Check Retrieved Chunks (Top 3)</strong> on the left — confirm the answer is
              actually inside those excerpts.
            </li>
            <li>
              <strong>Tweak System Prompt or Temperature</strong> (<code>0.0</code> = strictest,{' '}
              <code>1.0</code> = creative) on the right.
            </li>
            <li>
              Click <strong>Copy Python LCEL</strong> and run it in your terminal to see the real
              LLM reply grounded in those exact chunks.
            </li>
          </ol>
          <p className="rag-gen-guide__tip">
            If the Top 3 excerpts miss the answer, go back to Tab 1 to adjust chunk size or Tab 3
            to refine your query — that&apos;s the core RAG debugging loop.
          </p>
        </div>

        <pre className="rag-gen-flow" aria-label="Context generation pipeline flow">
{`1. Semantic Search picks Top 3 chunks
        │  (Parent-Child swaps in fuller Parents)
        ▼
2. Builds the Prompt
        ├── System : "Answer only from context..." + 3 excerpts
        └── User   : your question
        │
        ▼
3. Tunes LLM Settings
        ├── Temperature (0.0–0.3) : factual & grounded
        └── Max tokens  (500–1000): caps reply length
        │
        ▼
4. Copy → Run Locally (no backend here)
        ├── Copy Prompt      → test in ChatGPT / Claude / Ollama
        └── Copy Python LCEL → run chain.invoke(...) locally`}
        </pre>
      </div>

      {strategy === 'parent-child' && topContext.some((c) => c.isParent) && (
        <div className="rag-parent-notice">
          Using deduplicated <strong>parent chunks</strong> for fuller LLM context (matched via small child chunks).
        </div>
      )}

      {/* Dual Pane: Retrieved Chunks <-> Assembled System/User Prompt */}
      <div className="rag-split-grid">
        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span className="rag-pane-card__title-group">
              <span>Retrieved Chunks (Top 3)</span>
              <span className="rag-pane-card__hint">Copied into System Prompt →</span>
            </span>
            <span className="rag-mono-badge">{topContext.length} pasted</span>
          </div>
          <p className="rag-simple-why">
            <strong>Why these matter:</strong> Without them, the LLM guesses from old training memory.
            Pasting them into the System Prompt gives the model exact facts to quote.
          </p>
          <div className="rag-chunks-scroll">
            {topContext.length === 0 ? (
              <div className="rag-empty-inline">Run a query in Semantic Search to select context chunks.</div>
            ) : (
              topContext.map((item, idx) => (
                <div key={item.label} className="rag-context-card">
                  <div className="rag-chunk-card__meta">
                    <span className="rag-ctx-label-row">
                      <span className="rag-ctx-num">{idx + 1}</span>
                      <strong>{item.label}</strong>
                    </span>
                    <span className="rag-score-pill">cos {item.score.toFixed(3)}</span>
                  </div>
                  <p className="rag-chunk-card__text">{item.text}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span className="rag-pane-card__title-group">
              <span>Final Prompt Sent to LLM</span>
              <span className="rag-pane-card__hint">Rules + Top 3 chunks</span>
            </span>
            <span className="rag-mono-badge">editable</span>
          </div>

          <label className="rag-prompt-group rag-prompt-group--fill">
            <span className="rag-field__label">System Prompt (rules + injected chunks)</span>
            <textarea
              className="rag-textarea rag-textarea--prompt"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
          </label>

          <label className="rag-prompt-group">
            <span className="rag-field__label">User Prompt (your question)</span>
            <input
              type="text"
              className="rag-text-input"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
            />
          </label>
        </div>
      </div>

      {/* Warm Charcoal Assembled Output Preview */}
      <div className="code-wrap">
        <div className="code-header">
          <span className="copy-file-pill">prompt_payload.txt · temp={temperature.toFixed(1)} · max_tokens={maxTokens}</span>
          <button
            type="button"
            className={`copy-btn ${copiedKey === 'prompt' ? 'is-copied' : ''}`}
            onClick={() => handleCopy('prompt', fullPromptText)}
          >
            {copiedKey === 'prompt' ? <Check size={12} /> : <Copy size={12} />}
            {copiedKey === 'prompt' ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="code-pre rag-payload-pre">
          <code>
            <span className="tok-keyword-ctrl">{'=== SYSTEM ==='}</span>
            {'\n'}
            <span className="tok-variable">{systemPrompt}</span>
            {'\n\n'}
            <span className="tok-type">{'=== USER ==='}</span>
            {'\n'}
            <span className="tok-string">{userPrompt}</span>
          </code>
        </pre>
      </div>
    </div>
  );
}
