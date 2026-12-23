import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'genai_guide.py', snippet: '' };

function makeGuideLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-end-to-end-flow',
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
    code: blogDoc.codeExamples?.[0] ?? blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const genaiLifecycleGuideModule: Module = {
  id: 'genai-end-to-end-flow',
  order: 2,
  title: 'End-to-End LLM Request Lifecycle',
  shortTitle: 'LLM Lifecycle',
  description:
    'See how AI, ML, Deep Learning, GenAI, RAG, live tools, temperature sampling, and evaluation connect across one real user request — before, during, and after the answer.',
  tone: 'sage',
  lessons: [
    makeGuideLesson(
      'genai-guide-lifecycle-branches',
      1,
      'How All AI Pieces Work Together (Before, While & After a Reply)',
      'Before, While & After',
      'Trace one user question through Policy (RAG) vs Live Data (Tool) branches, plus where pretraining ends and evaluation begins.',
      {
        sectionLabel: 'LLM Lifecycle',
        difficulty: 'Beginner',
        readTime: '4 min read',
        leadParagraphs: [
          'A production AI app splits cleanly into three moments: BEFORE the question (pretraining, indexing docs), WHILE the user waits (routing to RAG or live tools, generating tokens), and AFTER the reply (validation, citations, logging, and evaluation).',
        ],
        diagram: {
          caption: 'The two core branches inside modern AI apps: Policy/Docs (RAG) vs Live State (Tools).',
          steps: [
            { id: 'pre', label: 'Before Question', sublabel: 'train & index', detail: 'Weights are frozen from training; handbooks/docs are chunked and embedded.', tone: 'stone' },
            { id: 'q', label: 'User Question', sublabel: 'route intent', detail: 'Does this need static docs (RAG) or live mutable data (API/DB tool)?', tone: 'sky' },
            { id: 'br', label: 'RAG or Tool Branch', sublabel: 'fetch evidence', detail: 'RAG fetches passages (e.g. renewal policy); Tools query live due dates or APIs.', tone: 'amber' },
            { id: 'aft', label: 'After Reply', sublabel: 'verify & log', detail: 'Schema checks, page citations, latency tracking, and offline eval scoring.', tone: 'sage' },
          ],
        },
        callout: {
          kind: 'warning',
          title: 'Interview Question: Does an LLM Automatically Search the Internet?',
          body: 'NO. A bare LLM predicts tokens strictly from frozen training weights and the prompt you send. Live web search, private docs, or database lookups only happen when YOUR application explicitly wires a search/retrieval tool around the model.',
        },
        codeExamples: [
          {
            filename: 'next_token_sampling.py',
            label: 'Token Choices & Temperature',
            snippet: `import random

# Illustrative probabilities (invented teaching numbers, not a live API call)
choices = {"New Delhi": 85, "Mumbai": 8, "Bangalore": 5, "Chennai": 2}
greedy = max(choices, key=choices.get)
sampled = random.choices(list(choices), weights=list(choices.values()), k=5)

print("Greedy (always top probability):", greedy)
print("5 weighted samples:", sampled)`,
            note: 'Higher temperature flattens probability gaps so lower-rank words get picked more often; temperature 0 stays near-deterministic.',
          },
        ],
      }
    ),

    makeGuideLesson(
      'genai-guide-rag-debugging',
      2,
      'Debugging RAG & Why Keyword Search Still Matters',
      'Debugging RAG Answers',
      'Where to look first when a handbook assistant gives a wrong answer — plus the hotel-search analogy for combining embeddings with exact keywords.',
      {
        sectionLabel: 'LLM Lifecycle',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: [
          'Imagine searching for a hotel: embeddings catch meaning ("quiet stay near airport" matches "soundproof terminal inn"), while keyword search catches exact identifiers ("Room 402B", error codes, SKUs). Strong RAG pipelines keep BOTH.',
        ],
        table: {
          headers: ['Symptom', 'First Place to Check', 'Fastest Fix'],
          rows: [
            ['Right doc exists, never retrieved', 'Chunking & embedding recall', 'Tune chunk size/overlap, add BM25 hybrid search'],
            ['Wrong doc ranked #1', 'Retrieval ranking', 'Add metadata filters + cross-encoder reranker'],
            ['Right doc retrieved, wrong answer', 'Prompt & grounding', 'Tighten prompt constraints, require quotes/citations'],
            ['Confident fake answer on unseen topic', 'Missing abstention rule', 'Add similarity threshold + explicit "not covered" fallback'],
          ],
        },
      }
    ),
  ],
};
