import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeCtxLesson(
  moduleId: string,
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId,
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

export const genaiContextEngineeringModule: Module = {
  id: 'genai-context-engineering',
  order: 12,
  title: 'Context Engineering',
  shortTitle: 'Context Engineering',
  description: 'Manage context rot, long-context failures, sliding windows, scratchpads, tool-result trimming, sub-agent isolation, and retrieval vs stuffing.',
  tone: 'amber',
  lessons: [
    makeCtxLesson('genai-context-engineering', 'ctx-rot', 1, 'What is context rot?', 'Context Rot', 'Gradual drop in accuracy as irrelevant logs, stale messages, and noisy tool outputs pile up in the window.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Context rot is the gradual drop in model accuracy as irrelevant logs, stale messages, and noisy tool outputs pile up inside the context window.',
      leadParagraphs: ['Like a developer terminal buried under 500 lines of old stack traces, stuffing extra unrelated tokens dilutes attention and makes LLMs miss key rules.'],
      diagram: {
        caption: 'More context only helps when signal grows faster than noise.',
        steps: [
          { id: 's1', label: 'Clean window', sublabel: 'high SNR', detail: 'Crisp rules + focused evidence yield accurate answers.', tone: 'sage' },
          { id: 's2', label: 'Accumulate noise', sublabel: 'stale turns / JSON', detail: 'Old tool dumps and outdated instructions remain in history.', tone: 'amber' },
          { id: 's3', label: 'Context rot', sublabel: 'ignored rules', detail: 'Model misses constraints, repeats mistakes, or mixes versions.', tone: 'coral' },
        ],
      },
      checklist: [
        { label: 'Mitigation', body: 'Prune resolved turns, summarize history, and trim verbose tool payloads.' },
        { label: 'Measurement', body: 'Track accuracy as conversation length grows—not just on turn 1.' },
      ],
    }),
    makeCtxLesson('genai-context-engineering', 'ctx-long-failures', 2, 'Why do long-context prompts fail?', 'Long-Context Failures', 'Distractors, conflicting versions, lost-in-the-middle recall dips, and rising cost/latency hurt giant prompts.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Long-context failure occurs when distractors, conflicting versions, or middle-position recall dips cause an LLM to overlook facts even when they fit inside the window.',
      leadParagraphs: ['A 128k window describes maximum capacity—not guaranteed comprehension across every buried sentence.'],
      table: {
        headers: ['Failure Mode', 'What Happens', 'Fix'],
        rows: [
          ['Distractor dilution', 'Similar irrelevant docs pull attention away', 'Rerank and drop low-score chunks'],
          ['Conflicting versions', 'Old & new policies appear together', 'Filter by active version before prompting'],
          ['Middle drop-off', 'Key fact buried mid-prompt gets skipped', 'Place top evidence near start or end'],
          ['Latency/cost blowup', 'Prefill O(n²) slows TTFT and spikes spend', 'Retrieve focused passages instead of stuffing'],
        ],
      },
    }),
    makeCtxLesson('genai-context-engineering', 'ctx-sliding-windows', 3, 'How do sliding windows manage chat context?', 'Sliding Windows', 'Retain the pinned system policy plus the most recent N turns so prompt size stays strictly bounded.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'A sliding window keeps pinned system instructions plus only the most recent N conversation turns so total prompt size stays strictly bounded.',
      leadParagraphs: ['Think of `tail -n 20` on a live log file: you always keep the latest activity in view while letting older lines scroll out of the active buffer.'],
      diagram: {
        caption: 'Always pin critical system instructions outside the sliding window so they never get evicted.',
        steps: [
          { id: 'pin', label: 'Pinned policy', sublabel: 'never drops', detail: 'Core instructions, schemas, and user auth constraints.', tone: 'sage' },
          { id: 'old', label: 'Evicted turns', sublabel: 'older history', detail: 'Stored in DB or condensed into a compact summary if needed.', tone: 'stone' },
          { id: 'win', label: 'Recent N turns', sublabel: 'exact verbatim', detail: 'Last few messages stay intact for natural follow-up context.', tone: 'sky' },
        ],
      },
    }),
    makeCtxLesson('genai-context-engineering', 'ctx-scratchpads', 4, 'What are scratchpads and structured notes in agents?', 'Scratchpads & Notes', 'Persist compact working facts outside the raw message trace so long tasks stay focused.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Scratchpads and structured notes persist compact verified facts, IDs, and decisions outside raw chat history so long-running tasks stay focused.',
      leadParagraphs: ['Instead of forcing an agent to re-read 40 raw search responses every turn, let it jot verified facts, open questions, and decisions into a tiny structured notepad.'],
      diagram: {
        caption: 'Separate durable structured notes from noisy raw tool traces.',
        steps: [
          { id: 'raw', label: 'Verbose tool output', sublabel: 'raw API dump', detail: 'Contains hundreds of fields irrelevant to the final decision.', tone: 'stone' },
          { id: 'note', label: 'Compact scratchpad', sublabel: 'verified facts', detail: 'Records key IDs, findings, and remaining checklist items.', tone: 'amber' },
          { id: 'ctx', label: 'Next turn prompt', sublabel: 'clean & tiny', detail: 'Feeds only the compact notes + next action forward.', tone: 'sage' },
        ],
      },
    }),
    makeCtxLesson('genai-context-engineering', 'ctx-tool-trimming', 5, 'Why trim tool results before feeding them back?', 'Tool Result Trimming', 'Strip unused JSON fields, HTML boilerplate, and duplicate rows so one API call doesn’t consume the whole budget.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Tool result trimming strips unused JSON fields, HTML boilerplate, and duplicate rows before feeding API outputs back into the prompt.',
      leadParagraphs: ['If an agent only needs `status` and `updated_at` from a 200-field order payload, projecting only those two fields cuts tokens by 95% and prevents distraction.'],
      checklist: [
        { label: 'Project fields', body: 'Return only task-relevant columns/keys from backend tools.' },
        { label: 'Paginate / cap', body: 'Limit list results (e.g. top 10 rows) and return total count + cursor.' },
        { label: 'Summarize blobs', body: 'Save full raw output to storage with a handle/ID if follow-up inspection is needed.' },
      ],
    }),
    makeCtxLesson('genai-context-engineering', 'ctx-subagent-isolation', 6, 'How does sub-agent context isolation help?', 'Sub-Agent Isolation', 'Run noisy exploration inside a separate worker window and return only a crisp summary to the main agent.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Advanced',
      readTime: '2 min read',
      definition: 'Sub-agent context isolation runs noisy exploration inside a separate disposable worker window and returns only a concise verified summary to the main agent.',
      leadParagraphs: ['When one engineer searches 20 log files and posts a 3-line root-cause summary in Slack, the whole team avoids wading through raw logs. Sub-agent isolation gives LLMs the same hygiene.'],
      diagram: {
        caption: 'Noisy intermediate searches stay trapped inside the worker’s disposable context window.',
        steps: [
          { id: 'main', label: 'Main coordinator', sublabel: 'clean context', detail: 'Delegates one bounded question without dumping unrelated history.', tone: 'stone' },
          { id: 'sub', label: 'Sub-agent sandbox', sublabel: 'noisy tool calls', detail: 'Reads multiple pages, runs searches, and filters dead ends.', tone: 'amber' },
          { id: 'ret', label: 'Compact return', sublabel: 'summary + refs', detail: 'Sends back only verified findings and citation IDs.', tone: 'sage' },
        ],
      },
    }),
    makeCtxLesson('genai-context-engineering', 'ctx-retrieval-vs-stuffing', 7, 'When should you retrieve vs stuff full context?', 'Retrieval vs Stuffing', 'Stuff small stable docs that benefit from prefix caching; retrieve once corpora grow large, changing, or multi-tenant.', {
      sectionLabel: 'Context Engineering',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Context stuffing sends the full document directly in the prompt, whereas retrieval (RAG) selects only the top matching chunks when corpora are large, changing, or multi-tenant.',
      leadParagraphs: ['You don’t need a vector database for a 10-page README, and you can’t stuff 50,000 support tickets into one prompt.'],
      table: {
        headers: ['Factor', 'Context Stuffing', 'RAG Retrieval'],
        rows: [
          ['Corpus size', 'Small & bounded (fits easily)', 'Large or fast-growing corpus'],
          ['Freshness & ACLs', 'Single static doc set', 'Frequent edits & per-user permissions'],
          ['Latency & cost', 'Cheap only with prefix cache hits', 'Low per-request tokens via top-K selection'],
          ['Setup complexity', 'Minimal (zero index)', 'Requires ingestion, chunking & evals'],
        ],
      },
    }),
  ],
};

