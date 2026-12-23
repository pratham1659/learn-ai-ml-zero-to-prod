import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'eval_deploy.py', snippet: '' };

function makeOpsLesson(id: string, order: number, title: string, shortTitle: string, tagline: string, blogDoc: BlogLessonData): Lesson {
  return {
    id, moduleId: 'mlops-eval-deploy-guide', order, title, shortTitle,
    duration: blogDoc.readTime, tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [], nodes: [], edges: [], steps: [],
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const mlopsEvalDeployGuideModule: Module = {
  id: 'mlops-eval-deploy-guide',
  order: 5,
  title: 'Retrieval Evals & Request Deployment Walkthrough',
  shortTitle: 'Evals & Deployment',
  description: 'Score changes objectively with Hit@K and answer accuracy, learn why retrieving too many chunks can hurt, and walk through what happens after a user presses Send.',
  tone: 'sage',
  lessons: [
    makeOpsLesson('mlops-hitk-eval-and-send-flow', 1, 'Hit@K Evaluation & What Happens After a User Presses Send', 'Hit@K & Send Lifecycle', 'Prove whether a change truly helped instead of trusting vibes — and explain end-to-end production serving crisply in interviews.', {
      sectionLabel: 'Evals & Deployment',
      difficulty: 'Intermediate',
      readTime: '4 min read',
      leadParagraphs: [
        'Returning MORE passages can actually make answers WORSE: extra noisy chunks dilute attention, blow past token budgets, and increase the risk of citing an outdated rule (lost-in-the-middle effect).',
        'A simple offline eval table separates retrieval failures (Hit@1 / Hit@2) from generation failures (Answer Accuracy).',
      ],
      diagram: {
        caption: 'What happens in production the instant a user presses Send.',
        steps: [
          { id: 'ui', label: 'Client → API', sublabel: 'auth & rate limit', detail: 'FastAPI validates schema, checks permissions, and records request ID.', tone: 'stone' },
          { id: 'ret', label: 'Retrieve / Tool', sublabel: 'top-K or DB', detail: 'Fetches authorized passages or live records within strict timeout.', tone: 'sky' },
          { id: 'llm', label: 'LLM Inference', sublabel: 'stream tokens', detail: 'Generates grounded answer with source IDs; retries bounded failures.', tone: 'amber' },
          { id: 'obs', label: 'Validate & Log', sublabel: 'metrics & alerts', detail: 'Checks JSON/citations, records latency, token cost & fallback rates.', tone: 'sage' },
        ],
      },
      codeExamples: [{
        filename: 'eval_hit_at_k.py',
        label: 'Hit@1, Hit@2 & Accuracy Baseline',
        snippet: `# (expected_source, top_2_retrieved_ids, answer_correct)
rows = [
    ("R1", ["R1", "R2"], True),
    ("R2", ["R3", "R2"], False),
    ("R3", ["R1", "R4"], True),
]

hit1 = sum(exp == ret[0] for exp, ret, _ in rows) / len(rows)
hit2 = sum(exp in ret[:2] for exp, ret, _ in rows) / len(rows)
acc = sum(ok for _, _, ok in rows) / len(rows)

print(f"Hit@1:           {hit1:.3f}")
print(f"Hit@2:           {hit2:.3f}")
print(f"Answer accuracy: {acc:.3f}")`,
        note: 'High Hit@2 with low Answer accuracy points to a prompt/generation bug — NOT retrieval.',
      }],
    }),
  ],
};
