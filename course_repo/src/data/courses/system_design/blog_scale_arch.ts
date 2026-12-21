import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeScaleLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'sd-scale-arch',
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
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const sdScaleArchModule: Module = {
  id: 'sd-scale-arch',
  order: 3,
  title: 'Scaling & Reliability Architecture',
  shortTitle: 'Scale & Architecture',
  description: 'Caching layers, queues, async workers, vector DB scaling, multi-tenancy, cost vs latency tradeoffs, graceful degradation, and build vs buy.',
  tone: 'sky',
  lessons: [
    makeScaleLesson('sd-caching-layers', 1, 'How do caching layers work in AI systems?', 'Caching Layers', 'Stack prompt-prefix, embedding, retrieval, and response caches to cut latency and repeated LLM spend.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Like keeping frequently read runbooks on your desk instead of walking to the archive every hour, layered caching serves repeated work before touching expensive GPU inference.'],
      diagram: {
        caption: 'Check the cheapest, most deterministic cache layer first before invoking an LLM.',
        steps: [
          { id: 'resp', label: 'Response cache', sublabel: 'exact / semantic', detail: 'Returns completed outputs for identical scoped requests.', tone: 'sage' },
          { id: 'ret', label: 'Retrieval cache', sublabel: 'query -> chunks', detail: 'Skips duplicate vector/BM25 lookups on hot policy queries.', tone: 'sky' },
          { id: 'emb', label: 'Embedding cache', sublabel: 'text hash -> vec', detail: 'Avoids re-embedding unchanged document chunks during ingest.', tone: 'amber' },
          { id: 'kv', label: 'Prompt / KV cache', sublabel: 'shared prefix', detail: 'Reuses provider-side prefill computation for long system prompts.', tone: 'lavender' },
        ],
      },
      bodyParagraphs: ['Always include tenant ID, model version, and index version in cache keys so stale or cross-tenant responses can never leak.'],
    }),
    makeScaleLesson('sd-queues', 2, 'Why use queues in AI pipelines?', 'Queues', 'Buffer bursty ingestion, eval runs, and long agent tasks so traffic spikes never crash downstream APIs.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['A queue works like a CI build line: developers push jobs instantly while a bounded pool of workers drains them at a steady pace without overloading GPUs or rate-limited LLM APIs.'],
      diagram: {
        caption: 'Decouple request intake from slow document parsing, embedding, or multi-step agent execution.',
        steps: [
          { id: 'prod', label: 'API Producer', sublabel: '202 Accepted', detail: 'Validates payload and enqueues a job ID in milliseconds.', tone: 'stone' },
          { id: 'q', label: 'Durable Queue', sublabel: 'backpressure', detail: 'Absorbs bursts and persists tasks across worker restarts.', tone: 'amber' },
          { id: 'wrk', label: 'Worker Pool', sublabel: 'rate-limited', detail: 'Processes jobs concurrently with retry/backoff policies.', tone: 'sky' },
          { id: 'dlq', label: 'Dead-Letter Queue', sublabel: 'poison jobs', detail: 'Isolates repeatedly failing jobs for inspection and replay.', tone: 'coral' },
        ],
      },
      checklist: [
        { label: 'When to use', body: 'PDF ingestion, batch embeddings, offline evals, and webhook-driven agents.' },
        { label: 'Key safety rule', body: 'Make queue consumers idempotent so redelivered messages never duplicate writes.' },
      ],
    }),
    makeScaleLesson('sd-async-processing', 3, 'How does async processing speed up AI backends?', 'Async Processing', 'Overlap I/O-bound LLM calls, vector lookups, and tool fetches instead of blocking threads sequentially.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Think of a CI pipeline running lint, unit tests, and security scans at the same time instead of waiting for each to finish before starting the next.'],
      table: {
        headers: ['Pattern', 'Behavior', 'Best Fit'],
        rows: [
          ['Sync sequential', 'Blocks thread per HTTP call', 'Simple 1-step requests with low concurrency'],
          ['Async concurrent', 'Overlaps waiting I/O with event loop', 'Parallel retrieval, fan-out tool calls, SSE streaming'],
          ['Background job', 'Returns job ID, notifies on finish', 'Multi-minute ingestion or deep research reports'],
        ],
      },
      bodyParagraphs: ['Never call blocking HTTP clients or time.sleep inside async coroutines—one blocking call stalls the entire event loop.'],
    }),
    makeScaleLesson('sd-vector-db-scaling', 4, 'How do you scale a vector database?', 'Vector DB Scaling', 'Combine sharding, replicas, quantization, and pre-filtering to keep recall and p99 latency healthy at millions of vectors.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['HNSW graphs live mostly in RAM for speed. As embeddings grow from thousands to tens of millions, memory and tail latency become the primary scaling bottlenecks.'],
      diagram: {
        caption: 'Shrink memory per vector first before adding shards—it keeps cross-node fan-out latency lower.',
        steps: [
          { id: 'qnt', label: 'Vector quantization', sublabel: 'FP32 -> INT8 / PQ', detail: 'Cuts RAM footprint 2–8× with minor measurable recall tradeoff.', tone: 'sky' },
          { id: 'shd', label: 'Sharding', sublabel: 'by tenant / hash', detail: 'Splits index horizontally across nodes so each shard stays fast.', tone: 'amber' },
          { id: 'rep', label: 'Read replicas', sublabel: 'higher QPS', detail: 'Scales concurrent queries independently of write/ingest traffic.', tone: 'sage' },
          { id: 'flt', label: 'Metadata routing', sublabel: 'skip cold shards', detail: 'Queries only shards matching tenant or active version filters.', tone: 'lavender' },
        ],
      },
      checklist: [
        { label: 'Hot vs cold data', body: 'Archive stale document versions out of the primary RAM index.' },
        { label: 'Measure always', body: 'Track recall@K alongside p95/p99 query latency after every index change.' },
      ],
    }),
    makeScaleLesson('sd-multi-tenancy', 5, 'How do you architect multi-tenant AI systems?', 'Multi-Tenancy', 'Isolate customer data, quotas, caches, and traces cleanly—choosing shared, namespace, or dedicated tiers.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Multi-tenancy lets many organizations share one AI platform while preventing any tenant from seeing another tenant’s documents, embeddings, or rate-limit budget.'],
      table: {
        headers: ['Isolation Tier', 'How It Works', 'Trade-off'],
        rows: [
          ['Shared + filter', 'One index with mandatory tenant_id filter', 'Lowest cost; requires strict query enforcement'],
          ['Namespace / collection', 'Logical partition per tenant', 'Cleaner deletes & noisy-neighbor control'],
          ['Dedicated cluster', 'Isolated DB, keys, and VPC', 'Highest compliance & cost for enterprise tiers'],
        ],
      },
      bodyParagraphs: ['Apply tenant isolation uniformly across vector indexes, response caches, conversation logs, object storage, and per-tenant token quotas.'],
    }),
    makeScaleLesson('sd-cost-vs-latency', 6, 'How do you balance cost vs latency tradeoffs?', 'Cost vs Latency', 'Match fast small models, caching, and streaming to interactive UX while reserving heavy reasoning for complex steps.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Like choosing between a regional cache hit, a microservice call, and a full batch warehouse query, every AI endpoint sits on a triangle of quality, latency, and token cost.'],
      diagram: {
        caption: 'Optimize perceived latency (streaming + routing) and real cost (caching + shorter prompts) together.',
        steps: [
          { id: 'rt', label: 'Tiered routing', sublabel: 'small vs large LLM', detail: 'Handles simple classification/extraction on fast low-cost models.', tone: 'sage' },
          { id: 'st', label: 'Stream tokens', sublabel: 'lower TTFT feel', detail: 'Displays output immediately while long generation finishes.', tone: 'sky' },
          { id: 'cm', label: 'Trim context', sublabel: 'rerank top-K', detail: 'Drops redundant chunks to cut both input cost and prefill delay.', tone: 'amber' },
          { id: 'ev', label: 'Verify SLA', sublabel: 'quality floor', detail: 'Ensure cost savings never push accuracy below task thresholds.', tone: 'lavender' },
        ],
      },
    }),
    makeScaleLesson('sd-graceful-degradation', 7, 'How do you design graceful degradation for AI features?', 'Graceful Degradation', 'Keep the product useful when an LLM, reranker, or tool goes slow or offline.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['If a CDN image optimizer fails, a webpage still loads the original asset. AI apps should degrade smoothly instead of showing a blank 500 error whenever a model provider hiccups.'],
      diagram: {
        caption: 'Step down cleanly through fallback tiers when latency budgets or circuit breakers trip.',
        steps: [
          { id: 'pri', label: 'Primary path', sublabel: 'hybrid + LLM', detail: 'Full reranked RAG answer with citations under normal load.', tone: 'sage' },
          { id: 'alt', label: 'Fallback model', sublabel: 'faster / backup', detail: 'Switches to a privacy-approved smaller or secondary provider.', tone: 'sky' },
          { id: 'src', label: 'Search-only mode', sublabel: 'no LLM needed', detail: 'Returns top matching source passages directly to the user.', tone: 'amber' },
          { id: 'hum', label: 'Clear message', sublabel: 'retry or escalate', detail: 'Honest status notice plus option to reach support or retry.', tone: 'coral' },
        ],
      },
    }),
    makeScaleLesson('sd-build-vs-buy', 8, 'When should you build vs buy AI infrastructure?', 'Build vs Buy', 'Buy commodity plumbing early; build custom pipelines only where domain accuracy or unit economics create a real moat.', {
      sectionLabel: 'Scale & Architecture',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Most teams ship faster by buying managed vector stores, observability, and API inference initially—then selectively bringing high-volume, stable components in-house once usage justifies ops overhead.'],
      table: {
        headers: ['Dimension', 'Prefer Buying (API / Managed)', 'Prefer Building (Self-Hosted / Custom)'],
        rows: [
          ['Time to ship', 'Days to first reliable version', 'Weeks for infra, scaling, and on-call'],
          ['Traffic scale', 'Variable or early-stage volume', 'High steady volume where GPU utilization pays off'],
          ['Compliance', 'Vendor meets policy/BAA/SOC2', 'Strict air-gapped or sovereign data rules'],
          ['Differentiation', 'Standard plumbing (logging, auth)', 'Core proprietary retrieval or custom eval logic'],
        ],
      },
    }),
  ],
};
