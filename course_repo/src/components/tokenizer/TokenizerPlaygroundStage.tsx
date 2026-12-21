import { BarChart3, Loader2, MessageSquareText, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TOKENIZER_MODELS } from '../../data/tokenizerCatalog';
import { useTokenizerPlayground } from '../../hooks/useTokenizerPlayground';
import type { TokenizerModelId, TokenizerTabId } from '../../types/tokenizer';
import { ChatTemplateView } from './ChatTemplateView';
import { CompareEncodingsView } from './CompareEncodingsView';
import { LiveTokenizerView } from './LiveTokenizerView';
import { TokenizerSelect } from './TokenizerSelect';

interface TokenizerPlaygroundStageProps {
  initialTab: TokenizerTabId;
  lessonKey: string;
}

const TABS: { id: TokenizerTabId; num: string; label: string; icon: typeof Sparkles }[] = [
  { id: 'playground', num: '01', label: 'Live Tokenizer', icon: Sparkles },
  { id: 'chat-template', num: '02', label: 'Chat Template', icon: MessageSquareText },
  { id: 'compare', num: '03', label: 'Compare Encodings', icon: BarChart3 },
];

export function TokenizerPlaygroundStage({
  initialTab,
  lessonKey,
}: TokenizerPlaygroundStageProps) {
  const [activeTab, setActiveTab] = useState<TokenizerTabId>(initialTab);
  const { modelId, setModelId, engineStatus, engineError, result } = useTokenizerPlayground();

  const modelOptions = useMemo(
    () =>
      TOKENIZER_MODELS.map((m) => ({
        value: m.id,
        label: m.label,
        group: m.group,
        meta: m.encoding,
        sub: `${m.vocabSize} vocab`,
      })),
    []
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, lessonKey]);

  return (
    <section className="rag-stage tokz-stage" aria-label="Interactive Tokenizer Playground">
      <div className="rag-stage__head">
        <div>
          <div className="tokz-title-row">
            <h2 className="rag-stage__title">Tiktokenizer Playground</h2>
            <span
              className={`tokz-engine-badge ${
                result.source === 'exact'
                  ? 'is-exact'
                  : engineStatus === 'loading'
                    ? 'is-loading'
                    : 'is-fallback'
              }`}
              title={engineError ?? 'Runs 100% client-side in your browser using js-tiktoken'}
            >
              {engineStatus === 'loading' && <Loader2 size={11} className="tokz-spin" />}
              {result.source === 'exact'
                ? 'Exact tiktoken BPE'
                : engineStatus === 'loading'
                  ? 'Loading BPE ranks…'
                  : 'Offline approx'}
            </span>
          </div>
          <p className="rag-stage__sub">
            Client-side BPE tokenizer — switch models, reveal whitespace, or inspect ChatML overhead.
          </p>
        </div>

        <div className="tokz-header-right">
          <div className="tokz-model-label">
            <span className="tokz-model-cap">Model</span>
            <TokenizerSelect
              value={modelId}
              options={modelOptions}
              ariaLabel="Select tokenizer model or encoding"
              align="right"
              onChange={(val) => setModelId(val as TokenizerModelId)}
            />
          </div>
        </div>
      </div>

      <div className="tokz-tabs-row">
        <div className="rag-step-tabs" role="tablist" aria-label="Tokenizer lab sections">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`rag-step-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="rag-step-tab__num">{tab.num}</span>
                <Icon size={13} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rag-stage__body">
        {activeTab === 'playground' && <LiveTokenizerView />}
        {activeTab === 'chat-template' && <ChatTemplateView />}
        {activeTab === 'compare' && <CompareEncodingsView />}
      </div>
    </section>
  );
}
