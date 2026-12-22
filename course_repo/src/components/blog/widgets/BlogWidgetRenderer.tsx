import type { BlogWidgetId } from '../../../types/blog';
import { ArchFamiliesWidget } from './ArchFamiliesWidget';
import { AutoregressiveWidget } from './AutoregressiveWidget';
import { BayesUpdaterWidget } from './BayesUpdaterWidget';
import { BfsDfsWidget } from './BfsDfsWidget';
import { BigOGrowthWidget } from './BigOGrowthWidget';
import { BinarySearchWidget } from './BinarySearchWidget';
import { BoxplotOutlierWidget } from './BoxplotOutlierWidget';
import { ChanceEventsWidget } from './ChanceEventsWidget';
import { CltSimulatorWidget } from './CltSimulatorWidget';
import { ConditionalProbWidget } from './ConditionalProbWidget';
import { ConfidenceIntervalWidget } from './ConfidenceIntervalWidget';
import { ConstraintPickerWidget } from './ConstraintPickerWidget';
import { CorrelationAnovaWidget } from './CorrelationAnovaWidget';
import { CosineSimilarityWidget } from './CosineSimilarityWidget';
import { DiscreteDistWidget } from './DiscreteDistWidget';
import { ExpectationVarianceWidget } from './ExpectationVarianceWidget';
import { GilConcurrencyWidget } from './GilConcurrencyWidget';
import { GradientDescentWidget } from './GradientDescentWidget';
import { GroundednessWidget } from './GroundednessWidget';
import { GuardrailPipelineWidget } from './GuardrailPipelineWidget';
import { HnswLayersWidget } from './HnswLayersWidget';
import { Int8QuantizationWidget } from './Int8QuantizationWidget';
import { KvCacheWidget } from './KvCacheWidget';
import { LikelihoodCurveWidget } from './LikelihoodCurveWidget';
import { LoraRankWidget } from './LoraRankWidget';
import { LossPerplexityWidget } from './LossPerplexityWidget';
import { LostInMiddleWidget } from './LostInMiddleWidget';
import { MemoryRefsWidget } from './MemoryRefsWidget';
import { MonotonicStackWidget } from './MonotonicStackWidget';
import { MonteCarloPiWidget } from './MonteCarloPiWidget';
import { NumpyBroadcastWidget } from './NumpyBroadcastWidget';
import { OlsRegressionWidget } from './OlsRegressionWidget';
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
import { SortingVisualizerWidget } from './SortingVisualizerWidget';
import { StringSlicingWidget } from './StringSlicingWidget';
import { TokenBudgetWidget } from './TokenBudgetWidget';
import { TwoPointersWidget } from './TwoPointersWidget';
import { VennSetWidget } from './VennSetWidget';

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
    case 'chance-events':
      return <ChanceEventsWidget />;
    case 'expectation-variance':
      return <ExpectationVarianceWidget />;
    case 'venn-sets':
      return <VennSetWidget />;
    case 'conditional-prob':
      return <ConditionalProbWidget />;
    case 'discrete-dist':
      return <DiscreteDistWidget />;
    case 'clt-simulator':
      return <CltSimulatorWidget />;
    case 'monte-carlo-pi':
      return <MonteCarloPiWidget />;
    case 'confidence-intervals':
      return <ConfidenceIntervalWidget />;
    case 'likelihood-curve':
      return <LikelihoodCurveWidget />;
    case 'bayes-updater':
      return <BayesUpdaterWidget />;
    case 'ols-regression':
      return <OlsRegressionWidget />;
    case 'correlation-anova':
      return <CorrelationAnovaWidget />;
    case 'string-slicing':
      return <StringSlicingWidget />;
    case 'memory-refs':
      return <MemoryRefsWidget />;
    case 'sorting-visualizer':
      return <SortingVisualizerWidget />;
    case 'gil-concurrency':
      return <GilConcurrencyWidget />;
    case 'boxplot-outliers':
      return <BoxplotOutlierWidget />;
    case 'numpy-broadcast':
      return <NumpyBroadcastWidget />;
    case 'gradient-descent':
      return <GradientDescentWidget />;
    default:
      return null;
  }
}
