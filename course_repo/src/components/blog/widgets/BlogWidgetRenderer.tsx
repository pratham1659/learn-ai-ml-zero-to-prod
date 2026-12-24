import type { BlogWidgetId } from '../../../types/blog';
import { ArchFamiliesWidget } from './ArchFamiliesWidget';
import { AutoregressiveWidget } from './AutoregressiveWidget';
import { BayesUpdaterWidget } from './BayesUpdaterWidget';
import { BfsDfsWidget } from './BfsDfsWidget';
import { BigOGrowthWidget } from './BigOGrowthWidget';
import { BinarySearchWidget } from './BinarySearchWidget';
import { BoxplotOutlierWidget } from './BoxplotOutlierWidget';
import { EvidenceGateWidget, TfidfWeightWidget } from './CampusWidgets';
import { ChanceEventsWidget } from './ChanceEventsWidget';
import { ChunkWindowWidget } from './ChunkWindowWidget';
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
import { HitlReviewWidget } from './HitlReviewWidget';
import { GuardrailPipelineWidget } from './GuardrailPipelineWidget';
import { HfLogitSoftmaxWidget, HfLoraRankWidget, HfMemoryCalcWidget } from './HfWidgets';
import { HnswLayersWidget } from './HnswLayersWidget';
import { Int8QuantizationWidget } from './Int8QuantizationWidget';
import { KvCacheWidget } from './KvCacheWidget';
import { LikelihoodCurveWidget } from './LikelihoodCurveWidget';
import { ReleaseGateSimWidget, TokenCostSimWidget } from './LlmopsWidgets';
import { LoraRankWidget } from './LoraRankWidget';
import { LossPerplexityWidget } from './LossPerplexityWidget';
import { LostInMiddleWidget } from './LostInMiddleWidget';
import { MemoryRefsWidget } from './MemoryRefsWidget';
import {
  AttentionScoreWidget,
  LlmDecodingWidget,
  NlpNegationWidget,
  RnnMemoryDecayWidget,
} from './NlpToLlmsWidgets';
import { MonotonicStackWidget } from './MonotonicStackWidget';
import { MonteCarloPiWidget } from './MonteCarloPiWidget';
import {
  DiffusionNoiseWidget,
  TimetableVoiceWidget,
  VitPatchCalcWidget,
} from './MultimodalWidgets';
import { NumpyBroadcastWidget } from './NumpyBroadcastWidget';
import { OlsRegressionWidget } from './OlsRegressionWidget';
import { OomMemoryWidget } from './OomMemoryWidget';
import { PrefixSumWidget } from './PrefixSumWidget';
import { QuadraticCurveWidget } from './QuadraticCurveWidget';
import { QuantizationMemoryWidget } from './QuantizationMemoryWidget';
import { QueueCapacityWidget } from './QueueCapacityWidget';
import { ReactBudgetWidget } from './ReactBudgetWidget';
import { RankingMetricsWidget } from './RankingMetricsWidget';
import { RecursionTreeWidget } from './RecursionTreeWidget';
import { RerankFunnelWidget } from './RerankFunnelWidget';
import { RrfFusionWidget } from './RrfFusionWidget';
import { SamplingWidget } from './SamplingWidget';
import { SelfAttentionWidget } from './SelfAttentionWidget';
import { SlidingWindowWidget } from './SlidingWindowWidget';
import { SortingVisualizerWidget } from './SortingVisualizerWidget';
import { StateGraphTraceWidget } from './StateGraphTraceWidget';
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
    case 'chunk-window':
      return <ChunkWindowWidget />;
    case 'state-graph-trace':
      return <StateGraphTraceWidget />;
    case 'hitl-review-sim':
      return <HitlReviewWidget />;
    case 'queue-capacity':
      return <QueueCapacityWidget />;
    case 'nlp-negation-demo':
      return <NlpNegationWidget />;
    case 'rnn-memory-decay':
      return <RnnMemoryDecayWidget />;
    case 'attention-score-demo':
      return <AttentionScoreWidget />;
    case 'llm-decoding-demo':
      return <LlmDecodingWidget />;
    case 'hf-logit-softmax':
      return <HfLogitSoftmaxWidget />;
    case 'hf-lora-rank':
      return <HfLoraRankWidget />;
    case 'hf-memory-calc':
      return <HfMemoryCalcWidget />;
    case 'react-budget-sim':
      return <ReactBudgetWidget />;
    case 'vit-patch-calc':
      return <VitPatchCalcWidget />;
    case 'diffusion-noise-demo':
      return <DiffusionNoiseWidget />;
    case 'timetable-voice-demo':
      return <TimetableVoiceWidget />;
    case 'token-cost-sim':
      return <TokenCostSimWidget />;
    case 'release-gate-sim':
      return <ReleaseGateSimWidget />;
    case 'campus-tfidf-weight':
      return <TfidfWeightWidget />;
    case 'campus-evidence-gate':
      return <EvidenceGateWidget />;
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
