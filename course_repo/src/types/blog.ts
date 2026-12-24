import type { NodeTone } from './course';
import type { DocLink } from './rag';

export type BlogWidgetId =
  | 'token-budget'
  | 'autoregressive-loop'
  | 'self-attention-matrix'
  | 'kv-cache-sim'
  | 'attention-complexity'
  | 'loss-perplexity'
  | 'lora-rank'
  | 'sampling-controls'
  | 'cosine-similarity'
  | 'hnsw-layers'
  | 'rrf-fusion'
  | 'lost-in-middle'
  | 'rerank-funnel'
  | 'chunk-window'
  | 'state-graph-trace'
  | 'hitl-review-sim'
  | 'queue-capacity'
  | 'nlp-negation-demo'
  | 'rnn-memory-decay'
  | 'attention-score-demo'
  | 'llm-decoding-demo'
  | 'hf-logit-softmax'
  | 'hf-lora-rank'
  | 'hf-memory-calc'
  | 'react-budget-sim'
  | 'vit-patch-calc'
  | 'diffusion-noise-demo'
  | 'timetable-voice-demo'
  | 'token-cost-sim'
  | 'release-gate-sim'
  | 'campus-tfidf-weight'
  | 'campus-evidence-gate'
  | 'ranking-metrics'
  | 'quantization-memory'
  | 'gen-vs-disc-split'
  | 'hallucination-risk'
  | 'arch-families'
  | 'hybrid-rrf-visual'
  | 'guardrail-pipeline'
  | 'int8-quantization'
  | 'groundedness-scorer'
  | 'oom-memory'
  | 'sliding-window'
  | 'two-pointers'
  | 'prefix-sum'
  | 'binary-search'
  | 'monotonic-stack'
  | 'bfs-dfs-traversal'
  | 'big-o-growth'
  | 'recursion-tree'
  | 'constraint-picker'
  | 'chance-events'
  | 'expectation-variance'
  | 'venn-sets'
  | 'conditional-prob'
  | 'discrete-dist'
  | 'clt-simulator'
  | 'monte-carlo-pi'
  | 'confidence-intervals'
  | 'likelihood-curve'
  | 'bayes-updater'
  | 'ols-regression'
  | 'correlation-anova'
  | 'string-slicing'
  | 'memory-refs'
  | 'sorting-visualizer'
  | 'gil-concurrency'
  | 'boxplot-outliers'
  | 'numpy-broadcast'
  | 'gradient-descent';

export interface BlogFlowStep {
  id: string;
  label: string;
  sublabel?: string;
  detail: string;
  tone?: NodeTone;
}

export interface BlogFlowSpec {
  caption?: string;
  steps: BlogFlowStep[];
  /** Optional loop-back arrow label below the boxes (e.g. "repeat if needed") */
  loopBack?: {
    fromIndex: number;
    toIndex: number;
    label: string;
  };
}

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogChecklistItem {
  label: string;
  body: string;
}

export interface BlogCallout {
  kind: 'example' | 'worked' | 'note' | 'warning';
  title: string;
  body: string;
}

export interface BlogCrossLink {
  label: string;
  description: string;
  lessonId: string;
}

export interface BlogCodeBlock {
  filename: string;
  label?: string;
  snippet: string;
  note?: string;
}

export interface BlogPracticeLink {
  num: string;
  title: string;
  url: string;
}

export interface BlogNotebookRef {
  label: string;
  path: string;
}

export interface BlogBarItem {
  label: string;
  pct: number;
}

export interface BlogTreeNode {
  title: string;
  note?: string;
  highlight?: boolean;
  children?: BlogTreeNode[];
}

export type BlogRichBlock =
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; ordered?: boolean; variant?: 'cards' | 'chips'; items: string[] }
  | { type: 'flow'; steps: string[]; details?: string[] }
  | { type: 'bars'; title: string; items: BlogBarItem[]; caption?: string }
  | { type: 'tree'; root: BlogTreeNode; variant?: 'nested' | 'branches'; caption?: string }
  | { type: 'code'; code: string; label?: string }
  | { type: 'details'; summary: string; blocks: BlogRichBlock[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface BlogLessonData {
  /** Short category tag, e.g. 'LLM Foundations' */
  sectionLabel: string;
  difficulty: 'Beginner' | 'Beginner–Intermediate' | 'Intermediate' | 'Advanced';
  readTime: string;
  /** Optional crisp definition callout rendered directly beneath the lesson title */
  definition?: string;
  /** Lead / opening paragraphs faithfully adapted from the notes */
  leadParagraphs: string[];
  /** Optional interactive SVG flow diagram matching the PDF illustration */
  diagram?: BlogFlowSpec;
  /** Optional interactive calculator / graph / simulator widget */
  widget?: BlogWidgetId;
  /** Optional worked example, mental model, or warning callout */
  callout?: BlogCallout;
  /** Optional comparison table */
  table?: BlogTable;
  /** Optional crisp bullet checklist */
  checklist?: BlogChecklistItem[];
  /** Closing prose / trade-off paragraphs below the diagram or table */
  bodyParagraphs?: string[];
  /** Optional full verbatim structured blocks (headings, prose, flow, bars, trees, code, accordions) */
  richBlocks?: BlogRichBlock[];
  /** Optional runnable-style copyable Python code (only for implementation/formula topics, not pure theory) */
  code?: BlogCodeBlock;
  /** Optional multiple tabbed Python code examples / multi-file project blocks */
  codeExamples?: BlogCodeBlock[];
  /** Optional link to jump directly into an existing interactive playground lesson */
  crossLink?: BlogCrossLink;
  /** Optional GitHub-hosted Jupyter notebook(s) for 1-click Colab / View / Download */
  notebookPath?: string;
  notebookPaths?: BlogNotebookRef[];
  /** Optional curated external practice problem list (e.g. LeetCode pattern sheet) */
  practiceLinks?: BlogPracticeLink[];
  /** Optional external blog/paper links */
  docLinks?: DocLink[];
}
