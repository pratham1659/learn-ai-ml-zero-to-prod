import type {
  ChatMessageRow,
  OpenSourceTokenizerRef,
  TiktokenEncodingName,
  TokenizerModelId,
  TokenizerModelSpec,
  TokenizerSamplePreset,
} from '../types/tokenizer';

const CL100K_CHAT_SPECIAL: Record<string, number> = {
  '<|im_start|>': 100264,
  '<|im_end|>': 100265,
  '<|im_sep|>': 100266,
};

const O200K_CHAT_SPECIAL: Record<string, number> = {
  '<|im_start|>': 200264,
  '<|im_end|>': 200265,
  '<|im_sep|>': 200266,
};

export const TOKENIZER_MODELS: TokenizerModelSpec[] = [
  {
    id: 'gpt-4o',
    label: 'gpt-4o',
    group: 'Chat Models',
    encoding: 'o200k_base',
    isChat: true,
    specialTokens: O200K_CHAT_SPECIAL,
    vocabSize: '~200k',
    inputPricePer1M: 2.5,
    note: 'Uses o200k_base with <|im_sep|> role separator (ChatML-style).',
  },
  {
    id: 'gpt-4',
    label: 'gpt-4',
    group: 'Chat Models',
    encoding: 'cl100k_base',
    isChat: true,
    specialTokens: CL100K_CHAT_SPECIAL,
    vocabSize: '~100k',
    inputPricePer1M: 30,
    note: 'Uses cl100k_base with <|im_sep|> role separator.',
  },
  {
    id: 'gpt-4-1106-preview',
    label: 'gpt-4-1106-preview',
    group: 'Chat Models',
    encoding: 'cl100k_base',
    isChat: true,
    specialTokens: CL100K_CHAT_SPECIAL,
    vocabSize: '~100k',
    inputPricePer1M: 10,
    note: 'Uses cl100k_base with <|im_sep|> role separator.',
  },
  {
    id: 'gpt-4-32k',
    label: 'gpt-4-32k',
    group: 'Chat Models',
    encoding: 'cl100k_base',
    isChat: true,
    specialTokens: CL100K_CHAT_SPECIAL,
    vocabSize: '~100k',
    inputPricePer1M: 60,
    note: 'Uses cl100k_base with 32k context window.',
  },
  {
    id: 'gpt-3.5-turbo',
    label: 'gpt-3.5-turbo',
    group: 'Chat Models',
    encoding: 'cl100k_base',
    isChat: true,
    specialTokens: CL100K_CHAT_SPECIAL,
    vocabSize: '~100k',
    inputPricePer1M: 0.5,
    note: 'Uses cl100k_base with newline separators between role & messages.',
  },
  {
    id: 'o200k_base',
    label: 'o200k_base',
    group: 'Encodings',
    encoding: 'o200k_base',
    isChat: false,
    vocabSize: '200,019',
    note: 'GPT-4o / GPT-4.1 / o-series base BPE encoding (better multilingual & code compression).',
  },
  {
    id: 'cl100k_base',
    label: 'cl100k_base',
    group: 'Encodings',
    encoding: 'cl100k_base',
    isChat: false,
    vocabSize: '100,277',
    note: 'GPT-4, GPT-3.5-turbo, text-embedding-ada-002 / text-embedding-3 encoding.',
  },
  {
    id: 'p50k_base',
    label: 'p50k_base',
    group: 'Encodings',
    encoding: 'p50k_base',
    isChat: false,
    vocabSize: '50,281',
    note: 'Legacy Codex & text-davinci-002/003 encoding.',
  },
  {
    id: 'p50k_edit',
    label: 'p50k_edit',
    group: 'Encodings',
    encoding: 'p50k_edit',
    isChat: false,
    vocabSize: '50,281',
    note: 'Legacy edit models (text-davinci-edit-001, code-davinci-edit-001) with FIM tokens.',
  },
  {
    id: 'r50k_base',
    label: 'r50k_base',
    group: 'Encodings',
    encoding: 'r50k_base',
    isChat: false,
    vocabSize: '50,257',
    note: 'Legacy GPT-3 base models (davinci, curie, babbage, ada).',
  },
  {
    id: 'gpt2',
    label: 'gpt2',
    group: 'Encodings',
    encoding: 'gpt2',
    isChat: false,
    vocabSize: '50,257',
    note: 'Original GPT-2 BPE vocabulary.',
  },
  {
    id: 'text-embedding-ada-002',
    label: 'text-embedding-ada-002',
    group: 'Legacy / Embeddings',
    encoding: 'cl100k_base',
    isChat: false,
    vocabSize: '100,277',
    inputPricePer1M: 0.1,
    note: 'Shares cl100k_base with text-embedding-3-small / large.',
  },
  {
    id: 'text-davinci-003',
    label: 'text-davinci-003',
    group: 'Legacy / Embeddings',
    encoding: 'p50k_base',
    isChat: false,
    vocabSize: '50,281',
    inputPricePer1M: 20,
    note: 'Legacy completion model using p50k_base.',
  },
];

