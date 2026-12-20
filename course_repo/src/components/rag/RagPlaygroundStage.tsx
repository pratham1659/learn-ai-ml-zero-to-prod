import { Boxes, MessageSquare, Search, SplitSquareHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { RagStepId } from '../../types/rag';
import { ContextGenerationView } from './ContextGenerationView';
import { EmbeddingView } from './EmbeddingView';
import { SemanticSearchView } from './SemanticSearchView';
import { TextSplittingView } from './TextSplittingView';

interface RagPlaygroundStageProps {
  initialStep: RagStepId;
  lessonKey: string;
}

const STEPS: { id: RagStepId; num: string; label: string; icon: typeof SplitSquareHorizontal }[] = [
  { id: 'text-splitting', num: '01', label: 'Text Splitting', icon: SplitSquareHorizontal },
  { id: 'embedding', num: '02', label: 'Vector Embedding', icon: Boxes },
  { id: 'semantic-search', num: '03', label: 'Semantic Search', icon: Search },
  { id: 'generation', num: '04', label: 'Context Generation', icon: MessageSquare },
];

export function RagPlaygroundStage({ initialStep, lessonKey }: RagPlaygroundStageProps) {
  const [activeStep, setActiveStep] = useState<RagStepId>(initialStep);

  useEffect(() => {
    setActiveStep(initialStep);
  }, [initialStep, lessonKey]);

  return (
    <section className="rag-stage" aria-label="Interactive RAG Playground">
      <div className="rag-stage__head">
        <div>
          <h2 className="rag-stage__title">RAG Playground</h2>
          <p className="rag-stage__sub">
            Live pipeline — changes in each tab flow directly into the next.
          </p>
        </div>

        <div className="rag-step-tabs" role="tablist" aria-label="RAG pipeline steps">
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`rag-step-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveStep(step.id)}
              >
                <span className="rag-step-tab__num">{step.num}</span>
                <Icon size={13} aria-hidden="true" />
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rag-stage__body">
        {activeStep === 'text-splitting' && <TextSplittingView />}
        {activeStep === 'embedding' && <EmbeddingView />}
        {activeStep === 'semantic-search' && <SemanticSearchView />}
        {activeStep === 'generation' && <ContextGenerationView />}
      </div>
    </section>
  );
}
