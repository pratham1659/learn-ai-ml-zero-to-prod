import type { BlogWidgetId } from '../../../types/blog';
import { ArchFamiliesWidget } from './ArchFamiliesWidget';
import { AutoregressiveWidget } from './AutoregressiveWidget';
import { BfsDfsWidget } from './BfsDfsWidget';
import { BigOGrowthWidget } from './BigOGrowthWidget';
import { BinarySearchWidget } from './BinarySearchWidget';
import { ConstraintPickerWidget } from './ConstraintPickerWidget';
import { CosineSimilarityWidget } from './CosineSimilarityWidget';
import { GroundednessWidget } from './GroundednessWidget';
import { GuardrailPipelineWidget } from './GuardrailPipelineWidget';
import { HnswLayersWidget } from './HnswLayersWidget';
import { Int8QuantizationWidget } from './Int8QuantizationWidget';
import { KvCacheWidget } from './KvCacheWidget';
import { LoraRankWidget } from './LoraRankWidget';
import { LossPerplexityWidget } from './LossPerplexityWidget';
import { LostInMiddleWidget } from './LostInMiddleWidget';
import { MonotonicStackWidget } from './MonotonicStackWidget';
import { OomMemoryWidget } from './OomMemoryWidget';
import { PrefixSumWidget } from './PrefixSumWidget';
import { QuadraticCurveWidget } from './QuadraticCurveWidget';
import { QuantizationMemoryWidget } from './QuantizationMemoryWidget';
import { RankingMetricsWidget } from './RankingMetricsWidget';
import { RecursionTreeWidget } from './RecursionTreeWidget';
import { RerankFunnelWidget } from './RerankFunnelWidget';
import { RrfFusionWidget } from './RrfFusionWidget';
import { SamplingWidget } from './SamplingWidget';
import { SelfAttentionWidget } from './SelfAttentionWidget';
import { SlidingWindowWidget } from './SlidingWindowWidget';
import { TokenBudgetWidget } from './TokenBudgetWidget';
import { TwoPointersWidget } from './TwoPointersWidget';

interface BlogWidgetRendererProps {
  widget: BlogWidgetId;
}

export function BlogWidgetRenderer({ widget }: BlogWidgetRendererProps) {
  switch (widget) {
    case 'token-budget':
      return <TokenBudgetWidget />;
    case 'autoregressive-loop':
      return <AutoregressiveWidget />;
    case 'self-attention-matrix':
      return <SelfAttentionWidget />;
    case 'arch-families':
      return <ArchFamiliesWidget />;
    case 'kv-cache-sim':
      return <KvCacheWidget />;
    case 'attention-complexity':
      return <QuadraticCurveWidget />;
    case 'loss-perplexity':
      return <LossPerplexityWidget />;
    case 'lora-rank':
      return <LoraRankWidget />;
    case 'sampling-controls':
      return <SamplingWidget />;
    case 'cosine-similarity':
      return <CosineSimilarityWidget />;
    case 'hnsw-layers':
      return <HnswLayersWidget />;
    case 'rrf-fusion':
      return <RrfFusionWidget />;
    case 'lost-in-middle':
      return <LostInMiddleWidget />;
    case 'rerank-funnel':
      return <RerankFunnelWidget />;
    case 'ranking-metrics':
      return <RankingMetricsWidget />;
    case 'quantization-memory':
      return <QuantizationMemoryWidget />;
    case 'guardrail-pipeline':
      return <GuardrailPipelineWidget />;
    case 'int8-quantization':
      return <Int8QuantizationWidget />;
    case 'groundedness-scorer':
      return <GroundednessWidget />;
    case 'oom-memory':
      return <OomMemoryWidget />;
    case 'sliding-window':
      return <SlidingWindowWidget />;
    case 'two-pointers':
      return <TwoPointersWidget />;
    case 'prefix-sum':
      return <PrefixSumWidget />;
    case 'binary-search':
      return <BinarySearchWidget />;
    case 'monotonic-stack':
      return <MonotonicStackWidget />;
    case 'bfs-dfs-traversal':
      return <BfsDfsWidget />;
    case 'big-o-growth':
      return <BigOGrowthWidget />;
    case 'recursion-tree':
      return <RecursionTreeWidget />;
    case 'constraint-picker':
      return <ConstraintPickerWidget />;
    default:
      return null;
  }
}
