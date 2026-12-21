import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeAdvPeLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'pe-advanced-ops',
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

export const peAdvancedOpsModule: Module = {
  id: 'pe-advanced-ops',
  order: 2,
  title: 'Advanced Prompting & PromptOps',
  shortTitle: 'Prompting & Ops',
  description: 'Chain-of-thought, prompt chaining, versioning, prompt caching, regression tests, and systematic prompt optimization.',
  tone: 'sky',
  lessons: [
    makeAdvPeLesson('pe-chain-of-thought', 1, 'What is Chain-of-Thought prompting?', 'Chain-of-Thought', 'Guide the model to break multi-step problems into intermediate checks before stating a final answer.', {
      sectionLabel: 'Prompting & Ops',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Asking someone to multiply 47 × 83 in their head invites mistakes; asking them to show scratch work drops errors sharply. Chain-of-Thought gives LLMs intermediate token steps for multi-hop reasoning.'],
      diagram: {
        caption: 'Trade extra output tokens and latency for better accuracy on multi-step logic, math, or troubleshooting.',
        steps: [
          { id: 'q', label: 'Complex task', sublabel: 'multi-step input', detail: 'Requires comparing logs, rules, or several conditions together.', tone: 'stone' },
          { id: 'mid', label: 'Intermediate steps', sublabel: 'decompose & check', detail: 'Lists relevant facts and partial deductions before deciding.', tone: 'sky' },
          { id: 'ans', label: 'Final answer', sublabel: 'structured output', detail: 'Returns concise decision after checking intermediate evidence.', tone: 'sage' },
        ],
      },
      checklist: [
        { label: 'When it helps', body: 'Arithmetic, policy rule checks, root-cause triage, and planning.' },
        { label: 'When to skip', body: 'Simple classification or extraction where extra reasoning only adds latency and cost.' },
      ],
    }),
    makeAdvPeLesson('pe-prompt-chaining', 2, 'What is prompt chaining?', 'Prompt Chaining', 'Split one overloaded prompt into smaller sequential stages with validation gates between each step.', {
      sectionLabel: 'Prompting & Ops',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Just like Unix pipes chain focused CLI tools (`grep | sort | uniq`), prompt chaining turns a fragile mega-prompt into small, testable stages.'],
      diagram: {
        caption: 'Each stage handles one crisp responsibility and validates its output before passing data onward.',
        steps: [
          { id: 's1', label: '1. Extract', sublabel: 'structured fields', detail: 'Pulls entities, error codes, and timestamps from raw text.', tone: 'stone' },
          { id: 'g1', label: 'Validate JSON', sublabel: 'schema gate', detail: 'Rejects or retries malformed output before paying for step 2.', tone: 'amber' },
          { id: 's2', label: '2. Analyze', sublabel: 'apply rules', detail: 'Evaluates extracted fields against current policy or context.', tone: 'sky' },
          { id: 's3', label: '3. Draft', sublabel: 'final format', detail: 'Writes concise user-facing response or ticket summary.', tone: 'lavender' },
        ],
      },
      bodyParagraphs: ['Chaining improves debuggability and lets you run cheaper models on easy steps, though total latency increases across sequential hops.'],
    }),
    makeAdvPeLesson('pe-versioning', 3, 'How should you version prompts in production?', 'Prompt Versioning', 'Store prompts in version control with semantic IDs, metadata, and exact trace logging for safe rollbacks.', {
      sectionLabel: 'Prompting & Ops',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Treat prompts like database migrations or API configs—never edit a raw string directly inside production code without history and rollback tags.'],
      diagram: {
        caption: 'Every production trace should record the exact prompt_id and version that served the request.',
        steps: [
          { id: 'git', label: 'Versioned file', sublabel: 'v1.4 in Git', detail: 'Tracks diffs, author rationale, and linked PR review.', tone: 'stone' },
          { id: 'ev', label: 'CI eval check', sublabel: 'golden suite', detail: 'Compares v1.4 against v1.3 before promotion.', tone: 'amber' },
          { id: 'dep', label: 'Canary rollout', sublabel: '5% -> 100%', detail: 'Shifts traffic gradually while monitoring quality and tokens.', tone: 'sky' },
          { id: 'rb', label: 'Instant rollback', sublabel: 'pin v1.3', detail: 'Reverts cleanly if errors or latency spike in prod.', tone: 'sage' },
        ],
      },
    }),
    makeAdvPeLesson('pe-caching', 4, 'How does prompt caching work?', 'Prompt Caching', 'Reuse prefill computation for long static system prompts, schemas, or docs placed at the start of requests.', {
      sectionLabel: 'Prompting & Ops',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Instead of re-reading the same 4,000-token API handbook on every user message, prompt caching saves the computed prefix state so only the new suffix gets processed fresh.'],
      diagram: {
        caption: 'Order prompts from most-static to most-dynamic so cache prefixes stay valid across requests.',
        steps: [
          { id: 'sys', label: 'Static prefix', sublabel: 'cached KV', detail: 'System policy, tool schemas, and stable reference docs.', tone: 'sage' },
          { id: 'dyn', label: 'Dynamic suffix', sublabel: 'fresh tokens', detail: 'Current user question, timestamps, and live session state.', tone: 'amber' },
          { id: 'sav', label: 'Lower TTFT & cost', sublabel: 'prefix hit', detail: 'Skips redundant prefill work whenever prefix bytes match.', tone: 'sky' },
        ],
      },
      bodyParagraphs: ['Putting a changing timestamp or request ID at the very top of your system prompt breaks prefix cache hits completely.'],
    }),
    makeAdvPeLesson('pe-regression-tests', 5, 'How do you run prompt regression tests?', 'Prompt Regression Tests', 'Run fixed golden cases automatically on every prompt or model edit to block silent accuracy drops.', {
      sectionLabel: 'Prompting & Ops',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Fixing one awkward customer query can easily break ten others. Automated regression tests catch those silent side effects before code merges.'],
      checklist: [
        { label: 'Core suite', body: 'Include routine happy paths, ambiguous inputs, and adversarial attacks.' },
        { label: 'Deterministic assertions', body: 'Check JSON schema, required labels, citations, and refusal keywords first.' },
        { label: 'Judge checks', body: 'Score open-ended faithfulness and tone against baseline outputs.' },
        { label: 'Release gate', body: 'Block deployment if critical categories fall below baseline.' },
      ],
    }),
    makeAdvPeLesson('pe-optimization', 6, 'How do you optimize prompts systematically?', 'Prompt Optimization', 'Tighten clarity, prune redundant tokens, test few-shot selection, and measure every change on held-out data.', {
      sectionLabel: 'Prompting & Ops',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Treat prompt tuning as an iterative engineering loop—change one variable at a time, measure quality + tokens + latency, and keep only verified wins.'],
      diagram: {
        caption: 'Shorter, crisper instructions often beat bloated defensive walls of text.',
        steps: [
          { id: 'b', label: 'Baseline', sublabel: 'measure gaps', detail: 'Log failure buckets, avg tokens, and latency on held-out set.', tone: 'stone' },
          { id: 'h', label: 'Single hypothesis', sublabel: 'edit 1 lever', detail: 'Test sharper rule wording, fewer shots, or structured delimiters.', tone: 'sky' },
          { id: 'r', label: 'Compare delta', sublabel: 'eval + cost', detail: 'Check accuracy gain alongside token reduction and tail latency.', tone: 'amber' },
          { id: 's', label: 'Ship or revert', sublabel: 'keep winners', detail: 'Promote verified improvements and record failures to avoid repeats.', tone: 'sage' },
        ],
        loopBack: { fromIndex: 3, toIndex: 1, label: 'iterate cleanly' },
      },
    }),
  ],
};
