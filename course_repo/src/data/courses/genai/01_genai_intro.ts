import type { Module } from '../../../types/course';

export const genaiModule01: Module = {
  id: 'genai-m1-intro',
  order: 1,
  title: 'GenAI & Transformers Intro',
  shortTitle: 'Transformers',
  description: 'How LLMs predict tokens and why self-attention lets Transformers read entire contexts at once.',
  tone: 'lavender',
  lessons: [
    {
      id: 'genai-m1-l1-next-token',
      moduleId: 'genai-m1-intro',
      order: 1,
      title: 'How LLMs Predict the Next Token',
      shortTitle: 'Next-Token Prediction',
      duration: '3 min',
      tagline: 'Every LLM turns your prompt into token IDs, computes probabilities across its vocabulary, picks the next token, and loops.',
      analogy: {
        title: 'Smart Keyboard Autocomplete',
        body: 'Imagine phone autocomplete that read millions of engineering docs—after seeing "HTTP 404 Not", it assigns the highest probability to "Found".',
      },
      keyTakeaways: [
        'LLMs operate on subword tokens, not whole words or raw characters.',
        'Temperature controls randomness: 0 picks the safest token; higher values sample more creatively.',
        'The output token gets appended to the prompt to predict the next one.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'prompt', label: 'Prompt', sublabel: '"HTTP 404 Not"', x: 96, y: 135, tone: 'stone', kind: 'terminal', w: 122, h: 48 },
        { id: 'tok', label: 'Tokenizer', sublabel: '[402, 19, 88]', x: 274, y: 135, tone: 'sky', w: 134 },
        { id: 'llm', label: 'LLM Forward', sublabel: 'logits -> probs', x: 458, y: 135, tone: 'lavender', w: 140 },
        { id: 'pick', label: 'Sample', sublabel: '"Found" (0.94)', x: 644, y: 135, tone: 'sage', w: 134 },
      ],
      edges: [
        { id: 'e1', from: 'prompt', to: 'tok', label: 'text' },
        { id: 'e2', from: 'tok', to: 'llm', label: 'ids' },
        { id: 'e3', from: 'llm', to: 'pick', label: 'probs' },
        { id: 'e4', from: 'pick', to: 'tok', label: 'append', route: 'loop-bottom', curve: 48, dashed: true },
      ],
      steps: [
        {
          title: 'Text becomes token IDs',
          caption: 'The tokenizer splits the prompt into integer IDs the neural network can process.',
          activeNodes: ['prompt', 'tok'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'string' },
          state: { prompt: 'HTTP 404 Not', token_ids: [402, 19, 88] },
          changedKeys: ['prompt', 'token_ids'],
        },
        {
          title: 'Model scores every possible next token',
          caption: 'One forward pass produces a probability distribution across the vocabulary.',
          activeNodes: ['llm'],
          visitedNodes: ['prompt', 'tok'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: '[402,19,88]' },
          state: { top_tokens: { Found: 0.94, Ready: 0.03, Valid: 0.01 }, temperature: 0.0 },
          changedKeys: ['top_tokens'],
        },
        {
          title: 'Token sampled & appended',
          caption: 'With temperature=0.0, "Found" wins deterministically and feeds back for the next step.',
          activeNodes: ['pick'],
          visitedNodes: ['prompt', 'tok', 'llm'],
          activeEdges: ['e3', 'e4'],
          packet: { edgeId: 'e3', label: 'Found' },
          badge: 'Autoregressive loop',
          state: { output: 'HTTP 404 Not Found', next_step: 'predict punctuation' },
          changedKeys: ['output', 'next_step'],
        },
      ],
      code: {
        filename: 'temperature_config.py',
        snippet: `from pydantic import BaseModel, Field

class GenerationConfig(BaseModel):
    model: str = "llama-3.3-70b"
    temperature: float = Field(default=0.0, ge=0.0, le=2.0)
    max_tokens: int = 256

def pick_mode(cfg: GenerationConfig) -> str:
    return "deterministic" if cfg.temperature == 0 else "creative"

print(pick_mode(GenerationConfig(temperature=0.0)))`,
        note: 'Use temperature=0 for code, JSON extraction, and classification; raise it slightly for brainstorming.',
      },
      quiz: {
        question: 'What happens when you lower an LLM’s temperature toward 0?',
        options: [
          'Outputs become more deterministic by favoring the highest-probability tokens',
          'The model doubles its context window size',
          'Tokenization is skipped completely',
        ],
        correctIndex: 0,
        explanation: 'Temperature flattens or sharpens the probability distribution over candidate next tokens.',
      },
      sourceRef: '05_GenerativeAI/01_Generative_Intro/02_Large_Language_Models.md',
    },
    {
      id: 'genai-m1-l2-self-attention',
      moduleId: 'genai-m1-intro',
      order: 2,
      title: 'Transformers & Self-Attention',
      shortTitle: 'Self-Attention',
      duration: '4 min',
      tagline: 'Self-attention lets every token look directly at every other token in parallel using Query, Key, and Value vectors.',
      analogy: {
        title: 'Index Lookup in Tech Docs',
        body: 'Query (Q) is your search term, Key (K) is each doc’s title, and Value (V) is the actual paragraph you pull back based on how closely Q matches K.',
      },
      keyTakeaways: [
        'Unlike RNNs that read one word at a time, Transformers process all tokens in parallel.',
        'Attention weight = softmax(Q · Kᵀ / √d), then multiplied by V.',
        'Multi-head attention runs several Q/K/V lookups at once to capture syntax, references, and intent.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'tok', label: 'Token Embeddings', sublabel: 'input sequence', x: 112, y: 135, tone: 'stone', w: 148 },
        { id: 'qkv', label: 'Project Q / K / V', sublabel: 'linear layers', x: 312, y: 135, tone: 'sky', w: 142 },
        { id: 'score', label: 'Attention Matrix', sublabel: 'softmax(Q·Kᵀ/√d)', x: 506, y: 135, tone: 'amber', w: 144 },
        { id: 'out', label: 'Context Vector', sublabel: 'weights × V', x: 676, y: 135, tone: 'sage', w: 122 },
      ],
      edges: [
        { id: 'e1', from: 'tok', to: 'qkv' },
        { id: 'e2', from: 'qkv', to: 'score', label: 'Q, K' },
        { id: 'e3', from: 'score', to: 'out', label: '× V' },
      ],
      steps: [
        {
          title: 'Embeddings enter in parallel',
          caption: 'All tokens enter together—no sequential bottleneck like older RNNs.',
          activeNodes: ['tok'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'vectors' },
          state: { tokens: ['"The"', '"pod"', '"it"', '"restarted"'] },
          changedKeys: ['tokens'],
        },
        {
          title: 'Compute Query, Key, and Value',
          caption: 'Each token projects into Q (what I seek), K (what I offer), and V (my payload).',
          activeNodes: ['qkv'],
          visitedNodes: ['tok'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'dot prod' },
          state: { focus_token: '"it"', top_match: '"pod"' },
          changedKeys: ['focus_token', 'top_match'],
        },
        {
          title: 'Weights resolve context',
          caption: 'Softmax turns scores into probabilities so "it" pulls strongly from "pod".',
          activeNodes: ['score', 'out'],
          visitedNodes: ['tok', 'qkv'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'weighted V' },
          badge: 'Parallel context',
          state: { attention: { The: 0.05, pod: 0.78, it: 0.12, restarted: 0.05 } },
          changedKeys: ['attention'],
        },
      ],
      code: {
        filename: 'attention_preview.py',
        snippet: `from pydantic import BaseModel

class AttentionQuery(BaseModel):
    token: str
    weights: dict[str, float]

def top_reference(q: AttentionQuery) -> str:
    return max(q.weights, key=q.weights.get)

q = AttentionQuery(token="it", weights={"pod": 0.78, "restarted": 0.15, "The": 0.07})
print("Resolved to:", top_reference(q))`,
        note: 'High attention weights link pronouns, variable names, and function calls across long contexts.',
      },
      comparison: {
        headers: ['Trait', 'RNN / LSTM', 'Transformer'],
        rows: [
          ['Processing', 'Sequential (token by token)', 'Parallel across all tokens'],
          ['Long-range memory', 'Degrades over distance', 'Direct attention to any token'],
          ['Training speed', 'Slow on GPUs', 'Highly parallelizable on GPUs'],
        ],
      },
      quiz: {
        question: 'Why did Transformers replace RNNs as the backbone of modern LLMs?',
        options: [
          'They process tokens in parallel and capture long-range dependencies with self-attention',
          'They do not need embeddings or vectors',
          'They never require GPU memory',
        ],
        correctIndex: 0,
        explanation: 'Self-attention removes the sequential bottleneck and connects distant tokens in a single step.',
      },
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },
  ],
};
