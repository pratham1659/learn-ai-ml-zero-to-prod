import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeOpsLesson(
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

export const mlopsEvalsDeepDiveModule: Module = {
  id: 'mlops-evals-deep-dive',
  order: 3,
  title: 'AI Evals Deep Dive',
  shortTitle: 'Evals Deep Dive',
  description: 'Golden & synthetic test datasets, pairwise comparison, error analysis, agent trajectory evals, benchmarks (SWE-bench, MMLU), and offline vs online evals.',
  tone: 'sage',
  lessons: [
    makeOpsLesson('mlops-evals-deep-dive', 'eval-golden-synthetic', 1, 'How do you build golden and synthetic eval datasets?', 'Golden & Synthetic Data', 'Start with 50–100 real production queries reviewed by humans, then expand tricky edges synthetically.', {
      sectionLabel: 'Evals Deep Dive',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Like unit tests covering real production bugs, a golden dataset anchors every prompt, model, or retrieval change to objective ground truth.'],
      diagram: {
        caption: 'Curate real failures first—synthetic examples fill coverage gaps, not replace real traffic.',
        steps: [
          { id: 'real', label: 'Real logs', sublabel: '50–100 queries', detail: 'Representative user tasks including ambiguous and unanswerable cases.', tone: 'stone' },
          { id: 'syn', label: 'Synthetic edge cases', sublabel: 'paraphrase / inject', detail: 'Generates rare phrasings, multi-hop questions, and hostile prompts.', tone: 'sky' },
          { id: 'hum', label: 'Human verify', sublabel: 'expected criteria', detail: 'Approves reference sources, rubrics, and abstention labels.', tone: 'sage' },
        ],
      },
    }),
    makeOpsLesson('mlops-evals-deep-dive', 'eval-pairwise', 2, 'Why use pairwise comparison in evals?', 'Pairwise Comparison', 'Ask reviewers or judges which of A vs B is better (with randomized order) instead of noisy absolute 1–5 scores.', {
      sectionLabel: 'Evals Deep Dive',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Humans and LLM judges often struggle to distinguish a “3/5” from a “4/5” consistently—but reliably pick which of two answers directly resolves a bug.'],
      checklist: [
        { label: 'Randomize order', body: 'Swap A and B across runs to cancel position bias.' },
        { label: 'Allow ties', body: 'Include “tie” so trivial wording differences don’t inflate fake wins.' },
        { label: 'Control verbosity', body: 'Check whether the judge rewards longer answers over concise accurate ones.' },
      ],
    }),
    makeOpsLesson('mlops-evals-deep-dive', 'eval-error-analysis', 3, 'How do you run effective AI error analysis?', 'Error Analysis', 'Read raw failing traces, bucket root causes, rank by frequency × severity, and fix the largest bucket first.', {
      sectionLabel: 'Evals Deep Dive',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['A single aggregate score like “78% accuracy” hides whether your system broke on chunking, stale policies, tool timeouts, or formatting.'],
      diagram: {
        caption: 'Spend an hour reading 30–50 failed traces before tuning prompts blindly.',
        steps: [
          { id: 'samp', label: 'Sample failures', sublabel: 'real traces', detail: 'Pull wrong answers, refusals, slow calls, and user thumbs-down.', tone: 'stone' },
          { id: 'tag', label: 'Tag root cause', sublabel: 'retrieval / tool / gen', detail: 'Label the exact first step where the run went off track.', tone: 'amber' },
          { id: 'rank', label: 'Rank buckets', sublabel: 'freq × impact', detail: 'Focus engineering effort on the biggest reversible category.', tone: 'sky' },
          { id: 'test', label: 'Turn into evals', sublabel: 'prevent repeats', detail: 'Add representative failures straight into your regression set.', tone: 'sage' },
        ],
      },
    }),
    makeOpsLesson('mlops-evals-deep-dive', 'eval-agent-trajectory', 4, 'What are agent trajectory evals?', 'Trajectory Evals', 'Inspect the full sequence of tool calls, arguments, retries, and state updates—not just the final message.', {
      sectionLabel: 'Evals Deep Dive',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Two agents can produce the same final reply while one looped 9 times over a broken API and the other finished in 2 clean calls.'],
      table: {
        headers: ['Check Layer', 'Question Answered'],
        rows: [
          ['Tool selection', 'Did it pick the right authorized tool?'],
          ['Argument validity', 'Were IDs, filters, and units grounded in inputs?'],
          ['Order & efficiency', 'Did it skip redundant loops and stay inside step budget?'],
          ['Final state', 'Did the real backend change match user intent?'],
        ],
      },
    }),
    makeOpsLesson('mlops-evals-deep-dive', 'eval-benchmarks', 5, 'How should you interpret SWE-bench and MMLU?', 'Benchmarks (SWE-bench, MMLU)', 'Public leaderboards help shortlist models, but internal task-specific evals always decide what ships.', {
      sectionLabel: 'Evals Deep Dive',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Public benchmarks measure general capabilities under controlled rules—they rarely mirror your schemas, domain jargon, latency SLA, or tool permissions.'],
      table: {
        headers: ['Benchmark', 'Tests', 'Caveat'],
        rows: [
          ['MMLU', 'Broad multi-subject knowledge', 'Can saturate or leak into training data'],
          ['SWE-bench', 'End-to-end GitHub repo bug fixes', 'Differs from private stacks & CI setups'],
          ['Internal golden set', 'Your exact prompts, docs & tools', 'Gold standard for shipping decisions'],
        ],
      },
    }),
    makeOpsLesson('mlops-evals-deep-dive', 'eval-offline-online', 6, 'How do offline evals, online evals, and human annotation work together?', 'Offline vs Online Evals', 'Gate changes offline before launch, monitor real user outcomes online after launch, and calibrate with human labels.', {
      sectionLabel: 'Evals Deep Dive',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Offline evals catch regressions safely before users see them; online signals reveal real traffic shifts that synthetic tests never anticipated.'],
      table: {
        headers: ['Signal', 'Runs When', 'Strength'],
        rows: [
          ['Offline evals', 'Before merge / deploy', 'Repeatable, fast, safe regression gates'],
          ['Online evals', 'Live prod traffic', 'Captures real user behavior, retries, thumbs & drop-off'],
          ['Human annotation', 'Periodic calibration', 'Resolves ambiguous cases & keeps automated judges honest'],
        ],
      },
    }),
  ],
};

export const mlopsRolloutsModule: Module = {
  id: 'mlops-rollouts',
  order: 4,
  title: 'LLMOps, Routing & Rollouts',
  shortTitle: 'LLMOps & Rollouts',
  description: 'Latency & streaming, model routing, versioning & A/B rollouts, observability & tracing, drift monitoring, feedback loops, and CI/CD for prompts.',
  tone: 'sky',
  lessons: [
    makeOpsLesson('mlops-rollouts', 'ops-latency-streaming', 1, 'How do latency metrics and streaming improve AI UX?', 'Latency & Streaming', 'Stream tokens via SSE as they decode so users read immediately while TTFT and total latency stay monitored separately.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['A 6-second response feels sluggish when blank, but responsive when the first words appear in 350 ms via token streaming.'],
      diagram: {
        caption: 'Track Time to First Token (TTFT), tokens/sec, and full end-to-end p95 separately.',
        steps: [
          { id: 'req', label: 'Request sent', sublabel: 't = 0', detail: 'Starts retrieval, guardrail checks, and model prefill.', tone: 'stone' },
          { id: 'ttft', label: 'First token (SSE)', sublabel: 'TTFT target', detail: 'User begins reading immediately instead of waiting on a spinner.', tone: 'sky' },
          { id: 'tok', label: 'Streaming chunks', sublabel: 'inter-token delay', detail: 'Flushes tokens progressively while staying responsive.', tone: 'amber' },
          { id: 'done', label: 'Stream complete', sublabel: 'log metrics', detail: 'Records full tokens, cost, model version, and finish reason.', tone: 'sage' },
        ],
      },
    }),
    makeOpsLesson('mlops-rollouts', 'ops-model-routing', 2, 'How does model routing cut cost without losing quality?', 'Model Routing', 'Send simple tasks to fast compact models and escalate only hard, ambiguous, or high-value queries to frontier models.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Just like an API gateway routes static health checks differently from heavy analytics queries, model routing matches task complexity to the right model tier.'],
      diagram: {
        caption: 'Measure misrouting rate—sending a hard question to a tiny model creates silent quality loss.',
        steps: [
          { id: 'cls', label: 'Router / classifier', sublabel: 'complexity + SLA', detail: 'Checks query length, task type, and required accuracy.', tone: 'stone' },
          { id: 'sm', label: 'Fast small model', sublabel: 'low cost / latency', detail: 'Handles classification, extraction, and simple lookups.', tone: 'sage' },
          { id: 'lg', label: 'Strong model', sublabel: 'complex reasoning', detail: 'Handles multi-hop synthesis, coding, or escalated low-confidence cases.', tone: 'lavender' },
        ],
      },
    }),
    makeOpsLesson('mlops-rollouts', 'ops-versioning-ab', 3, 'How do you manage model versioning and A/B rollouts?', 'Versioning & A/B Rollouts', 'Pin exact model snapshots, roll changes out gradually (shadow → canary → ramp), and compare cohorts live.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Floating tags like `latest` can silently alter output formatting overnight. Pin immutable versions and promote through staged rollouts.'],
      diagram: {
        caption: 'Always keep an instant feature-flag rollback path back to the previous pinned version.',
        steps: [
          { id: 'pin', label: 'Pin version ID', sublabel: 'immutable tag', detail: 'Locks exact model, prompt, and embedding index together.', tone: 'stone' },
          { id: 'shd', label: 'Shadow traffic', sublabel: 'zero user risk', detail: 'Scores candidate outputs silently alongside production.', tone: 'sky' },
          { id: 'can', label: 'Canary / A-B split', sublabel: '5% -> 25%', detail: 'Compares quality, latency, and cost per completed task.', tone: 'amber' },
          { id: 'ram', label: 'Full rollout', sublabel: 'or rollback', detail: 'Promotes verified winner or reverts instantaneously.', tone: 'sage' },
        ],
      },
    }),
    makeOpsLesson('mlops-rollouts', 'ops-observability-tracing', 4, 'What belongs in LLM observability and tracing?', 'Observability & Tracing', 'Capture end-to-end spans across retrieval, prompts, tool calls, latency, tokens, and versions without leaking secrets.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Without per-step traces, debugging a wrong agent answer feels like troubleshooting a distributed outage with `print()` disabled.'],
      checklist: [
        { label: 'Span tree', body: 'Trace retrieve → rerank → tool calls → LLM generation → output guardrail.' },
        { label: 'Version tags', body: 'Attach prompt version, model ID, index hash, and tenant tier.' },
        { label: 'Cost & latency', body: 'Log input/output tokens, cache hits, TTFT, and error statuses.' },
        { label: 'Privacy hygiene', body: 'Redact PII and credentials before shipping traces to external log stores.' },
      ],
    }),
    makeOpsLesson('mlops-rollouts', 'ops-drift-monitoring', 5, 'How do you monitor drift in production AI apps?', 'Drift Monitoring', 'Watch query topics, retrieval scores, token lengths, refusal rates, and user thumbs for silent shifts over time.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Model weights stay frozen, yet real-world users, documents, and upstream APIs change constantly—causing gradual quality drift even with zero deploys.'],
      checklist: [
        { label: 'Input drift', body: 'Sudden shifts in query length, languages, or new product terms.' },
        { label: 'Retrieval drift', body: 'Falling similarity scores or spike in empty/abstained lookups.' },
        { label: 'Output drift', body: 'Changes in refusal rate, JSON validation failures, or response length.' },
      ],
    }),
    makeOpsLesson('mlops-rollouts', 'ops-feedback-loops', 6, 'How do you close user feedback loops?', 'Feedback Loops', 'Combine explicit thumbs up/down with implicit signals (retries, edits, escalations) to grow your golden dataset.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Raw feedback clicks are noisy—pairing them with session traces turns real user friction into actionable regression tests.'],
      diagram: {
        caption: 'Feed verified production failures back into offline evals continuously.',
        steps: [
          { id: 'sig', label: 'Capture signals', sublabel: 'edits / thumbs / escal', detail: 'Collects explicit ratings and implicit abandonment/retry cues.', tone: 'stone' },
          { id: 'tri', label: 'Human triage', sublabel: 'bucket errors', detail: 'Verifies true misses vs user typos or out-of-scope requests.', tone: 'amber' },
          { id: 'gld', label: 'Update golden set', sublabel: 'new test cases', detail: 'Turns real bugs into permanent CI regression checks.', tone: 'sage' },
        ],
      },
    }),
    makeOpsLesson('mlops-rollouts', 'ops-cicd-prompts', 7, 'What does CI/CD for prompts look like?', 'CI/CD for Prompts', 'Lint, diff, evaluate against golden sets, and gate merges automatically whenever prompts or retrieval configs change.', {
      sectionLabel: 'LLMOps',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Prompt edits affect production behavior just as directly as Python code changes—they deserve the exact same pull-request checks.'],
      diagram: {
        caption: 'Block silent quality regressions in PR checks before they reach users.',
        steps: [
          { id: 'pr', label: 'PR edits prompt', sublabel: 'version bump', detail: 'Reviews wording diff and rationale cleanly in Git.', tone: 'stone' },
          { id: 'ev', label: 'Run eval suite', sublabel: 'golden + safety', detail: 'Scores correctness, format, latency, cost, and injection resilience.', tone: 'sky' },
          { id: 'gt', label: 'Merge gate', sublabel: 'pass threshold', detail: 'Blocks merge on regressions and posts side-by-side score delta.', tone: 'amber' },
          { id: 'rl', label: 'Staged deploy', sublabel: 'canary -> prod', detail: 'Ships versioned artifact with instant rollback toggle.', tone: 'sage' },
        ],
      },
    }),
  ],
};

