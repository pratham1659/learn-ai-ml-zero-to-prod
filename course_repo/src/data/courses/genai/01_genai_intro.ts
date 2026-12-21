import type { Module } from '../../../types/course';
import type { DocLink } from '../../../types/rag';

const ILLUSTRATED_BLOG = 'https://jalammar.github.io/illustrated-transformer/';
const PAPER_URL = 'https://arxiv.org/abs/1706.03762';

const BASE_DOC_LINKS: DocLink[] = [
  {
    source: 'Blog',
    label: 'The Illustrated Transformer — Jay Alammar',
    url: ILLUSTRATED_BLOG,
  },
  {
    source: 'Paper',
    label: 'Attention Is All You Need (2017)',
    url: PAPER_URL,
  },
];

export const genaiModule01: Module = {
  id: 'genai-m1-intro',
  order: 1,
  title: 'GenAI & Transformers Intro',
  shortTitle: 'Transformers',
  description:
    'How LLMs predict tokens and a 7-part animated walkthrough of The Illustrated Transformer by Jay Alammar.',
  tone: 'lavender',
  lessons: [
    {
      id: 'genai-m1-l1-next-token',
      moduleId: 'genai-m1-intro',
      order: 1,
      title: 'How LLMs Predict the Next Token',
      shortTitle: 'Next-Token Prediction',
      duration: '3 min',
      tagline:
        'Every LLM turns your prompt into token IDs, computes probabilities across its vocabulary, picks the next token, and loops.',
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
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/02_Large_Language_Models.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 1/7: High-Level Encoder–Decoder Stack
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l2-enc-dec',
      moduleId: 'genai-m1-intro',
      order: 2,
      title: 'Encoder–Decoder Architecture',
      shortTitle: '1. Encoder–Decoder',
      duration: '4 min',
      tagline:
        'A Transformer pairs a stack of 6 Encoders (read & understand) with a stack of 6 Decoders (generate token by token).',
      analogy: {
        title: 'Two-Room Incident Bridge',
        body: 'The Encoder team reads the entire outage log together and posts clean summary notes (K, V). The Decoder team writes the status update one word at a time while checking those notes.',
      },
      keyTakeaways: [
        'Original "Attention Is All You Need" stacks N=6 Encoders and N=6 Decoders with distinct weights.',
        'The top Encoder outputs K and V matrices shared with every Decoder cross-attention layer.',
        'Modern LLMs specialize: Encoder-only (BERT), Decoder-only (GPT/Claude), Encoder–Decoder (T5).',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'enc-dec-overview',
        tokens: ['The', 'pod', 'it', 'crashed'],
        outputTokens: ['<BOS>', 'restart', 'pod'],
        formula: 'Encoder(x) → (K, V) → Decoder(y)',
        blogRefLabel: 'Jay Alammar · A High-Level Look',
        blogRefUrl: `${ILLUSTRATED_BLOG}#a-high-level-look`,
        steps: [
          {
            title: 'Input enters the Encoder stack',
            caption: 'All input tokens flow into Encoder E1 simultaneously—no word-by-word RNN bottleneck.',
            phase: 'inputs',
            badge: 'Parallel Read',
            archMode: 'enc-dec',
            activeBlocks: ['inputs', 'enc-bottom', 'encoder'],
            dimensions: 'input: [4 tokens × 512 dims]',
            state: { stack: 'Encoder × 6', tokens: ['The', 'pod', 'it', 'crashed'], parallel: true },
            changedKeys: ['stack', 'tokens'],
          },
          {
            title: 'Self-Attention + Feed-Forward × 6',
            caption: 'Every Encoder layer runs Self-Attention to mix context, then a position-wise Feed-Forward network.',
            phase: 'encode',
            badge: 'Understanding',
            archMode: 'enc-dec',
            activeBlocks: ['encoder', 'self-attn', 'ffn', 'enc-top'],
            state: { layers_passed: 6, sublayers: ['Self-Attention', 'Feed-Forward'] },
            changedKeys: ['layers_passed', 'sublayers'],
          },
          {
            title: 'Top Encoder emits K and V bridge',
            caption: 'The final Encoder output transforms into Key (K) and Value (V) matrices sent into every Decoder layer.',
            phase: 'bridge',
            badge: 'Cross-Attention',
            archMode: 'enc-dec',
            activeBlocks: ['enc-top', 'kv-bridge', 'cross-attn'],
            state: { encoder_handoff: ['K matrix', 'V matrix'], consumed_by: 'Decoder D1..D6' },
            changedKeys: ['encoder_handoff', 'consumed_by'],
          },
          {
            title: 'Decoder generates autoregressively',
            caption: 'Each Decoder step runs Masked Self-Attention, Cross-Attention over K/V, and FFN before emitting the next token.',
            phase: 'decode',
            badge: 'Loop',
            archMode: 'enc-dec',
            activeBlocks: ['shifted', 'decoder', 'masked', 'cross-attn', 'output'],
            state: { output_so_far: ['<BOS>', 'restart', 'pod'], mode: 'one token per step' },
            changedKeys: ['output_so_far', 'mode'],
          },
          {
            title: 'Compare modern families',
            caption: 'Use the filter pills on the canvas: GPT keeps only the Decoder; BERT keeps only the Encoder.',
            phase: 'variants',
            badge: 'LLM Families',
            archMode: 'dec-only',
            activeBlocks: ['decoder', 'masked', 'ffn', 'output'],
            state: { gpt_claude_llama: 'Decoder-only', bert: 'Encoder-only', t5: 'Encoder-Decoder' },
            changedKeys: ['gpt_claude_llama', 'bert', 't5'],
          },
        ],
      },
      code: {
        filename: 'transformer_config.py',
        snippet: `from pydantic import BaseModel

class TransformerSpec(BaseModel):
    family: str
    encoders: int
    decoders: int
    d_model: int = 512

def describe_arch(spec: TransformerSpec) -> str:
    return f"{spec.family}: {spec.encoders}E / {spec.decoders}D (d={spec.d_model})"

print(describe_arch(TransformerSpec(family="Original", encoders=6, decoders=6)))`,
        note: 'Try clicking the filter pills on the diagram to compare Encoder-Decoder, Encoder-only (BERT), and Decoder-only (GPT).',
      },
      comparison: {
        headers: ['Variant', 'Stack Used', 'Best For', 'Examples'],
        rows: [
          ['Encoder–Decoder', 'Enc × N + Dec × N', 'Translation, summarization', 'Original Transformer, T5'],
          ['Encoder-Only', 'Enc × N', 'Classification, embeddings', 'BERT, RoBERTa'],
          ['Decoder-Only', 'Dec × N (masked)', 'Chat, code & text generation', 'GPT, Claude, LLaMA'],
        ],
      },
      quiz: {
        question: 'What does the top Encoder layer pass into every Decoder layer in the original Transformer?',
        options: [
          'Key (K) and Value (V) attention vectors',
          'Only the final single token ID',
          'The raw input string without embeddings',
        ],
        correctIndex: 0,
        explanation: 'Every Decoder uses K and V from the top Encoder inside its Encoder–Decoder cross-attention sub-layer.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 2/7: Embeddings & Positional Encoding
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l3-embeddings-pos',
      moduleId: 'genai-m1-intro',
      order: 3,
      title: 'Embeddings & Positional Encoding',
      shortTitle: '2. Pos Encoding',
      duration: '4 min',
      tagline:
        'Because self-attention processes all tokens in parallel, sine/cosine waves are added to embeddings to inject word order.',
      analogy: {
        title: 'Timestamping Distributed Logs',
        body: 'If microservices send logs out of order, you stamp each log with a sequence number. Positional encoding stamps each token vector with its position wave.',
      },
      keyTakeaways: [
        'Every token first maps to a dense embedding vector (d_model = 512 in the original paper).',
        'Positional Encoding is added (⊕) element-wise—not concatenated—so vector size stays unchanged.',
        'Different sine/cosine frequencies let the model infer both absolute index and relative distance.',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'embeddings-pos',
        tokens: ['The', 'pod', 'it', 'crashed'],
        embeddings: [
          [0.82, -0.35, 0.44, 0.19],
          [0.14, 0.91, -0.28, 0.65],
          [-0.56, 0.22, 0.78, 0.11],
          [0.37, 0.49, 0.15, -0.84],
        ],
        formula: 'Input = Embedding(tok) + PE(pos)',
        blogRefLabel: 'Jay Alammar · Positional Encoding',
        blogRefUrl: `${ILLUSTRATED_BLOG}#representing-the-order-of-the-sequence-using-positional-encoding`,
        steps: [
          {
            title: 'Look up token embeddings',
            caption: 'Each token ID maps to a learned vector capturing meaning—but with zero order info yet.',
            phase: 'embed',
            badge: 'Step 1',
            focusTokenIdx: 1,
            dimensions: 'X shape: [4 tokens × 512 dims]',
            state: { token: 'pod', embedding_sample: [0.14, 0.91, -0.28, 0.65], has_order: false },
            changedKeys: ['token', 'embedding_sample', 'has_order'],
          },
          {
            title: 'Generate sine/cosine wave vector',
            caption: 'Each position gets a unique wave signature: high-frequency dims flip fast, low-frequency dims drift slowly.',
            phase: 'position',
            badge: 'Sin/Cos Waves',
            focusTokenIdx: 1,
            dimensions: 'PE(pos, 2i) = sin(pos / 10000^(2i/d))',
            state: { position: 1, pattern: 'sin/cos interleaving', learned: false },
            changedKeys: ['position', 'pattern', 'learned'],
          },
          {
            title: 'Add (+) instead of concatenate',
            caption: 'Adding PE directly onto X keeps the vector width fixed at d_model while injecting order.',
            phase: 'add',
            badge: 'Element-wise ⊕',
            focusTokenIdx: 1,
            dimensions: '[4 × 512] + [4 × 512] → [4 × 512]',
            state: { operation: 'element-wise addition', shape_preserved: true },
            changedKeys: ['operation', 'shape_preserved'],
          },
          {
            title: 'Order-aware vectors enter Encoder',
            caption: 'Now the same word in position 0 vs position 3 produces distinct vectors for Self-Attention.',
            phase: 'ready',
            badge: 'Ready for Attn',
            focusTokenIdx: 3,
            state: { ready: true, next_layer: 'Encoder Self-Attention' },
            changedKeys: ['ready', 'next_layer'],
          },
        ],
      },
      code: {
        filename: 'positional_encoding.py',
        snippet: `import math
from pydantic import BaseModel

class PosRequest(BaseModel):
    position: int
    d_model: int = 4

def sin_cos_pe(req: PosRequest) -> list[float]:
    return [
        round(math.sin(req.position / (100 ** (i / req.d_model))) if i % 2 == 0
              else math.cos(req.position / (100 ** ((i - 1) / req.d_model))), 3)
        for i in range(req.d_model)
    ]

print(sin_cos_pe(PosRequest(position=1)))`,
        note: 'Modern LLMs often upgrade fixed sinusoids to RoPE (Rotary Positional Embeddings) for longer context windows.',
      },
      comparison: {
        headers: ['Property', 'Fixed Sin/Cos PE', 'Learned PE / RoPE'],
        rows: [
          ['Training params', 'Zero (formula-based)', 'Learned or rotation matrices'],
          ['Relative distance', 'Linear shift invariant', 'RoPE directly rotates Q and K'],
          ['Used in', 'Original Transformer', 'GPT-2 (learned), LLaMA (RoPE)'],
        ],
      },
      quiz: {
        question: 'Why are Positional Encodings added to input embeddings in a Transformer?',
        options: [
          'Because parallel self-attention has no built-in sense of token order',
          'To shrink vocabulary size before softmax',
          'To block future tokens in the Encoder',
        ],
        correctIndex: 0,
        explanation: 'Without positional signals, swapping any two words in the input would look identical to self-attention.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 3/7: Self-Attention — Q, K, V Vectors
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l4-self-attention-qkv',
      moduleId: 'genai-m1-intro',
      order: 4,
      title: 'Self-Attention: Q, K, V Vectors',
      shortTitle: '3. Q, K, V Vectors',
      duration: '5 min',
      tagline:
        'Each token creates a Query (what I seek), Key (what I advertise), and Value (what info I pass along) to resolve context like "it" → "pod".',
      analogy: {
        title: 'API Docs Search Index',
        body: 'Query (Q) is your search bar term, Key (K) is each doc page title, and Value (V) is the page content returned proportionally to how well Q matches K.',
      },
      keyTakeaways: [
        'Three learned weight matrices (W_Q, W_K, W_V) project each embedding into smaller 64-dim Q, K, V vectors.',
        'Score = Q · K measures relevance between the focused token and every token in the sentence.',
        'Dividing by √d_k keeps dot products from saturating softmax gradients.',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'qkv-vectors',
        tokens: ['The', 'pod', 'it', 'crashed'],
        rawScores: [
          [1.8, 2.2, 1.4, 1.1],
          [1.2, 4.8, 1.9, 3.1],
          [1.4, 6.2, 2.8, 2.1],
          [1.1, 3.9, 1.5, 4.4],
        ],
        attentionWeights: [
          [0.32, 0.36, 0.18, 0.14],
          [0.08, 0.58, 0.12, 0.22],
          [0.05, 0.72, 0.14, 0.09],
          [0.07, 0.34, 0.09, 0.50],
        ],
        formula: 'score = (Q · K) / √d_k   →   z = Σ softmax(score) × V',
        blogRefLabel: 'Jay Alammar · Self-Attention in Detail',
        blogRefUrl: `${ILLUSTRATED_BLOG}#self-attention-in-detail`,
        steps: [
          {
            title: 'Focus on token "it"',
            caption: 'Our goal: teach the model that "it" refers to "pod" inside "The pod it crashed".',
            phase: 'embed',
            badge: 'Token Focus',
            focusTokenIdx: 2,
            callout: 'All 4 embeddings enter together—now trace how "it" pulls context from "pod".',
            state: { focus_token: 'it', d_model: 512 },
            changedKeys: ['focus_token', 'd_model'],
          },
          {
            title: 'Project into Q, K, and V',
            caption: 'Multiply each token embedding by learned matrices W_Q, W_K, and W_V (usually shrinking 512 → 64).',
            phase: 'project',
            badge: '× W_Q, W_K, W_V',
            focusTokenIdx: 2,
            dimensions: '512 × (512×64) → 64 dims each',
            callout: 'Q asks, K answers "do I match?", V carries the actual meaning payload.',
            state: { q_dim: 64, k_dim: 64, v_dim: 64 },
            changedKeys: ['q_dim', 'k_dim', 'v_dim'],
          },
          {
            title: 'Score via dot product Q · K',
            caption: 'Multiply Q("it") against every token’s Key. Higher dot product means stronger relevance.',
            phase: 'score',
            badge: 'Dot Product',
            focusTokenIdx: 2,
            callout: 'Notice Q("it") · K("pod") = 6.20 — the strongest match by far!',
            state: { raw_scores: { The: 1.4, pod: 6.2, it: 2.8, crashed: 2.1 } },
            changedKeys: ['raw_scores'],
          },
          {
            title: 'Scale by √d_k (√64 = 8)',
            caption: 'Dividing raw scores by √d_k stabilizes gradients so softmax doesn’t collapse to spiky 0s and 1s.',
            phase: 'scale',
            badge: '÷ 8',
            focusTokenIdx: 2,
            callout: 'Scaling keeps variance healthy regardless of vector width.',
            state: { sqrt_dk: 8, scaled_scores: { The: 0.18, pod: 0.78, it: 0.35, crashed: 0.26 } },
            changedKeys: ['sqrt_dk', 'scaled_scores'],
          },
          {
            title: 'Softmax turns scores into weights',
            caption: 'All weights become positive and sum to 1.00 — "pod" receives 72% of "it"’s attention.',
            phase: 'softmax',
            badge: 'Sum = 1.00',
            focusTokenIdx: 2,
            callout: 'Softmax amplifies the best matches while keeping small context from neighbors.',
            state: { attention: { The: 0.05, pod: 0.72, it: 0.14, crashed: 0.09 } },
            changedKeys: ['attention'],
          },
          {
            title: 'Weighted sum of Value vectors',
            caption: 'Multiply each Value vector by its softmax weight and sum them up to produce z("it").',
            phase: 'weighted',
            badge: 'Output z',
            focusTokenIdx: 2,
            callout: 'z("it") now blends in 72% of "pod"’s Value—resolving the reference!',
            state: { output_vector: 'z("it") = 0.72·V(pod) + 0.14·V(it) + ...' },
            changedKeys: ['output_vector'],
          },
        ],
      },
      code: {
        filename: 'qkv_attention.py',
        snippet: `import math
from pydantic import BaseModel

class TokenScores(BaseModel):
    token: str
    dot_products: dict[str, float]
    d_k: int = 64

def attention_weights(s: TokenScores) -> dict[str, float]:
    scaled = {k: v / math.sqrt(s.d_k) for k, v in s.dot_products.items()}
    exps = {k: math.exp(v) for k, v in scaled.items()}
    total = sum(exps.values())
    return {k: round(v / total, 2) for k, v in exps.items()}

print(attention_weights(TokenScores(token="it", dot_products={"The": 1.4, "pod": 6.2, "it": 2.8})))`,
        note: 'The denominator √d_k prevents large dot products from pushing softmax into flat zero-gradient regions.',
      },
      quiz: {
        question: 'Why do we divide Q · Kᵀ by √d_k before applying softmax?',
        options: [
          'To stabilize gradients by preventing overly large dot products',
          'To convert floating-point numbers into token IDs',
          'To mask out future tokens in the Decoder',
        ],
        correctIndex: 0,
        explanation: 'Large d_k increases dot-product variance, which saturates softmax and makes backpropagation slow.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 4/7: Matrix Form & Scaled Dot-Product
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l5-matrix-attention',
      moduleId: 'genai-m1-intro',
      order: 5,
      title: 'Matrix Form & Scaled Dot-Product',
      shortTitle: '4. Matrix Math',
      duration: '4 min',
      tagline:
        'GPUs don’t loop token by token—they pack every token into matrix X and compute all attention pairs in one fused matmul.',
      analogy: {
        title: 'Batch SQL Query vs. For-Loop',
        body: 'Running one vectorized SQL query beats calling the database in a Python loop. Matrix self-attention scores every token pair in one GPU pass.',
      },
      keyTakeaways: [
        'Stacking tokens as rows creates matrices Q, K, and V of shape [seq_len × d_k].',
        'Q · Kᵀ produces a [seq_len × seq_len] attention matrix covering every token-to-token pair.',
        'Cost grows quadratically O(n²) with sequence length—why ultra-long contexts need FlashAttention.',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'matrix-attention',
        tokens: ['The', 'pod', 'it', 'crashed'],
        rawScores: [
          [3.6, 2.0, 1.4, 1.2],
          [1.5, 4.9, 2.1, 3.0],
          [0.9, 5.6, 2.4, 1.8],
          [1.1, 3.8, 1.4, 4.3],
        ],
        scaledScores: [
          [1.8, 1.0, 0.7, 0.6],
          [0.75, 2.45, 1.05, 1.5],
          [0.45, 2.8, 1.2, 0.9],
          [0.55, 1.9, 0.7, 2.15],
        ],
        attentionWeights: [
          [0.50, 0.22, 0.15, 0.13],
          [0.10, 0.56, 0.13, 0.21],
          [0.06, 0.66, 0.16, 0.12],
          [0.09, 0.35, 0.10, 0.46],
        ],
        formula: 'Attention(Q, K, V) = softmax(Q · Kᵀ / √d_k) · V',
        blogRefLabel: 'Jay Alammar · Matrix Calculation',
        blogRefUrl: `${ILLUSTRATED_BLOG}#matrix-calculation-of-self-attention`,
        steps: [
          {
            title: 'Pack all tokens into X, Q, K, V',
            caption: 'Each row is one token vector. One matmul replaces looping over every word.',
            phase: 'pack',
            badge: 'Batch GPU',
            dimensions: 'Q: [4×64]  ·  Kᵀ: [64×4]  ·  V: [4×64]',
            state: { matrix_X: '[4 × 512]', Q_K_V: '[4 × 64] each' },
            changedKeys: ['matrix_X', 'Q_K_V'],
          },
          {
            title: 'Compute Q · Kᵀ score grid',
            caption: 'Hover any cell in the 4×4 heatmap to see how strongly row Q attends to column K.',
            phase: 'scores',
            badge: '4×4 Grid',
            dimensions: '[4 × 64] · [64 × 4] → [4 × 4]',
            state: { peak_cell: 'it → pod (5.60)', complexity: 'O(n²)' },
            changedKeys: ['peak_cell', 'complexity'],
          },
          {
            title: 'Scale the entire matrix by ÷ √d_k',
            caption: 'Every raw cell is divided uniformly to keep scores in a smooth numerical range.',
            phase: 'scale',
            badge: 'Scaled',
            dimensions: 'scaled = (Q · Kᵀ) / √d_k',
            state: { peak_scaled: 'it → pod (2.80)' },
            changedKeys: ['peak_scaled'],
          },
          {
            title: 'Row-wise Softmax',
            caption: 'Each row now sums to 1.00 — forming a probability map over all keys.',
            phase: 'softmax',
            badge: 'Row Sum = 1',
            dimensions: 'each row Σ = 1.00',
            state: { row_it: [0.06, 0.66, 0.16, 0.12] },
            changedKeys: ['row_it'],
          },
          {
            title: 'Multiply Weights × V → Z',
            caption: 'Final matmul produces context-enriched matrix Z with exact same row count as input.',
            phase: 'output',
            badge: 'Context Matrix Z',
            dimensions: '[4 × 4] · [4 × 64] → [4 × 64]',
            state: { output_shape: '[4 × 64]', gpu_parallel: true },
            changedKeys: ['output_shape', 'gpu_parallel'],
          },
        ],
      },
      code: {
        filename: 'matrix_shapes.py',
        snippet: `from pydantic import BaseModel

class AttnShape(BaseModel):
    seq_len: int
    d_k: int

def verify_shapes(s: AttnShape) -> dict[str, tuple[int, int]]:
    return {
        "scores_QKT": (s.seq_len, s.seq_len),
        "output_Z": (s.seq_len, s.d_k),
    }

print(verify_shapes(AttnShape(seq_len=4, d_k=64)))`,
        note: 'Memory scales with seq_len × seq_len per head, which is why long prompts can hit GPU memory limits.',
      },
      quiz: {
        question: 'If seq_len = 4 and d_k = 64, what is the shape of the attention weight matrix softmax(Q · Kᵀ / √d_k)?',
        options: ['(4, 4)', '(4, 64)', '(64, 64)'],
        correctIndex: 0,
        explanation: 'Multiplying (4 × 64) by (64 × 4) produces a (4 × 4) matrix scoring every token pair.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 5/7: Multi-Head Attention
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l6-multi-head',
      moduleId: 'genai-m1-intro',
      order: 6,
      title: 'Multi-Head Attention',
      shortTitle: '5. Multi-Head',
      duration: '4 min',
      tagline:
        'Instead of one attention lens, Multi-Head Attention runs multiple Q/K/V subspaces in parallel, concatenates them, and projects via W_O.',
      analogy: {
        title: 'Parallel Code Reviewers',
        body: 'One reviewer checks types, another checks security, another checks edge cases—then all notes merge into one unified review summary.',
      },
      keyTakeaways: [
        'Original paper runs 8 heads in parallel (each dim 64, totaling 8 × 64 = 512).',
        'Each head learns a different relationship subspace (coreference, verb-subject, nearby syntax).',
        'Outputs concatenate side-by-side and multiply by W_O to return to [seq_len × d_model].',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'multi-head',
        tokens: ['The', 'pod', 'it', 'crashed'],
        heads: [
          {
            id: 'h1',
            label: 'Head 1',
            focus: 'Pronoun → Noun',
            tone: 'b',
            weights: [
              [0.6, 0.2, 0.1, 0.1],
              [0.1, 0.65, 0.15, 0.1],
              [0.05, 0.72, 0.14, 0.09],
              [0.08, 0.42, 0.12, 0.38],
            ],
          },
          {
            id: 'h2',
            label: 'Head 2',
            focus: 'Action / Event',
            tone: 'a',
            weights: [
              [0.35, 0.25, 0.1, 0.3],
              [0.08, 0.22, 0.1, 0.6],
              [0.06, 0.18, 0.14, 0.62],
              [0.05, 0.25, 0.1, 0.6],
            ],
          },
          {
            id: 'h3',
            label: 'Head 3',
            focus: 'Local Neighbor',
            tone: 'c',
            weights: [
              [0.45, 0.45, 0.05, 0.05],
              [0.28, 0.32, 0.32, 0.08],
              [0.08, 0.36, 0.26, 0.3],
              [0.05, 0.12, 0.38, 0.45],
            ],
          },
        ],
        formula: 'MultiHead = Concat(Z₀, Z₁, ..., Z₇) · W_O',
        blogRefLabel: 'Jay Alammar · The Beast With Many Heads',
        blogRefUrl: `${ILLUSTRATED_BLOG}#the-beast-with-many-heads`,
        steps: [
          {
            title: 'Split attention into parallel heads',
            caption: 'Each head owns its own W_Q, W_K, W_V matrices—capturing a distinct view of the sentence.',
            phase: 'split',
            badge: 'Parallel Subspaces',
            focusHeadIdx: 0,
            focusTokenIdx: 2,
            dimensions: '8 heads × 64 dims each',
            state: { num_heads: 8, per_head_dim: 64, total: 512 },
            changedKeys: ['num_heads', 'per_head_dim', 'total'],
          },
          {
            title: 'Inspect Head 1 vs Head 2',
            caption: 'Click any head card on the canvas: Head 1 links "it → pod", while Head 2 links "it → crashed".',
            phase: 'parallel',
            badge: 'Click a head',
            focusHeadIdx: 1,
            focusTokenIdx: 2,
            state: { head_1: 'it → pod (0.72)', head_2: 'it → crashed (0.62)' },
            changedKeys: ['head_1', 'head_2'],
          },
          {
            title: 'Concatenate all head outputs',
            caption: 'Stack Z₀ through Z₇ side-by-side so the next Feed-Forward layer receives all perspectives.',
            phase: 'concat',
            badge: 'Concat',
            focusHeadIdx: 2,
            focusTokenIdx: 2,
            dimensions: 'Concat → [4 × 512]',
            state: { concat_shape: '[4 × 512]', info_merged: 'syntax + reference + action' },
            changedKeys: ['concat_shape', 'info_merged'],
          },
          {
            title: 'Project back through W_O',
            caption: 'A final linear matrix W_O mixes information across heads into one clean output matrix Z.',
            phase: 'project',
            badge: '× W_O',
            focusHeadIdx: 0,
            focusTokenIdx: 2,
            dimensions: '[4 × 512] · W_O [512 × 512] → [4 × 512]',
            state: { output_matrix: 'Z [4 × 512]', ready_for: 'Add & Norm' },
            changedKeys: ['output_matrix', 'ready_for'],
          },
        ],
      },
      code: {
        filename: 'multi_head_dims.py',
        snippet: `from pydantic import BaseModel

class MultiHeadConfig(BaseModel):
    d_model: int = 512
    num_heads: int = 8

def head_dim(cfg: MultiHeadConfig) -> int:
    assert cfg.d_model % cfg.num_heads == 0
    return cfg.d_model // cfg.num_heads

print("d_k per head:", head_dim(MultiHeadConfig()))`,
        note: 'Because total compute is split across smaller heads, 8 heads cost roughly the same FLOPs as 1 full-width head.',
      },
      quiz: {
        question: 'Why do Transformers concatenate multiple attention heads and multiply by W_O?',
        options: [
          'To fuse diverse linguistic perspectives back into the model’s expected d_model width',
          'To delete half of the tokens from the sequence',
          'To avoid using any matrix multiplication',
        ],
        correctIndex: 0,
        explanation: 'Concatenation preserves each head’s subspace and W_O learns how to combine them into a single d_model vector.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 6/7: Add & Norm, Residuals & Feed-Forward
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l7-residuals-ffn',
      moduleId: 'genai-m1-intro',
      order: 7,
      title: 'Add & Norm, Residuals & Feed-Forward',
      shortTitle: '6. Add & Norm + FFN',
      duration: '4 min',
      tagline:
        'Residual skip arcs let gradients highway through deep stacks, LayerNorm keeps activations centered, and FFN refines each token.',
      analogy: {
        title: 'Git Diffs + Linter Checks',
        body: 'Residual connections pass the original code forward and just add the new patch (x + f(x)). LayerNorm acts like a linter keeping values in safe bounds.',
      },
      keyTakeaways: [
        'Residual connection: Output = x + Sublayer(x), protecting original token identity and gradient flow.',
        'Layer Normalization rescales each token vector to mean 0 and variance 1 for stable deep training.',
        'Feed-Forward expands d_model (512 → 2048 ReLU → 512) independently for every token position.',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'residuals-ffn',
        tokens: ['The', 'pod', 'it', 'crashed'],
        formula: 'LayerNorm( x + Sublayer(x) )',
        blogRefLabel: 'Jay Alammar · The Residuals',
        blogRefUrl: `${ILLUSTRATED_BLOG}#the-residuals`,
        steps: [
          {
            title: 'Input x enters the Encoder block',
            caption: 'Each token arrives with its position-aware embedding vector (512 dims).',
            phase: 'in',
            badge: 'Sublayer Input',
            activeBlocks: ['in'],
            dimensions: 'x shape: [4 × 512]',
            state: { d_model: 512, pre_norm_variance: 'high / drifting' },
            changedKeys: ['d_model', 'pre_norm_variance'],
          },
          {
            title: 'Residual skip arc around Self-Attention',
            caption: 'Self-Attention output gets added directly back to x so original info is never washed out.',
            phase: 'attn',
            badge: 'Skip Connection',
            activeBlocks: ['in', 'attn', 'skip1'],
            state: { formula: 'x + SelfAttn(x)', gradient_highway: true },
            changedKeys: ['formula', 'gradient_highway'],
          },
          {
            title: 'LayerNorm stabilizes values',
            caption: 'Watch the bars tighten: LayerNorm normalizes each token vector to μ = 0, σ = 1.',
            phase: 'norm1',
            badge: 'Normalized',
            activeBlocks: ['skip1', 'norm1'],
            state: { mean: 0.0, std_dev: 1.0, training_stability: 'high' },
            changedKeys: ['mean', 'std_dev', 'training_stability'],
          },
          {
            title: 'Position-wise Feed-Forward Network',
            caption: 'Each token passes independently through 512 → 2048 (ReLU/GELU) → 512 to process mixed context.',
            phase: 'ffn',
            badge: 'Expand 4×',
            activeBlocks: ['ffn'],
            dimensions: 'Linear(512→2048) → ReLU → Linear(2048→512)',
            state: { hidden_dim: 2048, shared_across_positions: true },
            changedKeys: ['hidden_dim', 'shared_across_positions'],
          },
          {
            title: 'Second Add & Norm completes layer',
            caption: 'One more residual arc and normalization send clean, stable vectors to the next Encoder layer.',
            phase: 'norm2',
            badge: 'Layer Output',
            activeBlocks: ['ffn', 'skip2', 'norm2'],
            state: { output: 'h + FFN(h)', next: 'Repeat × 6 layers' },
            changedKeys: ['output', 'next'],
          },
        ],
      },
      code: {
        filename: 'add_and_norm.py',
        snippet: `import statistics
from pydantic import BaseModel

class VectorPatch(BaseModel):
    base: list[float]
    delta: list[float]

def add_and_norm(p: VectorPatch) -> list[float]:
    summed = [a + b for a, b in zip(p.base, p.delta)]
    mean = statistics.fmean(summed)
    std = statistics.pstdev(summed) or 1.0
    return [round((x - mean) / std, 3) for x in summed]

print(add_and_norm(VectorPatch(base=[2.0, 4.0, 6.0], delta=[0.5, 1.0, -0.5])))`,
        note: 'Modern LLMs (LLaMA, Mistral) commonly apply RMSNorm before sublayers (Pre-Norm) for even smoother deep training.',
      },
      quiz: {
        question: 'What is the main benefit of adding the input x back to Sublayer(x) in Add & Norm?',
        options: [
          'It preserves original information and creates a shortcut for gradients in deep stacks',
          'It skips training all attention weights',
          'It removes positional encoding from the output',
        ],
        correctIndex: 0,
        explanation: 'Residual connections prevent vanishing gradients and allow stacking dozens or hundreds of Transformer layers.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },

    /* -----------------------------------------------------------
       Sub-topic 7/7: Masked Decoder & Final Linear + Softmax
       ----------------------------------------------------------- */
    {
      id: 'genai-m1-l8-masked-decoder',
      moduleId: 'genai-m1-intro',
      order: 8,
      title: 'Masked Decoder & Linear + Softmax',
      shortTitle: '7. Mask & Softmax',
      duration: '5 min',
      tagline:
        'Causal masking sets future scores to −∞ so the Decoder can’t peek ahead, then Linear + Softmax picks the next token.',
      analogy: {
        title: 'Closed-Book Live Transcript',
        body: 'A live captioner can reference every word already spoken, never words coming 5 seconds later. Linear + Softmax then ranks the most likely next word.',
      },
      keyTakeaways: [
        'Setting upper-triangle future cells to −∞ before softmax guarantees weight = 0.00.',
        'Encoder–Decoder attention lets the Decoder query the Encoder’s finished K and V matrices.',
        'Final Linear layer projects d_model into vocab logits (e.g. 50,000+ scores); Softmax turns them into probabilities.',
      ],
      viewBox: [760, 270],
      nodes: [],
      edges: [],
      steps: [],
      transformerLab: {
        kind: 'masked-decoder-out',
        tokens: ['The', 'pod', 'it', 'crashed'],
        outputTokens: ['<BOS>', 'pod', '503', 'retry'],
        maskedWeights: [
          [1.0, 0, 0, 0],
          [0.34, 0.66, 0, 0],
          [0.14, 0.52, 0.34, 0],
          [0.08, 0.24, 0.45, 0.23],
        ],
        vocabItems: [
          { token: 'retry', logit: 8.4, prob: 0.72, picked: true },
          { token: 'timeout', logit: 6.1, prob: 0.14 },
          { token: 'alert', logit: 5.2, prob: 0.08 },
          { token: 'drop', logit: 4.1, prob: 0.04 },
          { token: '<EOS>', logit: 3.0, prob: 0.02 },
        ],
        formula: 'probs = softmax( Linear(decoder_out) )',
        blogRefLabel: 'Jay Alammar · Final Linear & Softmax',
        blogRefUrl: `${ILLUSTRATED_BLOG}#the-final-linear-and-softmax-layer`,
        steps: [
          {
            title: 'Without a mask, Decoder would peek ahead',
            caption: 'During training, all target words enter at once—without masking, position 1 would cheat by seeing position 3.',
            phase: 'unmasked',
            badge: 'Problem',
            callout: 'Upper-right cells must be blocked before softmax.',
            state: { training_input: ['<BOS>', 'pod', '503', 'retry'], leaks_future: true },
            changedKeys: ['training_input', 'leaks_future'],
          },
          {
            title: 'Apply causal mask (−∞ on future cells)',
            caption: 'Every cell above the diagonal gets filled with −∞ before the softmax step.',
            phase: 'mask',
            badge: 'Causal Mask',
            callout: 'Because e^(−∞) = 0, future tokens get strictly zero attention.',
            state: { mask_value: '-inf', triangle: 'upper-right blocked' },
            changedKeys: ['mask_value', 'triangle'],
          },
          {
            title: 'After Softmax, future cells = 0.00',
            caption: 'Each row attends strictly to itself and earlier tokens—plus Cross-Attention pulls Encoder K, V.',
            phase: 'cross',
            badge: 'No Leakage',
            callout: 'Row "503" sees only <BOS>, "pod", and "503".',
            state: { future_weight: 0.0, cross_attn: 'active (K, V from Encoder)' },
            changedKeys: ['future_weight', 'cross_attn'],
          },
          {
            title: 'Final Linear layer emits vocab logits',
            caption: 'A wide linear layer expands the last Decoder vector into one raw score per vocabulary word.',
            phase: 'logits',
            badge: 'Linear → Logits',
            dimensions: '[1 × 512] → [1 × 50,000+ logits]',
            callout: 'Highest raw logit ("retry": 8.4) is about to become the top probability.',
            state: { top_logit: 'retry (8.4)', vocab_size: '50,000+' },
            changedKeys: ['top_logit', 'vocab_size'],
          },
          {
            title: 'Softmax picks the next token',
            caption: 'Softmax maps logits to probabilities summing to 1.00. Argmax (greedy) picks "retry" and loops!',
            phase: 'softmax',
            badge: 'Next Token',
            callout: '"retry" wins at 72% — appended to Decoder input for the next step.',
            state: { picked_token: 'retry', probability: 0.72, next: 'append & repeat' },
            changedKeys: ['picked_token', 'probability', 'next'],
          },
        ],
      },
      code: {
        filename: 'final_softmax.py',
        snippet: `import math
from pydantic import BaseModel

class VocabLogits(BaseModel):
    scores: dict[str, float]

def top_prediction(v: VocabLogits) -> tuple[str, float]:
    max_s = max(v.scores.values())
    exps = {k: math.exp(s - max_s) for k, s in v.scores.items()}
    total = sum(exps.values())
    best = max(exps, key=exps.get)
    return best, round(exps[best] / total, 2)

print(top_prediction(VocabLogits(scores={"retry": 8.4, "timeout": 6.1, "alert": 5.2})))`,
        note: 'Subtracting max(logits) before exp() is standard numerical stability so large logits never overflow.',
      },
      quiz: {
        question: 'Why are future positions set to −∞ before softmax in the Decoder’s masked self-attention?',
        options: [
          'So exp(−∞) becomes 0, giving future tokens zero attention weight',
          'To make future tokens receive the highest probability',
          'To halve the size of the vocabulary',
        ],
        correctIndex: 0,
        explanation: 'Setting masked logits to −∞ guarantees softmax outputs exact zeros for unseen future tokens.',
      },
      docLinks: BASE_DOC_LINKS,
      sourceRef: '05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md',
    },
  ],
};
