export type TokenizerTabId = 'playground' | 'chat-template' | 'compare';

export type TiktokenEncodingName =
  | 'o200k_base'
  | 'cl100k_base'
  | 'p50k_base'
  | 'p50k_edit'
  | 'r50k_base'
  | 'gpt2';

export type ChatModelId =
  | 'gpt-4o'
  | 'gpt-4'
  | 'gpt-4-32k'
  | 'gpt-4-1106-preview'
  | 'gpt-3.5-turbo';

export type TokenizerModelId =
  | ChatModelId
  | 'o200k_base'
  | 'cl100k_base'
  | 'p50k_base'
  | 'p50k_edit'
  | 'r50k_base'
  | 'gpt2'
  | 'text-davinci-003'
  | 'text-embedding-ada-002';

export interface TokenizerModelSpec {
  id: TokenizerModelId;
  label: string;
  group: 'Chat Models' | 'Encodings' | 'Legacy / Embeddings';
  encoding: TiktokenEncodingName;
  isChat: boolean;
  specialTokens?: Record<string, number>;
  vocabSize: string;
  /** Approximate input USD price per 1M tokens (educational estimate) */
  inputPricePer1M?: number;
  note: string;
}

export interface TokenSegment {
  text: string;
  tokens: { id: number; idx: number }[];
  isSpecial?: boolean;
}

export interface TokenizeResult {
  modelId: TokenizerModelId;
  encoding: TiktokenEncodingName;
  tokens: number[];
  segments: TokenSegment[];
  count: number;
  source: 'exact' | 'fallback';
}

export interface ChatMessageRow {
  id: string;
  role: 'system' | 'user' | 'assistant' | 'custom';
  name: string;
  content: string;
}

export interface TokenizerSamplePreset {
  id: string;
  label: string;
  text: string;
}

export interface EncodingCompareItem {
  encoding: TiktokenEncodingName;
  label: string;
  usedBy: string;
  vocabSize: string;
  count: number;
  charsPerToken: number;
  source: 'exact' | 'fallback';
  status: 'idle' | 'loading' | 'ready' | 'error';
  segments: TokenSegment[];
}

export interface TokenizerPlaygroundStageData {
  initialTab: TokenizerTabId;
}

export interface OpenSourceTokenizerRef {
  model: string;
  family: string;
  vocabApprox: string;
  note: string;
}