export const genaiScaleStructuredModule: Module = {
  id: 'genai-scale-structured',
  order: 13,
  title: 'LLM Scale, Structured IO & Parsing',
  shortTitle: 'Scale & Structured IO',
  description: 'Embeddings vs logits, Mixture of Experts (MoE), scaling laws, JSON schema & constrained decoding, parallel tool calls, validation retries, and PDF/table parsing.',
  tone: 'lavender',
  lessons: [
    makeCtxLesson('genai-scale-structured', 'llm-emb-vs-logits', 1, 'How do embeddings differ from logits?', 'Embeddings vs Logits', 'Embeddings represent dense semantic meaning; logits are raw unnormalized vocabulary scores right before softmax.', {
      sectionLabel: 'LLM Scale & Structured IO',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Embeddings are dense semantic vectors representing meaning inside the model, whereas logits are raw unnormalized scores for every vocabulary token before softmax.',
      leadParagraphs: ['Embeddings live inside the model (and vector search) as compact meaning vectors; logits appear at the very end as one raw score per vocabulary token before softmax turns them into probabilities.'],
      table: {
        headers: ['Property', 'Embeddings', 'Logits'],
        rows: [
          ['Location', 'Input / hidden layers (or encoder output)', 'Final linear projection head'],
          ['Size', 'Model hidden dim (e.g. 768–4096)', 'Full vocabulary size (e.g. 50k–128k)'],
          ['Use case', 'Internal representation & similarity search', 'Next-token probabilities via softmax'],
        ],
      },
    }),
    makeCtxLesson('genai-scale-structured', 'llm-moe', 2, 'How does Mixture of Experts (MoE) work?', 'Mixture of Experts (MoE)', 'Route each token to only a few active expert FFNs—keeping inference compute small while total capacity stays huge.', {
      sectionLabel: 'LLM Scale & Structured IO',
      difficulty: 'Advanced',
      readTime: '2 min read',
      definition: 'Mixture of Experts (MoE) is a sparse neural architecture that routes each token to only a small subset of active expert feed-forward networks.',
      leadParagraphs: ['Think of a cloud cluster where an API gateway forwards each request to the 2 most relevant specialist microservices instead of waking every service on every call.'],
      diagram: {
        caption: 'Total parameters set VRAM footprint; active parameters per token drive inference speed.',
        steps: [
          { id: 'tok', label: 'Token hidden state', sublabel: 'after attention', detail: 'Enters the MoE routing gate independently per token.', tone: 'stone' },
          { id: 'gate', label: 'Router gate', sublabel: 'select top-2', detail: 'Scores all experts and picks only a sparse subset (e.g. 2 of 8).', tone: 'amber' },
          { id: 'exp', label: 'Active expert FFNs', sublabel: 'sparse compute', detail: 'Only selected experts run forward passes for this token.', tone: 'sky' },
          { id: 'sum', label: 'Weighted combine', sublabel: 'layer output', detail: 'Blends active expert outputs using router weights.', tone: 'lavender' },
        ],
      },
      bodyParagraphs: ['MoE lowers FLOPs per token, though serving still needs enough VRAM to hold all expert weights across GPUs.'],
    }),
    makeCtxLesson('genai-scale-structured', 'llm-scaling-laws', 3, 'What are LLM scaling laws?', 'Scaling Laws', 'Empirical power-law relationships connecting compute, dataset size, and parameter count to pretraining loss.', {
      sectionLabel: 'LLM Scale & Structured IO',
      difficulty: 'Advanced',
      readTime: '2 min read',
      definition: 'LLM scaling laws are empirical power-law relationships connecting compute budget, training dataset tokens, and parameter count to pretraining loss.',
      leadParagraphs: ['Scaling laws show that for a fixed compute budget, increasing parameters without enough training tokens wastes capacity—model size and dataset tokens should grow together.'],
      checklist: [
        { label: 'Compute-optimal training', body: 'Balance parameter count and token volume instead of chasing giant under-trained models.' },
        { label: 'Data quality matters', body: 'Clean, deduplicated tokens outperform larger piles of noisy web dumps.' },
        { label: 'Inference tradeoff', body: 'Smaller models trained longer ("over-trained") are cheaper to serve at high traffic.' },
      ],
    }),
    makeCtxLesson('genai-scale-structured', 'so-json-constrained', 4, 'How do JSON Schema and constrained decoding guarantee format?', 'JSON Schema & Decoding', 'Mask invalid next tokens during decoding so outputs always conform to a strict JSON schema.', {
      sectionLabel: 'LLM Scale & Structured IO',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Constrained decoding masks out invalid next tokens according to a JSON Schema or grammar during generation so every output conforms structurally.',
      leadParagraphs: ['Prompting “please return valid JSON” still occasionally drops a trailing comma. Constrained decoding compiles your JSON Schema into grammar rules and assigns invalid tokens −∞ logit before sampling.'],
      diagram: {
        caption: 'Syntactic validity is guaranteed—semantic truthfulness and permissions still need backend checks.',
        steps: [
          { id: 'sch', label: 'JSON / Pydantic schema', sublabel: 'types & enums', detail: 'Defines exact keys, allowed values, and required fields.', tone: 'stone' },
          { id: 'fsm', label: 'Grammar mask', sublabel: 'token filter', detail: 'Blocks tokens that would break JSON syntax or enum rules.', tone: 'amber' },
          { id: 'out', label: 'Valid JSON output', sublabel: 'zero parse errors', detail: 'Parses cleanly into typed application objects every time.', tone: 'sage' },
        ],
      },
    }),
    makeCtxLesson('genai-scale-structured', 'so-parallel-tools', 5, 'How do parallel tool calls cut agent latency?', 'Parallel Tool Calls', 'Emit multiple independent tool requests in one LLM turn and execute them concurrently.', {
      sectionLabel: 'LLM Scale & Structured IO',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Parallel tool calling lets an LLM emit multiple independent tool requests in a single turn so the application executes them concurrently.',
      leadParagraphs: ['When a user asks to compare metrics across three services, fetching them in one parallel batch beats three sequential round-trips to the model.'],
      diagram: {
        caption: 'Parallelize only independent read-only calls—keep dependent writes ordered and idempotent.',
        steps: [
          { id: 'llm', label: 'Single LLM turn', sublabel: 'emits 3 calls', detail: 'Requests logs, SLA doc, and deploy status simultaneously.', tone: 'stone' },
          { id: 'run', label: 'Concurrent execution', sublabel: 'asyncio.gather', detail: 'Runs all independent lookups at the same time.', tone: 'sky' },
          { id: 'ret', label: 'Return batch', sublabel: 'matched call_ids', detail: 'Maps each tool output back to its matching tool_call_id.', tone: 'lavender' },
        ],
      },
    }),
    makeCtxLesson('genai-scale-structured', 'so-validation-retries', 6, 'How do you handle validation errors and retries?', 'Validation & Error Handling', 'Catch typed parse or constraint errors, return concise field feedback, bound retries, and fall back gracefully.', {
      sectionLabel: 'LLM Scale & Structured IO',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Validation and bounded retry handling catches schema or constraint failures, returns concise field-level feedback, caps attempts, and falls back safely.',
      leadParagraphs: ['Never blindly re-run the entire prompt hoping luck improves. Feed back the exact failing field and expected constraint so the model repairs only what broke.'],
      diagram: {
        caption: 'Cap repair attempts (e.g. max 2) to prevent runaway token bills on malformed inputs.',
        steps: [
          { id: 'val', label: 'Schema validate', sublabel: 'check types/rules', detail: 'Catches missing keys, invalid enums, or out-of-range numbers.', tone: 'stone' },
          { id: 'fb', label: 'Concise error msg', sublabel: 'field + rule', detail: 'Tells the model exactly what failed instead of vague complaints.', tone: 'amber' },
          { id: 'ret', label: 'Bounded retry', sublabel: 'max 2 tries', detail: 'Attempts repair within remaining latency/token budget.', tone: 'sky' },
          { id: 'esc', label: 'Safe fallback', sublabel: 'log + partial/ask', detail: 'Escalates or asks the user rather than guessing bad values.', tone: 'coral' },
        ],
      },
    }),
    makeCtxLesson('genai-scale-structured', 'rag-doc-parsing', 7, 'How should you parse PDFs and tables for RAG?', 'Document Parsing (PDFs & Tables)', 'Preserve headings, reading order, and table structure instead of flattening multi-column layouts into garbled text.', {
      sectionLabel: 'RAG Ingestion',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      definition: 'Layout-aware document parsing extracts PDFs, headings, reading order, and tables into clean structured text without scrambling columns or cell relationships.',
      leadParagraphs: ['Poor ingestion ruins even the best vector database. If a pricing table gets scrambled into detached numbers, neither BM25 nor embeddings can rescue the answer.'],
      checklist: [
        { label: 'Keep tables intact', body: 'Convert tables into Markdown or JSON rows with repeated headers so cells never lose column meaning.' },
        { label: 'Respect layout', body: 'Handle multi-column PDFs, headers/footers, and OCR scans cleanly.' },
        { label: 'Attach metadata', body: 'Record filename, page number, section heading, and doc version during parse.' },
      ],
    }),
  ],
};
