import { Info, Plus, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { MODEL_BY_ID } from '../../data/tokenizerCatalog';
import { useTokenizerPlayground } from '../../hooks/useTokenizerPlayground';
import type { ChatMessageRow } from '../../types/tokenizer';
import { TokenDisplayPane } from './TokenDisplayPane';
import { TokenizerSelect } from './TokenizerSelect';

const ROLE_OPTIONS = [
  { value: 'system', label: 'system' },
  { value: 'user', label: 'user' },
  { value: 'assistant', label: 'assistant' },
  { value: 'custom', label: 'custom' },
];

export function ChatTemplateView() {
  const {
    chatModelId,
    setModelId,
    chatMessages,
    setChatMessages,
    resetChatMessages,
    chatFormattedText,
    chatResult,
    chatRawResult,
    showWhitespace,
    setShowWhitespace,
  } = useTokenizerPlayground();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const spec = MODEL_BY_ID[chatModelId];
  const isGpt35 = chatModelId === 'gpt-3.5-turbo';
  const framingOverhead = Math.max(0, chatResult.count - chatRawResult.count);

  const updateRow = (id: string, patch: Partial<ChatMessageRow>) => {
    setHoveredIdx(null);
    setChatMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const removeRow = (id: string) => {
    setHoveredIdx(null);
    setChatMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const addRow = () => {
    setHoveredIdx(null);
    setChatMessages((prev) => {
      const lastRole = prev.at(-1)?.role;
      const nextRole: ChatMessageRow['role'] =
        prev.length === 0 ? 'system' : lastRole === 'user' ? 'assistant' : 'user';
      return [
        ...prev,
        { id: `m-${Date.now()}-${prev.length}`, role: nextRole, name: '', content: '' },
      ];
    });
  };

  return (
    <div className="rag-panel tokz-panel-enter">
      {/* Framing Overhead Summary */}
      <div className="tokz-stats-grid">
        <div className="tokz-stat-card">
          <span className="tokz-stat-card__label">Raw Message Tokens</span>
          <strong className="tokz-stat-card__val">{chatRawResult.count}</strong>
        </div>
        <div className="tokz-stat-card is-amber">
          <span className="tokz-stat-card__label">Chat Framing Overhead</span>
          <strong className="tokz-stat-card__val">+{framingOverhead}</strong>
        </div>
        <div className="tokz-stat-card is-primary">
          <span className="tokz-stat-card__label">Total API Prompt Tokens</span>
          <strong className="tokz-stat-card__val">{chatResult.count}</strong>
        </div>
        <div className="tokz-stat-card">
          <span className="tokz-stat-card__label">Role Separator</span>
          <strong className="tokz-stat-card__val tokz-stat-card__val--mono">
            {isGpt35 ? '\\n' : '<|im_sep|>'}
          </strong>
        </div>
      </div>

      <div className="rag-info-note" role="note">
        <Info size={14} className="rag-info-note__icon" aria-hidden="true" />
        <span>
          Chat APIs never send plain strings — they wrap each message in hidden special tokens:{' '}
          <code>&lt;|im_start|&gt;</code>, <code>{isGpt35 ? '\\n' : '<|im_sep|>'}</code>, and{' '}
          <code>&lt;|im_end|&gt;</code>, plus a trailing assistant cue. Notice{' '}
          <strong>gpt-3.5-turbo</strong> uses newlines while <strong>{spec.label === 'gpt-3.5-turbo' ? 'gpt-4o' : spec.label}</strong>{' '}
          uses <code>&lt;|im_sep|&gt;</code>.
        </span>
      </div>

      <div className="tokz-dual-grid">
        {/* Left: ChatML Message Builder */}
        <div className="rag-pane-card">
          <div className="rag-pane-card__head">
            <span className="rag-pane-card__title-group">
              <span>Chat Messages</span>
              <span className="rag-pane-card__hint">Model: {chatModelId}</span>
            </span>
            <div className="tokz-head-actions">
              {chatModelId !== 'gpt-3.5-turbo' ? (
                <button
                  type="button"
                  className="tokz-preset-pill"
                  onClick={() => setModelId('gpt-3.5-turbo')}
                >
                  Try gpt-3.5-turbo
                </button>
              ) : (
                <button
                  type="button"
                  className="tokz-preset-pill"
                  onClick={() => setModelId('gpt-4o')}
                >
                  Try gpt-4o
                </button>
              )}
              <button
                type="button"
                className="btn-secondary tokz-clear-btn"
                onClick={resetChatMessages}
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>
          </div>

          <div className="tokz-chat-list">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="tokz-chat-row">
                <div className="tokz-chat-row__top">
                  <TokenizerSelect
                    value={msg.role}
                    options={ROLE_OPTIONS}
                    ariaLabel="Message role"
                    variant="compact"
                    align="left"
                    onChange={(val) =>
                      updateRow(msg.id, { role: val as ChatMessageRow['role'] })
                    }
                  />

                  {msg.role === 'custom' && (
                    <input
                      type="text"
                      className="tokz-name-input"
                      value={msg.name}
                      placeholder="name (e.g. tool)"
                      onChange={(e) => updateRow(msg.id, { name: e.target.value })}
                    />
                  )}

                  <button
                    type="button"
                    className="tokz-row-del"
                    onClick={() => removeRow(msg.id)}
                    aria-label="Remove message"
                    title="Remove message"
                  >
                    <X size={13} />
                  </button>
                </div>

                <textarea
                  className="tokz-chat-textarea"
                  rows={2}
                  value={msg.content}
                  placeholder="Message content..."
                  onChange={(e) => updateRow(msg.id, { content: e.target.value })}
                />
              </div>
            ))}
          </div>

          <button type="button" className="btn-primary tokz-add-msg-btn" onClick={addRow}>
            <Plus size={14} /> Add message
          </button>

          <div className="tokz-raw-template">
            <span className="rag-field__label">Compiled wire format sent to tokenizer</span>
            <pre className="tokz-wire-pre">{chatFormattedText}</pre>
          </div>
        </div>

        {/* Right: Synchronized Token Breakdown + IDs */}
        <TokenDisplayPane
          result={chatResult}
          showWhitespace={showWhitespace}
          onToggleWhitespace={() => setShowWhitespace(!showWhitespace)}
          hoveredIdx={hoveredIdx}
          onHoverIdx={setHoveredIdx}
          title="Formatted Chat Tokens"
          compact
        />
      </div>
    </div>
  );
}
