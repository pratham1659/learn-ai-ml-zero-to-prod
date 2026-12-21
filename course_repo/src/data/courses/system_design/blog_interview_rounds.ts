import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeInterviewLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'sd-interview-rounds',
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
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const sdInterviewRoundsModule: Module = {
  id: 'sd-interview-rounds',
  order: 2,
  title: 'Real Interview Questions & Design Rounds',
  shortTitle: 'Interview Rounds',
  description:
    '20 reported AI engineer interview questions across 8 sections, coding exercises (Groundedness Scorer, INT8 Quantization), 7B OOM debugging, and 8 System Design rounds.',
  tone: 'amber',
  lessons: [
    makeInterviewLesson(
      'iv-llm-prompting',
      1,
      'LLM Basics, Prompting & Structured JSON Retries',
      'LLM & Prompting Qs',
      'Practice 2-minute spoken answers on KV cache, BERT vs GPT Q/K/V, positional encoding, injection, and JSON pipeline retries.',
      {
        sectionLabel: 'Interview Questions',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: [
          'Candidates are repeatedly tested on why decoder-only Transformers behave differently at inference time and how to keep multi-step structured pipelines fast under strict timeouts.',
        ],
        table: {
          headers: ['Question', 'What a Strong 2-Min Answer Hits'],
          rows: [
            ['KV cache (Netflix)', 'Caches past keys/values per layer to skip recomputation during decode; trades VRAM for latency.'],
            ['Q, K, V in BERT vs GPT (Amazon)', 'BERT uses bidirectional self-attention over all tokens; GPT masks future tokens causally for left-to-right generation.'],
            ['Why sin/cos positional encoding? (Meesho)', 'Smooth bounded signals let relative offsets be expressed as linear rotations; binary jumps harshly between neighbors and wastes bits.'],
            ['System instructions & injection (Google)', 'Role separation guides behavior, but prompts are never a hard security boundary against untrusted input overrides.'],
            ['Multi-step JSON retries (Uber)', 'Validate schema immediately, retry only the failing step with concise error feedback, cap retries, and enforce strict per-step timeouts.'],
          ],
        },
        crossLink: {
          label: 'Interactive Attention Matrix',
          description: 'Toggle causal masking ON/OFF to contrast GPT vs BERT attention live.',
          lessonId: 'genai-blog-self-attention',
        },
      }
    ),
    makeInterviewLesson(
      'iv-rag-freshness',
      2,
      'Embeddings, RAG & Stale Document Detection',
      'RAG & Freshness Qs',
      'Answer RAG vs fine-tuning, detecting outdated answers, and scoping private-data retrieval.',
      {
        sectionLabel: 'Interview Questions',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Retrieval interviews probe whether you understand operational freshness, permissions, and how to debug stale answers before jumping to fine-tuning.',
        ],
        table: {
          headers: ['Question', 'What a Strong 2-Min Answer Hits'],
          rows: [
            ['RAG vs fine-tuning (Infosys)', 'RAG for changing, citable facts; fine-tuning for persistent style, phrasing, or strict repeated formats.'],
            ['Detect stale RAG answers (Amazon)', 'Track document hashes, last-updated metadata, incremental re-indexing, deletion sync, and freshness canary queries.'],
            ['Private-data RAG (OpenAI)', 'Enforce permission filters inside retrieval queries (never system prompts), hybrid search + rerank, citations, and abstention.'],
          ],
        },
        diagram: {
          caption: 'Key freshness loop: hash every source doc so only changed chunks re-embed and deletions propagate immediately.',
          steps: [
            { id: 'h', label: 'Compute doc hash', sublabel: 'detect diffs', detail: 'Compares incoming content hash against stored index metadata.', tone: 'stone' },
            { id: 'r', label: 'Re-embed changed', sublabel: 'incremental', detail: 'Updates only modified chunks instead of rebuilding everything.', tone: 'sky' },
            { id: 'd', label: 'Delete revoked', sublabel: 'first-class sync', detail: 'Removes deleted or permission-revoked chunks immediately.', tone: 'coral' },
            { id: 'c', label: 'Freshness canary', sublabel: 'automated test', detail: 'Runs time-sensitive queries whose answers change after updates.', tone: 'sage' },
          ],
        },
      }
    ),
    makeInterviewLesson(
      'iv-agents-workflows',
      3,
      'Agents, Tool Failures & Long-Running Workflows',
      'Agents & Reliability Qs',
      'Prevent hallucinated tool success, weigh single vs multi-agent tradeoffs, and checkpoint long runs.',
      {
        sectionLabel: 'Interview Questions',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Production agent rounds focus less on demos and more on reliability: preventing false confirmations, limiting orchestration complexity, and surviving timeouts.',
        ],
        table: {
          headers: ['Question', 'What a Strong 2-Min Answer Hits'],
          rows: [
            ['Stop hallucinated tool success (Swiggy)', 'Check explicit status/error fields in typed tool responses, gate confirmation on verified DB IDs, never trust free-text assumptions.'],
            ['Single vs multi-agent (Apple)', 'Start with one agent + clean scoped tools; split only when isolated context/permissions or specialization measurably beats the baseline.'],
            ['Long-running reliable workflow (Anthropic)', 'Persist durable checkpoints, attach idempotency keys to side effects, bound retries/timeouts, and resume from last completed step.'],
          ],
        },
        crossLink: {
          label: 'LangGraph Checkpointers Lab',
          description: 'Watch durable thread state pause, survive restarts, and resume cleanly.',
          lessonId: 'm6-l1-checkpointers',
        },
      }
    ),
    makeInterviewLesson(
      'iv-evals-groundedness',
      4,
      'Evals, LLM-as-a-Judge & Groundedness Scorer (Coding)',
      'Groundedness Scorer',
      'Mitigate hallucinations, calibrate judges, and implement a sentence-level groundedness scorer.',
      {
        sectionLabel: 'Interview Questions · Coding',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: [
          'Evaluation rounds ask both conceptual questions (hallucination mitigation, LLM-as-a-judge calibration) and hands-on scoring logic: split an answer into sentences, score each against the best-supporting context chunk, apply a threshold, and aggregate across a dataset.',
        ],
        widget: 'groundedness-scorer',
        table: {
          headers: ['Question', 'What a Strong 2-Min Answer Hits'],
          rows: [
            ['Deal with hallucinations (Microsoft)', 'Retrieve authorized evidence, require citations, verify tool outcomes, use structured checks, and abstain when support is low.'],
            ['When to use LLM-as-a-judge (Swiggy)', 'Use calibrated rubrics for open-ended nuance after deterministic checks; check ordering/length bias against human labels.'],
          ],
        },
        code: {
          filename: 'groundedness_scorer.py',
          snippet: `from typing import Callable
from pydantic import BaseModel

class SentenceScore(BaseModel):
    sentence: str
    score: float
    supported: bool

class GroundednessReport(BaseModel):
    overall: float
    sentences: list[SentenceScore]

def score_answer(
    answer: str,
    contexts: list[str],
    support_fn: Callable[[str, str], float],
    threshold: float = 0.7,
) -> GroundednessReport:
    parts = [s.strip() for s in answer.split(".") if s.strip()]
    results = [
        SentenceScore(
            sentence=s,
            score=(best := max((support_fn(s, c) for c in contexts), default=0.0)),
            supported=best >= threshold,
        )
        for s in parts
    ]
    overall = sum(r.supported for r in results) / max(1, len(results))
    return GroundednessReport(overall=round(overall, 3), sentences=results)`,
          note: 'For evaluate_dataset, map score_answer across your golden set and report both mean groundedness and failing sentences.',
        },
      }
    ),
    makeInterviewLesson(
      'iv-finetune-oom',
      5,
      'Fine-Tuning Choice & Debugging 7B OOM on 80GB A100',
      '7B OOM Debugging',
      'Decide prompting vs LoRA vs full fine-tuning, and diagnose exactly where GPU memory disappears during training.',
      {
        sectionLabel: 'Interview Questions',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: [
          'A classic debugging question asks why a 7B fine-tune runs out of memory at batch size 4 on an 80 GB A100—and how to shrink weights, gradients, optimizer states, and activations systematically.',
        ],
        widget: 'oom-memory',
        checklist: [
          { label: 'Prompt vs FT vs LoRA (Amazon)', body: 'Prompt first for quick iteration; add LoRA/adapters for low-cost behavioral shifts; reserve full FT for major domain adaptation with ample data.' },
          { label: 'Why FP32 overflows', body: '7B weights (28 GB) + gradients (28 GB) + AdamW FP32 states (56 GB) already blow past 80 GB before activations!' },
          { label: 'Fastest levers', body: 'Switch to BF16, enable LoRA/QLoRA, turn on gradient checkpointing, drop micro-batch to 1 with gradient accumulation, and cap sequence length.' },
        ],
      }
    ),
    makeInterviewLesson(
      'iv-int8-quantization',
      6,
      'Inference Bottlenecks & Signed INT8 Quantization (Coding)',
      'INT8 Quantization',
      'Derive symmetric and asymmetric scale/zero-point from min/max ranges, clip outliers, and dequantize safely.',
      {
        sectionLabel: 'Interview Questions · Coding',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: [
          'Inference interviews test full-stack bottleneck intuition (prefill compute vs decode memory bandwidth, KV cache growth) plus hands-on symmetric vs asymmetric quantization into signed INT8 (−128 to 127).',
        ],
        widget: 'int8-quantization',
        callout: {
          kind: 'warning',
          title: 'Outliers & clipping trade-off',
          body: 'One extreme outlier widens max(|x|) or (max − min), stretching scale s so normal values lose precision into fewer INT8 buckets. Clipping outliers restores resolution for typical weights at the cost of saturating extremes.',
        },
        code: {
          filename: 'int8_quantize.py',
          snippet: `from pydantic import BaseModel

class QuantParams(BaseModel):
    scale: float
    zero_point: int

def quantize_symmetric(x: float, max_abs: float) -> tuple[int, QuantParams]:
    scale = max(max_abs, 1e-8) / 127.0
    q = max(-128, min(127, round(x / scale)))
    return q, QuantParams(scale=scale, zero_point=0)

def quantize_asymmetric(x: float, x_min: float, x_max: float) -> tuple[int, QuantParams]:
    scale = max(x_max - x_min, 1e-8) / 255.0
    zp = round(-128 - x_min / scale)
    q = max(-128, min(127, round(x / scale + zp)))
    return q, QuantParams(scale=scale, zero_point=zp)

def dequantize(q: int, params: QuantParams) -> float:
    return (q - params.zero_point) * params.scale`,
          note: 'Symmetric keeps zero_point = 0 (simpler matmul); asymmetric fits skewed activation ranges more tightly.',
        },
      }
    ),
    makeInterviewLesson(
      'iv-safety-drift',
      7,
      'Diagnosing Agent Metric Drops & Offline/Prod Mismatch',
      'Drift & Metric Drops',
      'Trace sudden regressions systematically across data sources, prompts, context drift, and live user distributions.',
      {
        sectionLabel: 'Interview Questions',
        difficulty: 'Advanced',
        readTime: '2 min read',
        leadParagraphs: [
          'Production debugging rounds test structured triage: isolating whether a drop came from upstream data, tool errors, prompt changes, or offline-vs-production distribution shift.',
        ],
        diagram: {
          caption: 'Slice by cohort, tool, and version before guessing fixes—prioritize highest blast-radius regressions first.',
          steps: [
            { id: 'seg', label: 'Segment the drop', sublabel: 'tenant / tool / ver', detail: 'Check whether regression hits all users or one tool/version.', tone: 'stone' },
            { id: 'trc', label: 'Inspect live traces', sublabel: 'inputs & errors', detail: 'Audit timeouts, stale docs, and changed retrieval rankings.', tone: 'sky' },
            { id: 'drf', label: 'Check parity drift', sublabel: 'offline vs prod', detail: 'Compare prod prompt lengths, casing, noise, and logging vs eval sets.', tone: 'amber' },
            { id: 'fix', label: 'Prioritize & backfill', sublabel: 'add regression test', detail: 'Fix top failure bucket and fold real failing cases into golden evals.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Agent metric drop (Sierra)', body: 'Check recent deploys, tool error rates, retrieval misses, and user feedback logs; rank fixes by affected volume × severity.' },
          { label: 'Offline vs prod mismatch (Databricks)', body: 'Look for distribution shift, missing preprocessing parity, truncated context, prompt template drift, and stale offline labels.' },
        ],
      }
    ),
    makeInterviewLesson(
      'iv-design-rounds',
      8,
      'Enterprise RAG Walkthrough & All 8 Real Design Rounds',
      '8 Design Rounds',
      'Full 90-second Enterprise RAG blueprint (Google/DeepMind) plus summaries for Rounds 02–08.',
      {
        sectionLabel: 'System Design Rounds',
        difficulty: 'Advanced',
        readTime: '4 min read',
        leadParagraphs: [
          'Start every design round with four clarifying questions: which sources, how many users/pages, how fresh answers must be, and whether everyone can access every document.',
        ],
        diagram: {
          caption: 'Enterprise RAG blueprint: enforce permissions inside retrieval, rerank top 30 → 5, cite claims, and log every trace.',
          steps: [
            { id: 'req', label: 'Requirements', sublabel: 'scale / ACL / SLA', detail: 'Clarify sources, freshness, latency target, and tenant access rules.', tone: 'stone' },
            { id: 'ing', label: 'Structure-aware ingest', sublabel: 'tables + hashes', detail: 'Chunk by heading, keep tables intact, store ACL + updated_at metadata.', tone: 'sky' },
            { id: 'ret', label: 'Hybrid + ACL filter', sublabel: 'rerank 30 -> 5', detail: 'Combine BM25 + vector filtered by user identity inside the query.', tone: 'amber' },
            { id: 'gen', label: 'Grounded + eval loop', sublabel: 'cite / abstain', detail: 'Answer with citations, say “I don’t know” when empty, log golden evals.', tone: 'lavender' },
          ],
        },
        callout: {
          kind: 'warning',
          title: 'Red flags to avoid',
          body: 'Jumping straight to fine-tuning on private docs · skipping an eval plan · enforcing access control only inside the system prompt · forgetting to ask about scale, freshness, or users.',
        },
        table: {
          headers: ['Round', 'Prompt Summary', 'Core Focus'],
          rows: [
            ['01 · Google/DeepMind', 'Enterprise RAG over internal docs', 'ACL in query, hybrid+rerank, golden set, hash re-indexing'],
            ['02 · Microsoft', 'Production LLM eval & improvement loop', 'Continuous regression suite across prompt, model, and retrieval edits'],
            ['03 · Scale AI', 'Claims extraction from emails & PDFs', 'Retrieval-assisted field extraction, token caps, structured decision'],
            ['04 · Salesforce', 'Multi-source support agent', 'Combining tickets, CRM records, docs & transcripts + success metrics'],
            ['05 · Swiggy', 'Evaluate if an agent works correctly', 'Trajectory evals, tool accuracy, task completion & failure tests'],
            ['06 · OpenAI', 'Diagnose high inference latency', 'Full-stack profiling, prefill vs decode, batching & caching'],
            ['07 · Meta', 'Prevent private code leakage in coding agents', 'Secret scanning, tool scoping, sandboxing, egress rules & audit logs'],
            ['08 · OpenAI', 'Adapt GenAI model to a specific domain', 'Mixing prompting, RAG, and PEFT/SFT based on gap diagnosis'],
          ],
        },
      }
    ),
  ],
};