export const MODEL_BY_ID: Record<TokenizerModelId, TokenizerModelSpec> =
  Object.fromEntries(TOKENIZER_MODELS.map((m) => [m.id, m])) as Record<
    TokenizerModelId,
    TokenizerModelSpec
  >;

export const COMPARE_ENCODINGS: {
  encoding: TiktokenEncodingName;
  label: string;
  usedBy: string;
  vocabSize: string;
}[] = [
  {
    encoding: 'o200k_base',
    label: 'o200k_base',
    usedBy: 'gpt-4o, gpt-4.1, o3',
    vocabSize: '200,019',
  },
  {
    encoding: 'cl100k_base',
    label: 'cl100k_base',
    usedBy: 'gpt-4, gpt-3.5-turbo, text-embedding-3',
    vocabSize: '100,277',
  },
  {
    encoding: 'p50k_base',
    label: 'p50k_base',
    usedBy: 'text-davinci-003, Codex',
    vocabSize: '50,281',
  },
  {
    encoding: 'r50k_base',
    label: 'r50k_base',
    usedBy: 'davinci, curie, GPT-2 era',
    vocabSize: '50,257',
  },
];

export const TOKENIZER_PRESETS: TokenizerSamplePreset[] = [
  {
    id: 'api-json',
    label: 'API JSON',
    text: `{\n  "service": "api-gateway",\n  "status": 502,\n  "retries": 3,\n  "latency_ms": 1482,\n  "message": "Upstream timeout after 1.5s"\n}`,
  },
  {
    id: 'python-code',
    label: 'Python Code',
    text: `from pydantic import BaseModel\n\nclass ServiceIncident(BaseModel):\n    id: str\n    severity: str\n\ndef triage(inc: ServiceIncident) -> str:\n    return f"[{inc.severity}] {inc.id}"`,
  },
  {
    id: 'sre-log',
    label: 'SRE Alert',
    text: `ERROR 2026-12-20T12:04:11Z pod=checkout-7f9b8c OOMKilled (limit=512Mi, used=514Mi)\nHint: Check cache TTL & connection pool leaks.`,
  },
  {
    id: 'unicode-emoji',
    label: 'Unicode & Emoji',
    text: `Tokens ≠ words!\nWhitespace matters:    4 spaces vs\ttab.\nMultilingual: नमस्ते • こんにちは • مرحبا\nDeploy status: 🚀✅🔥`,
  },
  {
    id: 'numbers-prompt',
    label: 'Numbers & Math',
    text: `Compare how BPE splits numbers:\n1, 12, 123, 1234, 12345, 1234567890\nUUID: 550e8400-e29b-41d4-a716-446655440000`,
  },
];

export const DEFAULT_CHAT_MESSAGES: ChatMessageRow[] = [
  {
    id: 'm-sys',
    role: 'system',
    name: '',
    content: 'You are a concise DevOps SRE assistant. Answer only from the runbook.',
  },
  {
    id: 'm-usr',
    role: 'user',
    name: '',
    content: 'Why did checkout pods return HTTP 502 after deploy v2.4?',
  },
];

export const OPEN_SOURCE_TOKENIZER_REFS: OpenSourceTokenizerRef[] = [
  {
    model: 'meta-llama/Meta-Llama-3-8B / 70B',
    family: 'Tiktoken BPE',
    vocabApprox: '128k',
    note: 'Inspired by cl100k_base with expanded multilingual & code merges.',
  },
  {
    model: 'codellama/CodeLlama-7b-hf / 70b-hf',
    family: 'SentencePiece BPE',
    vocabApprox: '32k',
    note: 'Note: first token is BOS <s> (removed in tiktokenizer counts).',
  },
  {
    model: 'Qwen/Qwen2.5-72B',
    family: 'Byte-level BPE',
    vocabApprox: '152k',
    note: 'Strong compression for CJK languages, JSON, and source code.',
  },
  {
    model: 'deepseek-ai/DeepSeek-R1',
    family: 'Byte-level BPE',
    vocabApprox: '129k',
    note: 'Adds reasoning delimiters like <think> and </think> as special tokens.',
  },
  {
    model: 'google/gemma-7b',
    family: 'SentencePiece',
    vocabApprox: '256k',
    note: 'Large vocabulary reduces token counts for non-English scripts.',
  },
  {
    model: 'microsoft/phi-2',
    family: 'CodeGen / GPT-2 BPE',
    vocabApprox: '51k',
    note: 'Compact GPT-2 derivative tuned for Python & reasoning.',
  },
];
