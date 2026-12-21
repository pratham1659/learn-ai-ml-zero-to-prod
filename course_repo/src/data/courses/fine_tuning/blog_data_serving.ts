import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeFtExtraLesson(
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

export const ftDataPitfallsModule: Module = {
  id: 'ft-data-pitfalls',
  order: 2,
  title: 'Data, Distillation & Fine-Tuning Pitfalls',
  shortTitle: 'Data & Pitfalls',
  description: 'Dataset curation, synthetic data, distillation, catastrophic forgetting, reward models & preference data, when NOT to fine-tune, and post-tuning evals.',
  tone: 'amber',
  lessons: [
    makeFtExtraLesson('ft-data-pitfalls', 'ft-dataset-curation', 1, 'How do you curate a fine-tuning dataset?', 'Dataset Curation', 'Clean, deduplicate, balance edge cases, and strictly hold out an uncontaminated test split.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Fine-tuning amplifies your training data—1,000 crisp, verified examples beat 50,000 noisy scraped rows every time.'],
      diagram: {
        caption: 'Treat training datasets like versioned production code with quality gates and PII scrubbing.',
        steps: [
          { id: 'col', label: 'Collect real cases', sublabel: 'logs + experts', detail: 'Samples representative inputs across routine and tricky edges.', tone: 'stone' },
          { id: 'cln', label: 'Dedupe & scrub', sublabel: 'drop PII / noise', detail: 'Removes near-duplicates, conflicting labels, and secrets.', tone: 'amber' },
          { id: 'bal', label: 'Balance labels', sublabel: 'cover refusals', detail: 'Prevents over-represented easy classes from drowning rare cases.', tone: 'sky' },
          { id: 'spl', label: 'Split held-out set', sublabel: 'zero leakage', detail: 'Locks an untouched eval set before launching a single training run.', tone: 'sage' },
        ],
      },
    }),
    makeFtExtraLesson('ft-data-pitfalls', 'ft-synthetic-data', 2, 'How is synthetic data used safely in fine-tuning?', 'Synthetic Data', 'Use strong teacher models to expand scarce examples—then filter aggressively with automated and human checks.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Synthetic generation helps fill rare edge cases quickly, especially for structured extraction or classification, but unverified synthetic loops cause model collapse and repeated quirks.'],
      checklist: [
        { label: 'Seed from real inputs', body: 'Anchor synthetic diversity on anonymized real traffic patterns.' },
        { label: 'Verify before training', body: 'Check schemas, rules, and human spot-audits before mixing into SFT.' },
        { label: 'Watch license terms', body: 'Confirm provider terms allow distilling or training on generated outputs.' },
      ],
    }),
    makeFtExtraLesson('ft-data-pitfalls', 'ft-distillation', 3, 'What is model distillation?', 'Distillation', 'Train a small fast student model to mimic a larger teacher model’s outputs or probability distributions.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Like a senior architect distilling a complex runbook into a crisp 1-page checklist a fast service executes in milliseconds, distillation transfers targeted capability to cheaper hardware.'],
      diagram: {
        caption: 'Evaluate the student directly on your real target distribution—not just teacher agreement.',
        steps: [
          { id: 'tch', label: 'Large teacher LLM', sublabel: 'high quality / slow', detail: 'Generates labeled targets, rationales, or soft probabilities.', tone: 'lavender' },
          { id: 'flt', label: 'Quality filter', sublabel: 'verify accuracy', detail: 'Removes wrong or low-confidence teacher outputs.', tone: 'amber' },
          { id: 'stu', label: 'Small student model', sublabel: 'fast & cheap', detail: 'Trains on curated teacher data for low-latency production serving.', tone: 'sage' },
        ],
      },
    }),
    makeFtExtraLesson('ft-data-pitfalls', 'ft-catastrophic-forgetting', 4, 'What is catastrophic forgetting?', 'Catastrophic Forgetting', 'Aggressive fine-tuning on narrow data erases previously learned general skills like reasoning or formatting.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['If you fine-tune an assistant exclusively on terse JSON outputs at a high learning rate, it can quickly lose general chat fluency and instruction-following skills.'],
      checklist: [
        { label: 'Lower learning rate & epochs', body: 'Avoid overfitting narrow domain examples.' },
        { label: 'Mix replay data', body: 'Include a small slice of general instruction examples alongside domain data.' },
        { label: 'Prefer adapters (LoRA)', body: 'Keep base weights frozen so original capabilities stay intact.' },
        { label: 'Regression test', body: 'Run general capability checks alongside your domain benchmark.' },
      ],
    }),
    makeFtExtraLesson('ft-data-pitfalls', 'ft-reward-preference-data', 5, 'How do reward models and preference data work?', 'Reward Models & Pref Data', 'Collect chosen vs rejected output pairs to teach helpfulness, conciseness, and safety trade-offs.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['SFT shows one approved answer; preference data tells the model which of two plausible answers humans prefer—and why.'],
      table: {
        headers: ['Component', 'Role', 'Watch Out For'],
        rows: [
          ['Preference pairs', '(prompt, chosen, rejected) tuples', 'Annotator disagreement & verbosity bias'],
          ['Reward model', 'Scores candidate answers scalarly', 'Reward hacking (long confident fluff)'],
          ['Safety eval', 'Separate red-team check', 'Never trust preference score alone for safety'],
        ],
      },
    }),
    makeFtExtraLesson('ft-data-pitfalls', 'ft-when-not-to-ft', 6, 'When should you NOT fine-tune?', 'When NOT to Fine-Tune', 'Skip fine-tuning for rapidly changing facts, small datasets, missing evals, or tasks prompting + RAG already solve.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Fine-tuning adds data labeling, GPU runs, versioning, and re-evaluation overhead. Rule out simpler levers first.'],
      checklist: [
        { label: 'Changing knowledge', body: 'Daily-updating docs or policies belong in RAG, not static weights.' },
        { label: 'No golden eval set', body: 'Without a benchmark, you cannot prove fine-tuning helped instead of regressed.' },
        { label: 'Prompting unsolved yet', body: 'Try crisp instructions, few-shot examples, and constrained schemas first.' },
        { label: 'Tiny or messy data', body: 'Low-quality pairs actively degrade model reliability.' },
      ],
    }),
    makeFtExtraLesson('ft-data-pitfalls', 'ft-evals-after-tuning', 7, 'How do you evaluate a model after fine-tuning?', 'Evals After Tuning', 'Compare the tuned checkpoint directly against the base model across target tasks, regressions, safety, and latency.', {
      sectionLabel: 'Data & Pitfalls',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Lower training loss does not guarantee a better product. Always compare side-by-side against your untouched baseline before swapping models.'],
      diagram: {
        caption: 'Run base and tuned models on identical prompts, temperatures, and scoring rubrics.',
        steps: [
          { id: 'tgt', label: 'Target task lift', sublabel: 'domain win?', detail: 'Confirms measurable gain on the exact goal you tuned for.', tone: 'sage' },
          { id: 'reg', label: 'General regressions', sublabel: 'forgetting check', detail: 'Checks reasoning, formatting, and out-of-domain sanity.', tone: 'amber' },
          { id: 'saf', label: 'Safety & abstention', sublabel: 'refusals intact?', detail: 'Ensures tuning did not weaken injection or refusal behavior.', tone: 'coral' },
          { id: 'ops', label: 'Latency & cost', sublabel: 'real throughput', detail: 'Measures output length drift, tokens/sec, and VRAM usage.', tone: 'sky' },
        ],
      },
    }),
  ],
};

