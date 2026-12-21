export type TransformerSceneKind =
  | 'enc-dec-overview'
  | 'embeddings-pos'
  | 'qkv-vectors'
  | 'matrix-attention'
  | 'multi-head'
  | 'residuals-ffn'
  | 'masked-decoder-out';

export interface TransformerAttentionHead {
  id: string;
  label: string;
  focus: string;
  tone: 'a' | 'b' | 'c';
  /** Row-normalized attention weights [fromTokenIdx][toTokenIdx] */
  weights: number[][];
}

export interface TransformerStageStep {
  title: string;
  caption: string;
  phase: string;
  badge?: string;
  callout?: string;
  dimensions?: string;
  focusTokenIdx?: number;
  focusHeadIdx?: number;
  activeBlocks?: string[];
  /** Variant toggle hint for encoder-decoder overview */
  archMode?: 'enc-dec' | 'enc-only' | 'dec-only';
  /** Step-specific state object rendered in the warm-charcoal StateInspector */
  state: Record<string, unknown>;
  changedKeys?: string[];
}

export interface TransformerStageData {
  kind: TransformerSceneKind;
  tokens: string[];
  /** Optional output tokens for decoder cross-attention / causal mask scenes */
  outputTokens?: string[];
  /** Optional formula shown concisely in the side card */
  formula?: string;
  /** Optional direct reference to the matching section in Jay Alammar's blog */
  blogRefLabel: string;
  blogRefUrl: string;
  /** Optional precomputed 2D score matrix (raw or softmax) */
  rawScores?: number[][];
  scaledScores?: number[][];
  attentionWeights?: number[][];
  /** Optional causal masked attention weights (for masked decoder) */
  maskedWeights?: number[][];
  /** Optional multi-head matrices */
  heads?: TransformerAttentionHead[];
  /** Optional vocabulary logits & probs for final Linear + Softmax */
  vocabItems?: Array<{ token: string; logit: number; prob: number; picked?: boolean }>;
  /** Optional small embedding vectors for display */
  embeddings?: number[][];
  steps: TransformerStageStep[];
}
