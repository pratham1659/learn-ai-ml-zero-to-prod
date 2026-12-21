import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

function makeTransformerBlogLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-blog-transformers',
    order,
    title,
    shortTitle,
    duration: blogDoc.readTime,
    tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [],
    nodes: [],
    edges: [],
    steps: [],
    code: blogDoc.code ?? { filename: 'concept.py', snippet: '' },
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const genaiBlogTransformers: Module = {
  id: 'genai-blog-transformers',
  order: 2,
  title: 'Transformers & Inference',
  shortTitle: 'Transformers Notes',
  description:
    'Attention mechanisms, Q/K/V vectors, multi-head attention, positional encoding, architectures, context windows, KV cache, prefill/decode, and O(n²) complexity.',
  tone: 'lavender',
  lessons: [
    makeTransformerBlogLesson(
      'genai-blog-what-is-transformer',
      1,
      'What is a Transformer?',
      'What Is a Transformer',
      'A neural architecture combining attention and feedforward blocks with residual connections and normalization.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'A Transformer is a neural architecture that uses attention and feedforward layers to process sequences. Attention allows positions to exchange information according to learned relevance, while feedforward networks transform each position’s representation.',
        ],
        diagram: {
          caption: 'Residual connections and normalization surround transformations; repeated blocks build deeper features.',
          steps: [
            {
              id: 'in',
              label: 'Tokens + positions',
              sublabel: 'input matrix',
              detail: 'Token embeddings combined with position signals enter the first block.',
              tone: 'stone',
            },
            {
              id: 'attn',
              label: 'Attention',
              sublabel: 'mix context',
              detail: 'Allows each position to pull relevant information from other permitted tokens.',
              tone: 'sky',
            },
            {
              id: 'ffn',
              label: 'Feedforward layer',
              sublabel: 'per-token MLP',
              detail: 'Applies a nonlinear transformation independently to each position’s representation.',
              tone: 'amber',
            },
            {
              id: 'out',
              label: 'Output representations',
              sublabel: 'contextual vectors',
              detail: 'Passed to the next repeated block or final projection head for prediction.',
              tone: 'lavender',
            },
          ],
        },
        bodyParagraphs: [
          'Residual connections and normalization help train deep models. Unlike recurrent networks, Transformers can process many sequence positions concurrently during training. Decoder-only Transformers are a common foundation for autoregressive language models.',
        ],
        crossLink: {
          label: 'Interactive Illustrated Transformer',
          description: 'Walk through the animated Encoder-Decoder Transformer architecture step by step.',
          lessonId: 'genai-m1-l2-enc-dec',
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-self-attention',
      2,
      'How does self-attention work?',
      'Self-Attention',
      'Project tokens into Q, K, and V vectors, scale dot products, mask/softmax, and combine value vectors.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Self-attention projects each token representation into query, key, and value vectors. Query-key similarities are scaled and usually normalized with softmax to produce attention weights, which determine how value vectors are combined.',
        ],
        diagram: {
          caption: 'Each output is a weighted combination of permitted value vectors; causal masks disallow future positions.',
          steps: [
            {
              id: 'qkv',
              label: 'Project Q, K, V',
              sublabel: 'linear projections',
              detail: 'Each token vector splits into Query, Key, and Value representations via learned weights.',
              tone: 'stone',
            },
            {
              id: 'score',
              label: 'Score QKᵀ / √d',
              sublabel: 'scaled similarity',
              detail: 'Dividing by √d keeps dot products from pushing softmax into flat saturation regions.',
              tone: 'sky',
            },
            {
              id: 'softmax',
              label: 'Apply mask + softmax',
              sublabel: 'weights sum to 1',
              detail: 'Sets disallowed future scores to −∞ before converting similarities into probabilities.',
              tone: 'amber',
            },
            {
              id: 'mix',
              label: 'Mix V values',
              sublabel: 'weighted sum',
              detail: 'Multiplies each weight by its corresponding Value vector to produce the contextual output.',
              tone: 'lavender',
            },
          ],
        },
        widget: 'self-attention-matrix',
        bodyParagraphs: [
          'This gives a position access to information from other permitted positions. In causal language modeling, a mask prevents the current token from attending to future tokens during next-token prediction.',
        ],
        code: {
          filename: 'scaled_attention.py',
          snippet: `import math
from pydantic import BaseModel

class AttentionQuery(BaseModel):
    scores: list[float]
    head_dim: int

def attention_weights(q: AttentionQuery) -> list[float]:
    scaled = [s / math.sqrt(q.head_dim) for s in q.scores]
    max_s = max(scaled)
    exps = [math.exp(s - max_s) for s in scaled]
    total = sum(exps)
    return [round(e / total, 3) for e in exps]

print(attention_weights(AttentionQuery(scores=[4.0, 2.0, 0.5], head_dim=64)))`,
          note: 'Scaling by √head_dim stabilizes gradient flow when vector dimensionality grows large.',
        },
        crossLink: {
          label: 'Q, K, V Self-Attention Stage',
          description: 'Watch step-by-step query, key, and value scoring inside the Transformer playground.',
          lessonId: 'genai-m1-l4-self-attention-qkv',
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-qkv-vectors',
      3,
      'What are query, key, and value vectors?',
      'Query, Key & Value',
      'Q expresses what a token seeks, K advertises relevance for matching, and V supplies the information combined into the output.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Query vectors represent what information a position seeks, while key vectors represent what other positions offer for matching.',
        ],
        table: {
          headers: ['Vector', 'Role', 'Illustrative question'],
          rows: [
            ['Query (Q)', 'Information a token seeks', 'What should I attend to?'],
            ['Key (K)', 'Learned features used for matching', 'Am I relevant to this query?'],
            ['Value (V)', 'Features combined into output', 'What information can I contribute?'],
          ],
        },
        bodyParagraphs: [
          'The search analogy is helpful, but attention is not a database retrieval operation: it computes differentiable, context-dependent interactions between representations within a model layer.',
        ],
        diagram: {
          caption: 'Q searches, K advertises relevance, and V supplies the information mixed into the layer output.',
          steps: [
            { id: 'q', label: 'Query (Q)', sublabel: 'what I seek', detail: 'Represents what context a given token is looking for.', tone: 'coral' },
            { id: 'k', label: 'Key (K)', sublabel: 'match features', detail: 'Scored against Q via dot product to determine relevance.', tone: 'sky' },
            { id: 'v', label: 'Value (V)', sublabel: 'payload vector', detail: 'Combined using normalized attention weights into the output.', tone: 'lavender' },
          ],
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-multi-head-attention',
      4,
      'Why do Transformers use multi-head attention?',
      'Multi-Head Attention',
      'Parallel attention projections capture diverse relationships across the same sequence.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Multi-head attention performs several attention computations using different learned projections, then combines their outputs. Different heads can capture different relationships, such as nearby syntax or longer-range dependencies, although individual heads are not guaranteed to correspond to human-interpretable features.',
        ],
        callout: {
          kind: 'note',
          title: 'Parallel views of one sequence',
          body: 'Think of multiple attention heads as parallel views of the same sequence. They may specialize in different patterns, but there is no guarantee that one head always corresponds to a grammatical concept.',
        },
        bodyParagraphs: [
          'Multiple heads increase representational flexibility. Efficient architectures may share key and value projections across groups of query heads to reduce memory requirements.',
        ],
        diagram: {
          caption: 'Parallel heads view the same sequence differently before concatenating into one output projection.',
          steps: [
            { id: 'in', label: 'Input sequence', sublabel: 'shared tokens', detail: 'Same token embeddings enter every attention head simultaneously.', tone: 'stone' },
            { id: 'h', label: 'Parallel heads', sublabel: 'Head 1 … Head N', detail: 'Different learned projections capture distinct local and long-range patterns.', tone: 'sky' },
            { id: 'cat', label: 'Concat + project', sublabel: 'combine views', detail: 'Merges all head outputs back into the model dimension.', tone: 'lavender' },
          ],
        },
        crossLink: {
          label: 'Multi-Head Attention Animation',
          description: 'Explore how multiple parallel attention heads concatenate and project back.',
          lessonId: 'genai-m1-l6-multi-head',
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-positional-encoding',
      5,
      'What is positional encoding?',
      'Positional Encoding',
      'Inject token ordering information because self-attention alone is permutation-invariant.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Attention has no inherent understanding of the order of a sequence without additional position information or architectural constraints. Positional encoding supplies information about absolute or relative token positions.',
        ],
        callout: {
          kind: 'example',
          title: 'Why order matters',
          body: '“Dog bites man” and “Man bites dog” use the same words but express different relations. Position-aware representations help distinguish ordering. Rotary embeddings encode position in attention interactions.',
        },
        bodyParagraphs: [
          'Methods include learned positional embeddings, sinusoidal encodings, and rotary position embeddings. Position handling matters for long context performance because models must distinguish where information occurs and generalize to sequence lengths encountered during inference.',
        ],
        code: {
          filename: 'sinusoidal_pos.py',
          snippet: `import math
from pydantic import BaseModel

class PositionSlot(BaseModel):
    pos: int
    dim_index: int
    d_model: int = 512

def sinusoidal_pair(slot: PositionSlot) -> tuple[float, float]:
    angle = slot.pos / (10000 ** (2 * slot.dim_index / slot.d_model))
    return round(math.sin(angle), 4), round(math.cos(angle), 4)

print(sinusoidal_pair(PositionSlot(pos=3, dim_index=1)))`,
          note: 'Modern decoder LLMs commonly use Rotary Position Embeddings (RoPE) to encode relative offsets directly in Q and K.',
        },
        crossLink: {
          label: 'Embeddings & Positions Stage',
          description: 'Visualize how positional vectors combine with token embeddings before layer 1.',
          lessonId: 'genai-m1-l3-embeddings-pos',
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-arch-families',
      6,
      'What is the difference between encoder-only, decoder-only, and encoder-decoder models?',
      'Encoder vs Decoder',
      'Compare bidirectional encoders, causal decoders, and cross-attending encoder-decoder architectures.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Encoder-only models typically create contextual representations from input tokens and are useful for tasks such as classification and embedding generation.',
        ],
        widget: 'arch-families',
        table: {
          headers: ['Architecture', 'Information flow', 'Typical applications'],
          rows: [
            ['Encoder-only', 'Bidirectional input representations', 'Classification, embeddings'],
            ['Decoder-only', 'Causal attention over preceding tokens', 'Generation, chat'],
            ['Encoder-decoder', 'Encoder plus cross-attending decoder', 'Translation, summarization'],
          ],
        },
        bodyParagraphs: [
          'Architecture influences the training objective and deployment behavior, but tasks can overlap across model families.',
        ],
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-context-window',
      7,
      'What is a context window?',
      'Context Window',
      'The bounded token capacity covering system instructions, history, retrieved evidence, and generated output.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'The context window is the amount of tokenized information a model can process within a request or sequence under its supported configuration. It includes instructions, history, retrieved passages, and usually generated tokens within the overall budget.',
        ],
        callout: {
          kind: 'worked',
          title: 'Context budget',
          body: 'An 8,000-token budget with 1,000 tokens reserved for output leaves up to 7,000 for instructions, history and evidence (subject to model-specific limits). Retrieved text competes with all other input content.',
        },
        bodyParagraphs: [
          'A larger window can hold more information but does not guarantee uniform attention or accurate recall. Applications should prioritize relevant evidence rather than filling the maximum window indiscriminately.',
        ],
        widget: 'token-budget',
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-kv-cache',
      8,
      'What is the KV cache?',
      'KV Cache',
      'Reuse calculated key and value projections for past tokens to accelerate autoregressive decoding at memory cost.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'The key-value cache stores attention keys and values calculated for previously processed tokens during autoregressive decoding. Reusing them avoids recomputing those projections for the entire history at every new step.',
        ],
        diagram: {
          caption: 'Caching avoids reprojecting previous tokens; the growing cache consumes accelerator memory.',
          steps: [
            {
              id: 'prefill',
              label: 'Process prompt',
              sublabel: 'initial K, V',
              detail: 'Evaluates all prompt tokens in parallel to build the starting representations.',
              tone: 'stone',
            },
            {
              id: 'store',
              label: 'Store keys + values',
              sublabel: 'VRAM cache',
              detail: 'Saves computed K and V tensors per layer so future steps never reproject them.',
              tone: 'sky',
            },
            {
              id: 'decode',
              label: 'Decode next token',
              sublabel: '1 new query',
              detail: 'Projects only the newest token and attends over cached keys and values.',
              tone: 'amber',
            },
            {
              id: 'extend',
              label: 'Extend cache',
              sublabel: 'append K, V',
              detail: 'Appends the newly computed key and value pair to the growing cache buffer.',
              tone: 'lavender',
            },
          ],
        },
        widget: 'kv-cache-sim',
        bodyParagraphs: [
          'This improves generation efficiency but consumes memory that grows with sequence length, model layers, and concurrent requests. KV caching is different from caching complete responses, since it accelerates model computation rather than returning old answers.',
        ],
        code: {
          filename: 'kv_memory.py',
          snippet: `from pydantic import BaseModel

class KvSpec(BaseModel):
    layers: int
    kv_heads: int
    head_dim: int
    bytes_per_elem: int = 2  # FP16

def cache_mb_for_seq(spec: KvSpec, seq_len: int) -> float:
    total_bytes = 2 * spec.layers * spec.kv_heads * spec.head_dim * spec.bytes_per_elem * seq_len
    return round(total_bytes / (1024 ** 2), 1)

print(f"KV cache at 4k tokens: {cache_mb_for_seq(KvSpec(layers=32, kv_heads=8, head_dim=128), 4096)} MB")`,
          note: 'The leading factor of 2 stores both Keys and Values across every Transformer layer.',
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-prefill-decode',
      9,
      'What are prefill and decode?',
      'Prefill & Decode',
      'Prefill saturates compute for prompt tokens (TTFT); decode is memory-bandwidth bound (inter-token latency).',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Prefill processes the input prompt and builds the representations and cache required to generate the first token.',
        ],
        table: {
          headers: ['Stage', 'Prefill', 'Decode'],
          rows: [
            ['Input', 'Prompt tokens', 'Next-token steps plus past context'],
            ['Main metric', 'Time to first token', 'Inter-token latency / tokens per second'],
            ['Common bottleneck', 'Long prompt computation', 'Memory bandwidth and KV-cache capacity'],
          ],
        },
        bodyParagraphs: [
          'Long inputs and long outputs create different bottlenecks, so production systems measure both stages separately.',
        ],
        diagram: {
          caption: 'Prefill pays upfront compute for prompt tokens; decode loops sequentially one output token at a time.',
          steps: [
            { id: 'pf', label: 'Prefill', sublabel: 'TTFT metric', detail: 'Processes all prompt tokens in parallel and seeds the KV cache.', tone: 'sky' },
            { id: 'ft', label: 'First token', sublabel: 'handoff point', detail: 'Marks Time to First Token seen by the user.', tone: 'amber' },
            { id: 'dc', label: 'Decode loop', sublabel: 'tokens / sec', detail: 'Generates one token per step, usually bound by memory bandwidth.', tone: 'lavender' },
          ],
        },
      }
    ),
    makeTransformerBlogLesson(
      'genai-blog-attention-complexity',
      10,
      'What is the attention complexity problem?',
      'Attention Complexity',
      'Dense self-attention scales quadratically with sequence length, raising compute and memory pressure on long prompts.',
      {
        sectionLabel: 'Transformers & Inference',
        difficulty: 'Beginner–Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Standard dense self-attention compares each token with many other tokens, producing quadratic attention computation with sequence length. The conventional attention matrix also has quadratic size, although efficient implementations can avoid materializing the entire matrix.',
        ],
        widget: 'attention-complexity',
        callout: {
          kind: 'worked',
          title: 'Scale intuition',
          body: 'Doubling the sequence length from 2,000 to 4,000 roughly quadruples the number of token pairs in dense attention. Efficient kernels reduce materialization and memory traffic; they do not automatically remove quadratic computation.',
        },
        bodyParagraphs: [
          'Long prompts increase computation and memory pressure. Sliding-window attention, sparse attention, optimized kernels, and retrieval-based context selection are among the approaches used to manage these costs.',
        ],
      }
    ),
  ],
};
