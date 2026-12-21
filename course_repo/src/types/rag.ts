export type RagStepId =
  | 'text-splitting'
  | 'embedding'
  | 'semantic-search'
  | 'generation';

export type SplitStrategy =
  | 'character'
  | 'recursive-character'
  | 'parent-child';

export type EmbeddingEngineMode = 'tfidf' | 'arctic-embed';

export type DocLinkSource =
  | 'LangChain'
  | 'LangGraph'
  | 'Transformers.js'
  | 'OpenAI'
  | 'Hugging Face'
  | 'GitHub'
  | 'Blog'
  | 'Paper'
  | 'Reference';

export interface DocLink {
  label: string;
  url: string;
  source: DocLinkSource;
}

export interface SeparatorSpec {
  id: string;
  charInput: string;
  char: string;
  display: string;
  tone?: 'amber' | 'sky' | 'sage' | 'lavender' | 'stone';
}

export interface RagChunk {
  index: number;
  text: string;
  startIndex: number;
  endIndex: number;
  overlapText?: string;
  parentId?: number;
  parentText?: string;
}

export interface SimilarityHit {
  index: number;
  score: number;
}

export interface Vector2DPoint {
  x: number;
  y: number;
  title: string;
  kind: 'query' | 'chunk';
  chunkIndex?: number;
  score?: number;
}

export interface RagSamplePreset {
  id: string;
  label: string;
  defaultQuery: string;
  sampleQuestions: string[];
  text: string;
}

export interface RagPlaygroundStageData {
  initialStep: RagStepId;
}

export interface WorkerProgressEvent {
  status: 'initiate' | 'progress' | 'done' | 'ready' | 'error';
  file?: string;
  progress?: number;
  message?: string;
}

export interface WorkerResponse {
  type: 'progress' | 'embed-progress' | 'ready' | 'embedded' | 'error';
  requestId?: number;
  target?: 'blocks' | 'query';
  vectors?: number[][];
  texts?: string[];
  completed?: number;
  total?: number;
  progress?: WorkerProgressEvent;
  message?: string;
}
