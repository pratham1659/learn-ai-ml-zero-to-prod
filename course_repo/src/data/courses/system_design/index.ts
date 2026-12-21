import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { sdInterviewRoundsModule } from './blog_interview_rounds';
import { sdScaleArchModule } from './blog_scale_arch';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeSdLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'sd-production-genai',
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

export const SYSTEM_DESIGN_MODULES: Module[] = [
  {
    id: 'sd-production-genai',
    order: 1,
    title: 'Production GenAI & System Design',
    shortTitle: 'Production GenAI',
    description:
      'Enterprise assistants, debugging wrong RAG answers, cost reduction, quantization, batching, caching, freshness, monitoring, fallbacks, customer support agents, and the Interview Playbook.',
    tone: 'coral',
    lessons: [
      makeSdLesson(
        'sd-enterprise-assistant',
        1,
        'How would you design an enterprise knowledge assistant?',
        'Enterprise Assistant',
        'Combine versioned ingestion, permission-aware hybrid retrieval, citations, monitoring, and evidence fallbacks.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Build an ingestion service that parses and versions documents, stores metadata, and creates an appropriate search index. Authenticate users and enforce document-level permissions during retrieval.',
          ],
          diagram: {
            caption: 'Offline and online paths share the authorized index. Add monitoring, deletion propagation, access control and evaluation around both.',
            steps: [
              { id: 'ing', label: 'Versioned ingestion', sublabel: 'parse + ACLs', detail: 'Extracts structure, attaches permissions, and tracks deletions.', tone: 'stone' },
              { id: 'idx', label: 'Authorized index', sublabel: 'hybrid search', detail: 'Serves BM25 + vector retrieval strictly filtered by identity.', tone: 'sky' },
              { id: 'gen', label: 'Rerank + cite', sublabel: 'abstention rule', detail: 'Generates grounded answers with citations or clean fallback.', tone: 'amber' },
              { id: 'ops', label: 'Eval & monitoring', sublabel: 'feedback loop', detail: 'Tracks quality, freshness, latency, cost, and revocation.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Use hybrid retrieval and reranking where evaluation demonstrates value, then generate answers with source references. Add monitoring, deletion propagation, feedback, and a fallback for missing evidence. Design the pipeline around representative enterprise questions rather than starting with unnecessary agent complexity.',
          ],
        }
      ),
      makeSdLesson(
        'sd-debug-wrong-rag',
        2,
        'Your RAG system retrieves relevant documents but gives wrong answers. What do you investigate?',
        'Debugging RAG Errors',
        'Isolate retrieval passages, context order/truncation, and generation step by step before changing prompts.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Inspect whether the retrieved passages actually contain sufficient evidence, whether reranking or context truncation removes important details, and whether contradictory documents are present.',
          ],
          diagram: {
            caption: 'Swap in a manually curated ideal context to cleanly separate retrieval failures from generator failures.',
            steps: [
              { id: 's1', label: '1. Retrieval', sublabel: 'exact passages', detail: 'Inspect returned chunk text—never rely on document titles alone.', tone: 'stone' },
              { id: 's2', label: '2. Context', sublabel: 'order & truncation', detail: 'Check reranker drops, token cutoffs, and stale contradictions.', tone: 'amber' },
              { id: 's3', label: '3. Generation', sublabel: 'oracle context test', detail: 'Test with ideal passages to confirm whether the model still errs.', tone: 'sky' },
              { id: 's4', label: '4. Fix & re-eval', sublabel: 'rerun suite', detail: 'Patch the failing layer and re-benchmark the full golden set.', tone: 'sage' },
            ],
          },
          checklist: [
            { label: 'Step 1 · Retrieval', body: 'Check exact passages available, not merely document titles.' },
            { label: 'Step 2 · Context', body: 'Inspect reranker order, truncation and stale contradictions.' },
            { label: 'Step 3 · Generation', body: 'Try a manually curated ideal context to isolate the failure.' },
            { label: 'Step 4 · Fix', body: 'Improve the failing component, then rerun the evaluation set.' },
          ],
        }
      ),
      makeSdLesson(
        'sd-reduce-api-costs',
        3,
        'How would you reduce LLM API costs?',
        'Reducing API Costs',
        'Profile tokens and call volume by feature first, then trim inputs, route simple tasks, cache, and re-verify quality.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Measure token use and request volume by feature before optimizing.',
          ],
          checklist: [
            { label: 'Measure', body: 'Identify expensive features by request count, token usage and model cost.' },
            { label: 'Optimize input', body: 'Trim duplicated evidence and irrelevant chat history.' },
            { label: 'Optimize calls', body: 'Route simpler tasks, cache compatible results and avoid unnecessary agent steps.' },
            { label: 'Verify', body: 'Measure quality and latency after every change.' },
          ],
        }
      ),
      makeSdLesson(
        'sd-quantization',
        4,
        'What is model quantization?',
        'Model Quantization',
        'Store weights or activations in lower-precision formats to cut memory footprint—always benchmark speed and quality.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '3 min read',
          leadParagraphs: [
            'Quantization represents model weights or activations using lower-precision numerical formats, reducing memory requirements and potentially improving inference efficiency.',
          ],
          widget: 'quantization-memory',
          table: {
            headers: ['Precision', 'Potential benefit', 'Trade-off'],
            rows: [
              ['16-bit floating point', 'High numerical fidelity relative to lower bit formats', 'Higher weight memory'],
              ['8-bit quantized weights', 'Lower memory for weights', 'Kernel and quality depend on implementation'],
              ['4-bit quantized weights', 'Further memory reduction', 'Greater potential accuracy loss and conversion overhead'],
            ],
          },
          bodyParagraphs: [
            'Benchmark both response quality and real throughput rather than assuming lower precision always runs faster.',
          ],
        }
      ),
      makeSdLesson(
        'sd-inference-batching',
        5,
        'What is inference batching?',
        'Inference Batching',
        'Group concurrent requests onto shared GPU compute—static before execution vs continuous during decoding.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Inference batching processes multiple requests together to use available accelerator resources more efficiently.',
          ],
          table: {
            headers: ['Aspect', 'Static batching', 'Continuous batching'],
            rows: [
              ['Grouping', 'Requests grouped before execution', 'Sequences added/removed during generation'],
              ['Utilization', 'May wait on long sequences', 'Can reuse freed capacity dynamically'],
              ['Challenge', 'Queue and padding overhead', 'Scheduler and KV-cache management'],
            ],
          },
          bodyParagraphs: [
            'The best strategy depends on traffic patterns and serving hardware.',
          ],
        }
      ),
      makeSdLesson(
        'sd-response-caching',
        6,
        'What is LLM response caching?',
        'Response Caching',
        'Reuse completed outputs for equivalent requests—carefully scoping exact keys, semantic risk, and TTLs.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Response caching stores completed model outputs so equivalent future requests can reuse them without invoking the model again.',
          ],
          table: {
            headers: ['Aspect', 'Exact response cache', 'Semantic response cache'],
            rows: [
              ['Matching', 'Same normalized key plus scope/version', 'Similarity between inputs'],
              ['Advantage', 'Predictable reuse', 'Can reuse paraphrased requests'],
              ['Risk', 'Stale outputs if versions omitted', 'False matches and wrong personalized responses'],
            ],
          },
          bodyParagraphs: [
            'Semantic matches can be incorrect, and personalized or time-sensitive answers may become stale, so expiration and eligibility policies are essential.',
          ],
        }
      ),
      makeSdLesson(
        'sd-updated-docs-rag',
        7,
        'How would you handle frequently updated documents in RAG?',
        'Index Freshness & Updates',
        'Track source IDs, versions, and timestamps; re-embed changed chunks and treat deletion/revocation as first-class.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Maintain source IDs, document versions, and update timestamps, and detect changes during ingestion. Reprocess affected chunks, compute new embeddings when content changes, and remove or deactivate obsolete chunks.',
          ],
          diagram: {
            caption: 'Treat deletion and permission revocation as first-class events. Test questions whose answers change when documents update.',
            steps: [
              { id: 'det', label: 'Detect source change', sublabel: 'hash / timestamp', detail: 'Spots added, edited, deleted, or revoked documents.', tone: 'stone' },
              { id: 're', label: 'Rechunk + re-embed', sublabel: 'affected text only', detail: 'Avoids expensive full-corpus rebuilds on minor edits.', tone: 'sky' },
              { id: 'ver', label: 'Update index version', sublabel: 'atomic swap', detail: 'Prevents mixing incompatible old and new document states.', tone: 'amber' },
              { id: 'del', label: 'Remove stale chunks', sublabel: 'revoke ACLs', detail: 'Deletes obsolete vectors promptly so answers stay accurate.', tone: 'coral' },
            ],
          },
          bodyParagraphs: [
            'Use consistent index updates or version-aware retrieval to avoid mixing incompatible document states. Propagate deletions and permission changes promptly. Test freshness using questions whose correct answers change over time, not just static benchmark queries.',
          ],
        }
      ),
      makeSdLesson(
        'sd-production-monitoring',
        8,
        'How would you monitor an LLM application in production?',
        'Production Monitoring',
        'Track TTFT, latency, token spend by feature, sampled answer quality, and exact model/prompt/index versions.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Track operational metrics such as request success, queue time, time to first token, total latency, token consumption, and cost.',
          ],
          checklist: [
            { label: 'Performance', body: 'Measure time to first token, latency, throughput and errors.' },
            { label: 'Cost', body: 'Track input/output tokens and spend by feature.' },
            { label: 'Quality', body: 'Sample grounded answers, retrieval misses and tool outcomes.' },
            { label: 'Traceability', body: 'Record versions of models, prompts and indexes without logging sensitive data unnecessarily.' },
          ],
        }
      ),
      makeSdLesson(
        'sd-fallbacks-rate-limits',
        9,
        'How would you implement model fallback and rate-limit handling?',
        'Fallbacks & Rate Limits',
        'Combine bounded retries with backoff/jitter, circuit breakers, privacy-safe fallbacks, and model attribution.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Use bounded retries with backoff and jitter for transient errors and provider rate limits, respecting any retry guidance. Add circuit breakers and request queues to avoid overwhelming unhealthy services.',
          ],
          diagram: {
            caption: 'Respect rate limit guidance and circuit breakers. Never silently send sensitive data to a fallback service that violates the privacy policy.',
            steps: [
              { id: 'err', label: 'Provider error', sublabel: '429 / 5xx / timeout', detail: 'Captures error status and Retry-After guidance.', tone: 'coral' },
              { id: 'cls', label: 'Classify failure', sublabel: 'retryable?', detail: 'Distinguishes transient rate limits from permanent bad requests.', tone: 'amber' },
              { id: 'fb', label: 'Backoff or fallback', sublabel: 'privacy compatible', detail: 'Uses jittered retry, circuit breaker, or approved backup model.', tone: 'sky' },
              { id: 'ret', label: 'Return result / error', sublabel: 'record model ID', detail: 'Surfaces partial failures honestly and logs which model served.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Route to an alternative model only when it meets the required quality, capability, privacy, and output-format constraints. Make partial failures visible to users when necessary, and record which model actually served the request for evaluation and debugging.',
          ],
        }
      ),
      makeSdLesson(
        'sd-customer-support-agent',
        10,
        'How would you design a production agent for customer support?',
        'Customer Support Agent',
        'Pair deterministic workflows for predictable lookups with least-privilege tools, confirmations, checkpoints, and escalation.',
        {
          sectionLabel: 'Production GenAI',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Start with clear task boundaries, such as retrieving policies, checking authenticated order status, and preparing support requests. Use deterministic workflows for predictable operations and model-assisted routing for ambiguous questions.',
          ],
          diagram: {
            caption: 'Add authenticated identity, state checkpoints, safe tool retries, audit logs, and human escalation for unresolved cases.',
            steps: [
              { id: 'ro', label: 'Read-only request', sublabel: 'lookup order/policy', detail: 'Runs deterministic policy search or authenticated status lookup.', tone: 'sage' },
              { id: 'sc', label: 'Sensitive change', sublabel: 'refund / cancel', detail: 'Requires backend validation, idempotency key, and confirmation.', tone: 'amber' },
              { id: 'ex', label: 'Validate + execute', sublabel: 'audit logged', detail: 'Persists checkpoint and executes least-privilege backend tool.', tone: 'sky' },
              { id: 'esc', label: 'Human escalation', sublabel: 'unresolved / risky', detail: 'Transfers clean scoped handoff payload to live support.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Expose least-privilege tools, require confirmation for sensitive changes, and enforce idempotency and validation in backend services. Maintain execution state, evaluate common and adversarial cases, and escalate unresolved or high-risk requests to human support.',
          ],
        }
      ),
      makeSdLesson(
        'sd-interview-playbook',
        11,
        'How to structure a strong GenAI system design answer',
        'Design Answer Playbook',
        'Open with requirements, connect architecture components, explain trade-offs, plan failure handling, and close with evals.',
        {
          sectionLabel: 'Interview Playbook',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'For scenario questions, begin with requirements and show how components connect. Then explain why your choices are appropriate and what happens when the system fails.',
          ],
          table: {
            headers: ['Discuss', 'What a strong answer includes'],
            rows: [
              ['Requirements', 'Users, data sources, accuracy target, access restrictions and response-time budget.'],
              ['Architecture', 'Data ingestion, retrieval or tools, model, validation and output.'],
              ['Trade-offs', 'Why choose a particular model, chunking method, retrieval strategy or agent workflow?'],
              ['Failure handling', 'Missing evidence, timeouts, duplicate side effects, budget exhaustion and safe fallbacks.'],
              ['Evaluation', 'Retrieval quality, grounded answers, task success, latency and cost.'],
            ],
          },
          checklist: [
            { label: 'Trap 1 · RAG is not fine-tuning', body: 'External evidence changes without updating model weights.' },
            { label: 'Trap 2 · Agents are not automatically better', body: 'A deterministic workflow can be more reliable for a fixed process.' },
            { label: 'Trap 3 · A valid JSON response is not a valid action', body: 'The backend must enforce business rules, permissions and idempotency.' },
          ],
        }
      ),
    ],
  },
  sdInterviewRoundsModule,
  sdScaleArchModule,
];