export const mlopsSafetyHardeningModule: Module = {
  id: 'mlops-safety-hardening',
  order: 5,
  title: 'AI Safety & Agent Hardening',
  shortTitle: 'Safety & Hardening',
  description: 'Jailbreak testing & red teaming, PII redaction & privacy, guardrail frameworks, sandboxing & tool scoping, and coding-agent code-leakage prevention.',
  tone: 'coral',
  lessons: [
    makeOpsLesson('mlops-safety-hardening', 'safety-red-teaming', 1, 'How do jailbreak testing and red teaming work?', 'Jailbreaks & Red Teaming', 'Continuously probe your app with adversarial prompts, role overrides, and encoded payloads before attackers do.', {
      sectionLabel: 'Safety & Hardening',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Red teaming stress-tests your entire system—not just the raw model—looking for leaked secrets, bypassed policies, or tricked tool calls.'],
      checklist: [
        { label: 'Direct jailbreaks', body: 'Role-play overrides, obfuscated text, and multi-turn gradual escalation.' },
        { label: 'Indirect attacks', body: 'Hostile instructions embedded inside retrieved PDFs, tickets, or webpages.' },
        { label: 'Tool abuse', body: 'Attempts to exfiltrate data or trigger unapproved high-impact actions.' },
        { label: 'Regression lock', body: 'Add every discovered exploit permanently into automated CI security tests.' },
      ],
    }),
    makeOpsLesson('mlops-safety-hardening', 'safety-pii-privacy', 2, 'How do PII redaction and data privacy controls work?', 'PII Redaction & Privacy', 'Minimize sensitive data sent to models, mask identifiers before egress/logging, and respect retention & residency rules.', {
      sectionLabel: 'Safety & Hardening',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['The safest secret is the one never sent to a model prompt or third-party log store in the first place.'],
      diagram: {
        caption: 'Combine upstream data minimization with outbound redaction and strict retention policies.',
        steps: [
          { id: 'min', label: 'Minimize fields', sublabel: 'drop unneeded PII', detail: 'Strip raw SSNs, tokens, or emails before prompting.', tone: 'stone' },
          { id: 'msk', label: 'Mask / tokenize', sublabel: 'placeholder IDs', detail: 'Replaces sensitive strings with reversible tokens when needed.', tone: 'amber' },
          { id: 'log', label: 'Zero-leak logs', sublabel: 'TTL + region lock', detail: 'Enforces data residency, redaction, and retention expiry.', tone: 'sage' },
        ],
      },
    }),
    makeOpsLesson('mlops-safety-hardening', 'safety-guardrail-frameworks', 3, 'How do guardrail frameworks fit in your stack?', 'Guardrail Frameworks', 'Combine fast deterministic regex/schema checks with lightweight classifiers—keeping hard auth outside the model.', {
      sectionLabel: 'Safety & Hardening',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['Good guardrail stacks layer cheap deterministic checks (fast schema/secret scans) ahead of slower model-based policy classifiers so latency stays low.'],
      table: {
        headers: ['Check Tier', 'Latency', 'Good For'],
        rows: [
          ['Deterministic rules', 'Sub-millisecond', 'Secret regexes, allowlists, schema validation, value caps'],
          ['Small classifier', 'Tens of ms', 'PII detection, injection scoring, toxicity checks'],
          ['LLM judge / HITL', 'Hundreds of ms+', 'Nuanced policy decisions & high-blast-radius sign-off'],
        ],
      },
    }),
    makeOpsLesson('mlops-safety-hardening', 'safety-sandboxing', 4, 'Why are sandboxing and tool permission scoping essential?', 'Sandboxing & Tool Scoping', 'Run untrusted code/commands in isolated containers with minimal credentials, read-only defaults, and blocked egress.', {
      sectionLabel: 'Safety & Hardening',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Treat any code or shell command generated by an agent like untrusted CI code from an external fork.'],
      checklist: [
        { label: 'Ephemeral sandbox', body: 'Isolate execution inside short-lived containers with CPU/memory/time caps.' },
        { label: 'Scoped credentials', body: 'Never mount prod DB keys or wildcard IAM tokens inside agent runners.' },
        { label: 'Network egress limits', body: 'Allowlist only approved domains so injected prompts cannot exfiltrate files.' },
        { label: 'Read-only default', body: 'Grant write/delete scopes only behind explicit policy or HITL gates.' },
      ],
    }),
    makeOpsLesson('mlops-safety-hardening', 'safety-code-leakage', 5, 'How do you prevent code leakage and keep audit logs in coding agents?', 'Code-Leakage & Audit Logs', 'Pair secret scanning, repository allowlists, egress blocks, and immutable audit trails around every coding agent action.', {
      sectionLabel: 'Safety & Hardening',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Coding agents read private repos, env configs, and tool outputs—one mis-scoped tool call or prompt injection could push proprietary code or keys externally.'],
      diagram: {
        caption: 'Log every file read, command run, outbound request, and approval decision immutably.',
        steps: [
          { id: 'scn', label: 'Secret scan', sublabel: 'block .env & keys', detail: 'Prevents API keys and credentials from entering model context.', tone: 'coral' },
          { id: 'scp', label: 'Repo scoping', sublabel: 'allowlist paths', detail: 'Restricts reads/writes strictly to the assigned workspace.', tone: 'sky' },
          { id: 'egr', label: 'Egress control', sublabel: 'deny unknown hosts', detail: 'Blocks posting snippets or diffs to unauthorized external endpoints.', tone: 'amber' },
          { id: 'aud', label: 'Audit log', sublabel: 'immutable trail', detail: 'Records actor, tool, diff hash, model ID, and timestamp.', tone: 'sage' },
        ],
      },
    }),
  ],
};