export const ftOpenSourceServingModule: Module = {
  id: 'ft-opensource-serving',
  order: 3,
  title: 'Open-Source LLMs & Serving',
  shortTitle: 'Open-Source & Serving',
  description: 'Llama, Qwen & Mistral families, vLLM, Ollama, GGUF/AWQ quantization, GPU memory budgeting, MoE models, and self-hosting vs APIs.',
  tone: 'sky',
  lessons: [
    makeFtExtraLesson('ft-opensource-serving', 'oss-model-families', 1, 'How do Llama, Qwen, and Mistral compare?', 'Llama, Qwen & Mistral', 'Evaluate open-weight families on license terms, language coverage, coding strength, context length, and size tiers.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Open-weight model ecosystems evolve quickly—pick based on your evaluation suite, license rules, and hardware budget rather than brand hype.'],
      table: {
        headers: ['Family', 'Common Strengths', 'Always Verify'],
        rows: [
          ['Llama', 'Broad tooling support, strong general & ecosystem adapters', 'Commercial license thresholds & exact release'],
          ['Qwen', 'Strong multilingual & coding/math variants across sizes', 'Tokenization efficiency & domain evals'],
          ['Mistral', 'Compact dense & sparse MoE options for fast serving', 'License type (Apache vs custom) per variant'],
        ],
      },
    }),
    makeFtExtraLesson('ft-opensource-serving', 'oss-vllm', 2, 'What is vLLM and why is it fast for serving?', 'vLLM', 'High-throughput GPU inference engine combining PagedAttention KV-cache management with continuous batching.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Think of PagedAttention like OS virtual memory paging: instead of reserving huge contiguous RAM blocks per request that sit half-empty, KV cache pages allocate dynamically on demand.'],
      diagram: {
        caption: 'Less wasted VRAM lets far more concurrent requests fit in the same GPU batch.',
        steps: [
          { id: 'req', label: 'Concurrent requests', sublabel: 'mixed lengths', detail: 'Short and long prompts enter and exit the scheduler dynamically.', tone: 'stone' },
          { id: 'pg', label: 'PagedAttention', sublabel: 'non-contiguous KV', detail: 'Eliminates KV-cache fragmentation and shares common prefixes.', tone: 'sky' },
          { id: 'cb', label: 'Continuous batching', sublabel: 'zero idle slots', detail: 'Inserts new requests immediately as finished sequences leave.', tone: 'sage' },
        ],
      },
    }),
    makeFtExtraLesson('ft-opensource-serving', 'oss-ollama', 3, 'When should you use Ollama?', 'Ollama', 'Run quantized open-weight models locally in one command for fast prototyping, offline dev, and privacy-first testing.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Beginner',
      readTime: '2 min read',
      leadParagraphs: ['Ollama packages model weights, quantization, and a local HTTP API just like Docker packages apps—ideal on laptops and dev boxes.'],
      table: {
        headers: ['Use Case', 'Ollama', 'vLLM / Production Server'],
        rows: [
          ['Local dev & prototyping', 'Best fit — zero setup', 'Heavier GPU & config setup'],
          ['High-concurrency multi-user API', 'Limited throughput', 'Built for continuous batching & scale'],
          ['Privacy / offline laptops', 'Runs 100% locally', 'Requires dedicated server GPUs'],
        ],
      },
    }),
    makeFtExtraLesson('ft-opensource-serving', 'oss-gguf-awq', 4, 'How do GGUF and AWQ quantization formats differ?', 'Quantization (GGUF & AWQ)', 'GGUF targets flexible CPU/Apple Silicon/hybrid local runs; AWQ targets fast GPU-accelerated 4-bit serving.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Both compress model weights down to ~4 bits to cut memory drastically—choose the format that matches your deployment hardware and serving engine.'],
      table: {
        headers: ['Format', 'Primary Hardware', 'Strength'],
        rows: [
          ['GGUF', 'CPU, Apple Silicon, CPU+GPU offload', 'Wide local tool support (llama.cpp / Ollama)'],
          ['AWQ', 'NVIDIA GPUs (vLLM / TGI)', 'Preserves salient weights for strong GPU speed & fidelity'],
        ],
      },
    }),
    makeFtExtraLesson('ft-opensource-serving', 'oss-gpu-memory', 5, 'How do you estimate GPU memory for serving?', 'GPU Memory Budgeting', 'Budget weights, KV cache (scaled by concurrency × context), activations, and CUDA overhead together.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['A 7B model in FP16 weighs ~14 GB—but serving 20 concurrent users at 8k context can easily double total VRAM because of the growing KV cache.'],
      widget: 'quantization-memory',
      checklist: [
        { label: 'Model weights', body: 'Params × bytes per param (~2 B FP16, ~1 B INT8, ~0.5 B INT4).' },
        { label: 'KV cache', body: 'Scales linearly with layers × kv_heads × head_dim × seq_len × batch_size.' },
        { label: 'Runtime overhead', body: 'Reserve ~10–20% headroom for activations, CUDA kernels, and fragmentation.' },
      ],
    }),
    makeFtExtraLesson('ft-opensource-serving', 'oss-moe-serving', 6, 'What changes when serving MoE models?', 'Serving MoE Models', 'Sparse routing keeps tokens/sec fast, but VRAM must still store every inactive expert weight.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['An 8×7B MoE model computes like a ~13B dense model per token—yet occupies roughly ~47B parameters of memory across your GPUs.'],
      checklist: [
        { label: 'Memory-bound load', body: 'Provision VRAM for total parameters, not active parameters.' },
        { label: 'Throughput win', body: 'Lower active FLOPs deliver faster decode speed at high batch sizes.' },
        { label: 'Quantization synergy', body: '4-bit quantization unlocks MoE models on far fewer GPUs.' },
      ],
    }),
    makeFtExtraLesson('ft-opensource-serving', 'oss-self-host-vs-api', 7, 'When should you self-host open models vs call APIs?', 'Self-Hosting vs API', 'Compare steady-state GPU utilization, ops burden, data residency, latency SLAs, and customization needs.', {
      sectionLabel: 'Open-Source & Serving',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['APIs convert fixed GPU costs into elastic per-token billing. Self-hosting pays off once steady utilization fills your GPUs or compliance mandates on-prem inference.'],
      table: {
        headers: ['Factor', 'Managed API', 'Self-Hosted Open Model'],
        rows: [
          ['Cost curve', 'Pay-per-token (great for bursty traffic)', 'Fixed GPU hourly (wins at high steady load)'],
          ['Ops overhead', 'Minimal (vendor handles scaling/SLA)', 'Own autoscaling, upgrades, monitoring & on-call'],
          ['Control & privacy', 'Bound by vendor policy & regions', 'Full VPC isolation, custom weights & zero egress'],
        ],
      },
    }),
  ],
};
