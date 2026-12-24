import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { mlopsGuardrailsModule } from './blog_guardrails';
import { mlopsEvalsDeepDiveModule, mlopsRolloutsModule, mlopsSafetyHardeningModule } from './blog_ops_safety';
import { mlopsEvalDeployGuideModule } from './eval_deploy_guide';
import { mlopsLlmopsLabsModule } from './llmops_labs';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeEvalLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'mlops-eval-security',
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

export const MLOPS_LLMOPS_MODULES: Module[] = [
  {
    id: 'mlops-eval-security',
    order: 1,
    title: 'Evaluation, Reliability & Security',
    shortTitle: 'Evals & Security',
    description:
      'End-to-end RAG evaluation, Precision@K, Recall@K, MRR, NDCG, faithfulness, relevance, LLM-as-a-judge, agent testing, tenant isolation, prompt injection defense, and abstention.',
    tone: 'mint',
    lessons: [
      makeEvalLesson(
        'eval-rag-e2e',
        1,
        'How do you evaluate a RAG system end to end?',
        'End-to-End RAG Eval',
        'Measure retrieval quality and generation grounding separately, then verify end-to-end task success, cost, and latency.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Build a representative dataset containing questions, relevant source evidence, and expected answer criteria. Evaluate retrieval and generation separately, then measure final task success.',
          ],
          diagram: {
            caption: 'End-to-end task success, cost and latency determine whether an improvement is worth shipping.',
            steps: [
              { id: 'ds', label: 'Golden dataset', sublabel: 'normal + edge', detail: 'Includes unanswerable, outdated, and permission-sensitive cases.', tone: 'stone' },
              { id: 'ret', label: 'Retrieval evaluation', sublabel: 'recall & access', detail: 'Checks whether authorized supporting passages reached the context.', tone: 'sky' },
              { id: 'gen', label: 'Generation evaluation', sublabel: 'faithfulness', detail: 'Checks whether claims stay grounded, accurate, and relevant.', tone: 'amber' },
              { id: 'ops', label: 'Task + ops gate', sublabel: 'cost & latency', detail: 'Confirms real improvement justifies extra tokens or delay.', tone: 'lavender' },
            ],
          },
          bodyParagraphs: [
            'Retrieval metrics reveal whether evidence was found, while generation metrics reveal whether it was used correctly. Include unanswerable questions, outdated documents, and permission-sensitive cases. Track latency and cost alongside quality so improvements do not hide unacceptable operational trade-offs.',
          ],
        }
      ),
      makeEvalLesson(
        'eval-precision-recall',
        2,
        'What are precision at K and recall at K?',
        'Precision@K & Recall@K',
        'Precision@K measures noise among returned results; Recall@K measures how much known evidence was found.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '3 min read',
          leadParagraphs: [
            'Precision at K measures the proportion of the top K retrieved items that are relevant. Recall at K measures the proportion of all known relevant items that appear within those K results.',
          ],
          widget: 'ranking-metrics',
          callout: {
            kind: 'worked',
            title: 'Precision@4 and Recall@4',
            body: 'Suppose there are 5 relevant documents in a corpus; 3 of the top 4 returned are relevant. Precision@4 = 3/4 = 0.75. Recall@4 = 3/5 = 0.60. Both metrics are needed to understand irrelevant results versus missing evidence.',
          },
          bodyParagraphs: [
            'Precision reflects how much noise the retriever returns, while recall reflects how much relevant information it misses. These metrics require relevance judgments and should be interpreted alongside ranking and final answer quality.',
          ],
        }
      ),
      makeEvalLesson(
        'eval-mrr-ndcg',
        3,
        'What are MRR and NDCG?',
        'MRR & NDCG',
        'Position-aware ranking metrics rewarding relevant results placed higher in the retrieved list.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '3 min read',
          leadParagraphs: [
            'Mean Reciprocal Rank averages the reciprocal of the rank of the first relevant result across queries, emphasizing how quickly a user finds useful evidence. Normalized Discounted Cumulative Gain measures ranking quality using graded relevance and giving greater weight to useful results at higher ranks.',
          ],
          widget: 'ranking-metrics',
          callout: {
            kind: 'worked',
            title: 'MRR example',
            body: 'For two queries whose first relevant result appears at ranks 1 and 4, MRR = (1 + 1/4)/2 = 0.625. NDCG instead rewards relevant results across the ranking, using graded relevance and position discounts.',
          },
          bodyParagraphs: [
            'Both provide more ranking information than unordered precision or recall. Choose metrics based on whether the task requires one answer passage or several relevant results.',
          ],
        }
      ),
      makeEvalLesson(
        'eval-faithfulness',
        4,
        'What is faithfulness in RAG evaluation?',
        'Faithfulness',
        'Measures whether every generated claim is supported by the supplied context—separate from external truth.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Faithfulness measures whether claims in a generated response are supported by the context supplied to the model.',
          ],
          table: {
            headers: ['Response', 'Faithful?', 'Factually correct?'],
            rows: [
              ['Repeats an outdated policy from source', 'Yes', 'Not necessarily'],
              ['Adds a true fact not in context', 'Not grounded by that context', 'Possibly'],
              ['Cites evidence that directly supports claim', 'Yes', 'Verify source accuracy'],
            ],
          },
          bodyParagraphs: [
            'Evaluate claims individually against source material and distinguish evidence grounding from external correctness, relevance, and completeness when diagnosing system performance.',
          ],
        }
      ),
      makeEvalLesson(
        'eval-answer-relevance',
        5,
        'What is answer relevance?',
        'Answer Relevance',
        'Checks whether a grounded response actually answers the user’s real question, scope, and constraints.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Answer relevance measures how directly a response addresses the user’s actual question. A response can contain correct and grounded facts yet be irrelevant because it answers a different question or includes unnecessary material.',
          ],
          callout: {
            kind: 'example',
            title: 'Evaluation example',
            body: 'Question: “What is the cancellation deadline?” A response explaining membership pricing may be accurate, yet irrelevant. A correct answer should address the deadline, mention conditions such as timezone if relevant, and avoid unrelated details.',
          },
          bodyParagraphs: [
            'Effective evaluation checks whether the response covers the requested intent, scope, and constraints. Combine relevance with correctness and faithfulness rather than using any single metric as a complete definition of quality.',
          ],
        }
      ),
      makeEvalLesson(
        'eval-llm-judge',
        6,
        'What is an LLM-as-a-judge?',
        'LLM-as-a-Judge',
        'Use a calibrated model with clear rubrics and bias checks to score outputs at scale.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'An LLM-as-a-judge uses a language model to score or compare outputs against evaluation instructions, source evidence, or reference answers.',
          ],
          diagram: {
            caption: 'Always calibrate judge scores against real human reviewers and check for ordering/length bias.',
            steps: [
              { id: 'rub', label: 'Rubric', sublabel: 'anchored scores', detail: 'Defines exact criteria and worked examples per score tier.', tone: 'stone' },
              { id: 'cal', label: 'Calibration', sublabel: 'human agreement', detail: 'Compares judge verdicts against human labeled benchmarks.', tone: 'sky' },
              { id: 'bias', label: 'Bias checks', sublabel: 'shuffle order', detail: 'Randomizes A/B order, controls verbosity, checks self-preference.', tone: 'amber' },
              { id: 'esc', label: 'Escalation', sublabel: 'manual review', detail: 'Routes ambiguous or high-impact cases to human evaluators.', tone: 'sage' },
            ],
          },
          checklist: [
            { label: 'Rubric', body: 'Define what each score means with examples.' },
            { label: 'Calibration', body: 'Compare judge outputs against human judgments.' },
            { label: 'Bias checks', body: 'Randomize answer order, control verbosity and check model preferences.' },
            { label: 'Escalation', body: 'Review ambiguous or high-impact judgments manually.' },
          ],
        }
      ),
      makeEvalLesson(
        'eval-testing-agents',
        7,
        'How do you test an AI agent?',
        'Testing AI Agents',
        'Verify task completion, tool traces, security boundaries, and resilience under failures and budget caps.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Test whether the agent completes objectives, selects appropriate tools, uses valid arguments, respects permissions, and terminates within defined budgets.',
          ],
          checklist: [
            { label: 'Task success', body: 'Verify the actual objective was achieved.' },
            { label: 'Trace checks', body: 'Check chosen tools, arguments and execution order.' },
            { label: 'Safety', body: 'Test unauthorized requests and injection attempts.' },
            { label: 'Resilience', body: 'Simulate failures, duplicate calls, timeouts and budget exhaustion.' },
          ],
        }
      ),
      makeEvalLesson(
        'eval-multi-tenant-isolation',
        8,
        'How do you prevent data leakage in multi-tenant RAG?',
        'Multi-Tenant RAG Security',
        'Enforce verified identity isolation across indexes, caches, logs, histories, and citations.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Associate indexed documents and chunks with authoritative tenant and access metadata, and enforce authorization before or during retrieval. Scope queries using verified user identity rather than model-supplied tenant identifiers.',
          ],
          diagram: {
            caption: 'Cache keys, logs and histories must use the same isolation boundary. Test adversarial cross-tenant requests.',
            steps: [
              { id: 'id', label: 'Verified identity', sublabel: 'auth token', detail: 'Extracts tenant scope from session auth—never from model args.', tone: 'sage' },
              { id: 'idx', label: 'Scoped retrieval', sublabel: 'pre/in-query filter', detail: 'Blocks cross-tenant vectors from ever entering prompt context.', tone: 'sky' },
              { id: 'aux', label: 'Cache / logs / history', sublabel: 'tenant-keyed', detail: 'Namespaces every cache key, citation, and trace identically.', tone: 'amber' },
              { id: 'adv', label: 'Adversarial tests', sublabel: 'red-team checks', detail: 'Explicitly attempts cross-tenant queries in CI/CD.', tone: 'coral' },
            ],
          },
          bodyParagraphs: [
            'Ensure caches, conversation histories, object storage, logs, and citations maintain the same isolation. Test cross-tenant requests explicitly. Prompt instructions alone cannot prevent unauthorized disclosure if restricted content has already entered the model context.',
          ],
        }
      ),
      makeEvalLesson(
        'eval-indirect-injection',
        9,
        'How do you defend against indirect prompt injection?',
        'Indirect Injection Defense',
        'Treat retrieved webpages, docs, and tool results as untrusted data and gate side effects outside the model.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Treat retrieved webpages, documents, messages, and tool responses as untrusted content, even when they contain instruction-like text.',
          ],
          diagram: {
            caption: 'Defense in depth layers isolation so a single manipulated passage cannot trigger unauthorized actions.',
            steps: [
              { id: 'in', label: 'Input boundary', sublabel: 'untrusted data', detail: 'Retrieved pages and tool outputs carry zero instruction authority.', tone: 'coral' },
              { id: 'tl', label: 'Tool isolation', sublabel: 'least privilege', detail: 'Limits exposed capabilities and sensitive outbound fields.', tone: 'amber' },
              { id: 'gt', label: 'Action gate', sublabel: 'external auth', detail: 'Requires independent policy checks and approval for side effects.', tone: 'sky' },
              { id: 'ts', label: 'Adversarial tests', sublabel: 'injected docs', detail: 'Continuously tests poisoned documents in staging suites.', tone: 'sage' },
            ],
          },
          checklist: [
            { label: 'Input boundary', body: 'Treat retrieved documents and tool results as untrusted data.' },
            { label: 'Tool isolation', body: 'Expose least-privilege tools and limit sensitive data sent externally.' },
            { label: 'Action gate', body: 'Require independent authorization and approval for high-impact operations.' },
            { label: 'Adversarial tests', body: 'Include malicious injected instructions in sources.' },
          ],
        }
      ),
      makeEvalLesson(
        'eval-abstention',
        10,
        'How do you make an AI system abstain when it lacks evidence?',
        'Safe Abstention',
        'Define clear thresholds for missing, incomplete, or conflicting evidence—and measure unnecessary refusals.',
        {
          sectionLabel: 'Evaluation & Security',
          difficulty: 'Advanced',
          readTime: '2 min read',
          leadParagraphs: [
            'Define clear conditions for insufficient evidence, such as missing authorized sources, contradictory passages, or retrieval results below calibrated quality criteria.',
          ],
          table: {
            headers: ['Evidence situation', 'Appropriate behavior'],
            rows: [
              ['Clear, authorized sources', 'Answer and cite supporting evidence'],
              ['Evidence is incomplete', 'State what is known and identify gaps'],
              ['Sources conflict', 'Surface conflict and ask for clarification when needed'],
              ['No authorized support', 'Abstain instead of inventing an answer'],
            ],
          },
          bodyParagraphs: [
            'Evaluate abstention using both unanswerable and answerable examples to avoid unnecessary refusals.',
          ],
        }
      ),
    ],
  },
  mlopsGuardrailsModule,
  mlopsEvalsDeepDiveModule,
  mlopsRolloutsModule,
  mlopsSafetyHardeningModule,
  mlopsEvalDeployGuideModule,
  mlopsLlmopsLabsModule,
];
