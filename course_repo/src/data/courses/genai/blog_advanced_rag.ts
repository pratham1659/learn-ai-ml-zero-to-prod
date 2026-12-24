import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeAdvRagLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-blog-advanced-rag',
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

export const genaiBlogAdvancedRag: Module = {
  id: 'genai-blog-advanced-rag',
  order: 8,
  title: 'Advanced RAG Patterns',
  shortTitle: 'Advanced RAG',
  description:
    'Multi-query, RRF, HyDE, parent-child expansion, contextual compression, CRAG, Self-RAG, GraphRAG, lost-in-the-middle, and adaptive retrieval routing.',
  tone: 'lavender',
  lessons: [
    makeAdvRagLesson(
      'genai-blog-multi-query',
      1,
      'What is multi-query retrieval?',
      'Multi-Query Retrieval',
      'Generate multiple search formulations, fuse and deduplicate candidates, and rerank before answering.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Multi-query retrieval generates several search formulations for the same information need and retrieves candidates for each.',
        leadParagraphs: [
          'Different formulations can cover alternative terminology, perspectives, or ambiguous phrasing.',
        ],
        diagram: {
          caption: 'Also preserve the original query where useful. Merge, deduplicate and rerank retrieved candidates before answering.',
          steps: [
            { id: 'rw', label: 'Rewrite A + B', sublabel: 'alt phrasings', detail: 'Generates complementary queries alongside the original user prompt.', tone: 'stone' },
            { id: 'ret', label: 'Parallel searches', sublabel: 'multiple lists', detail: 'Retrieves candidate sets for each query formulation.', tone: 'sky' },
            { id: 'fuse', label: 'Fuse + deduplicate', sublabel: 'merge IDs', detail: 'Eliminates duplicate chunks and rewards multi-list matches.', tone: 'amber' },
            { id: 'rr', label: 'Rerank candidates', sublabel: 'final context', detail: 'Selects highest-signal passages before prompting the generator.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'The results are deduplicated, fused, and optionally reranked before generation. This can increase recall but adds model calls and may retrieve unrelated information if the generated queries drift away from the user’s original intent.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-rrf',
      2,
      'What is reciprocal rank fusion?',
      'Reciprocal Rank Fusion',
      'Merge ranked lists using 1/(k + rank) so agreeing candidates rise without needing matched raw score scales.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '3 min read',
        definition:
          'Reciprocal rank fusion (RRF) combines ranked lists by adding a contribution proportional to 1 / (k + rank) for each list where an item appears.',
        leadParagraphs: [
          'Higher-ranked appearances contribute more, and documents found by multiple retrievers can rise in the merged ranking.',
        ],
        widget: 'rrf-fusion',
        callout: {
          kind: 'worked',
          title: 'RRF score calculation (k = 60)',
          body: 'Using k = 60, a document ranked 1st and 3rd in two lists receives 1/61 + 1/63 ≈ 0.03227. A document ranked 1st in one list only receives 1/61 ≈ 0.01639. Multiple agreeing rankings can boost a candidate.',
        },
        bodyParagraphs: [
          'It avoids requiring raw scores on identical scales. The fusion constant and candidate list coverage still affect performance.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-hyde',
      3,
      'What is HyDE retrieval?',
      'HyDE Retrieval',
      'Generate a hypothetical answer passage, embed it, and use that vector to retrieve real grounded documents.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Hypothetical Document Embeddings (HyDE) generate a hypothetical answer or relevant passage for a query, embed that generated text, and use the vector to retrieve real documents.',
        leadParagraphs: [
          'This can bridge the gap between short questions and longer corpus passages.',
        ],
        diagram: {
          caption: 'Never treat the hypothetical passage as a factual source. Generation must rely on retrieved documents.',
          steps: [
            { id: 'q', label: 'Question', sublabel: 'short query', detail: 'Incoming user question that may lack corpus phrasing.', tone: 'stone' },
            { id: 'hyp', label: 'Generate hypothetical', sublabel: 'retrieval aid', detail: 'Drafts a plausible passage shaped like target docs (not evidence!).', tone: 'amber' },
            { id: 'emb', label: 'Embed passage', sublabel: 'dense vector', detail: 'Encodes the drafted passage into the corpus embedding space.', tone: 'sky' },
            { id: 'real', label: 'Retrieve real evidence', sublabel: 'source grounded', detail: 'Pulls actual verified documents to answer the user.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'The hypothetical text is a retrieval aid, not evidence. If it contains misleading assumptions, search quality may suffer, so results should be grounded in real retrieved sources.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-parent-child',
      4,
      'What is parent-child retrieval?',
      'Parent-Child Retrieval',
      'Index small child chunks for sharp vector matching, then expand matching hits to their larger parent section.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Parent-child retrieval indexes small child chunks for precise matching while retaining links to larger parent sections for generation context.',
        leadParagraphs: [
          'When a relevant child is retrieved, the system can expand it into the parent context before generation.',
        ],
        diagram: {
          caption: 'Index children for precise search. Expand a matching child into the appropriate parent section before generation.',
          steps: [
            { id: 'child', label: 'Small child hit', sublabel: 'eligibility paragraph', detail: 'Embedded separately for razor-sharp semantic similarity matching.', tone: 'sky' },
            { id: 'link', label: 'Follow parent_id', sublabel: 'deduplicate hits', detail: 'Collapses multiple child matches pointing to the same section.', tone: 'amber' },
            { id: 'par', label: 'Expand parent section', sublabel: 'full refund policy', detail: 'Supplies eligibility + exclusions together so qualifiers stay intact.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'This reduces the trade-off between retrieval precision and contextual completeness. Parent selection, duplicate handling, and token budgeting matter because several matching children may belong to one large parent.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-contextual-compression',
      5,
      'What is contextual compression in RAG?',
      'Contextual Compression',
      'Filter or condense irrelevant lines from retrieved passages to save tokens and reduce distractors.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Contextual compression removes or condenses parts of retrieved documents that are not useful for answering the question.',
        leadParagraphs: [
          'Trimming distractors keeps prompts focused and frees token budget for high-signal evidence.',
        ],
        table: {
          headers: ['Method', 'Extractive filtering', 'Abstractive compression'],
          rows: [
            ['Operation', 'Keep relevant original sentences', 'Produce a compact summary'],
            ['Benefit', 'Preserve exact source wording', 'Compress repeated or long material'],
            ['Risk', 'May drop crucial sentences', 'May distort facts or omit qualifications'],
          ],
        },
        bodyParagraphs: [
          'Compression may accidentally remove essential qualifiers or distort facts, so preserving source references and evaluating evidence coverage are important.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-corrective-rag',
      6,
      'What is corrective RAG?',
      'Corrective RAG (CRAG)',
      'Grade retrieved evidence and trigger bounded rewrites, alternate sources, or abstention if quality falls short.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Corrective RAG (CRAG) evaluates retrieved evidence and applies corrective steps if the evidence appears insufficient or irrelevant.',
        leadParagraphs: [
          'Depending on system design, it may rewrite the query, search an alternative source, or filter low-quality passages before generation.',
        ],
        diagram: {
          caption: 'If evidence remains insufficient, try a bounded alternate search or abstain, rather than endlessly repeating.',
          steps: [
            { id: 'ret', label: 'Retrieve', sublabel: 'initial docs', detail: 'Fetches first-pass candidates from the primary index.', tone: 'stone' },
            { id: 'eval', label: 'Evaluate evidence', sublabel: 'relevance check', detail: 'Scores whether returned chunks actually answer the question.', tone: 'sky' },
            { id: 'fix', label: 'Correct retrieval', sublabel: 'rewrite / alt src', detail: 'Filters noisy chunks and runs a revised or fallback search.', tone: 'amber' },
            { id: 'chk', label: 'Check sufficiency', sublabel: 'bounded retry', detail: 'Proceeds to answer or abstains cleanly when retry budget ends.', tone: 'lavender' },
          ],
          loopBack: { fromIndex: 3, toIndex: 0, label: 'repeat if needed (bounded)' },
        },
        bodyParagraphs: [
          'This differs from a basic retrieve-then-generate pipeline by adding feedback-driven retrieval decisions. Corrections cost additional time and must have bounded retries and clear fallback behavior.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-self-rag',
      7,
      'What is Self-RAG?',
      'Self-RAG',
      'A model trained with reflection signals to decide when to retrieve and critique both evidence and its own draft.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Self-RAG is an approach that trains a language model to decide when retrieval is useful and to critique retrieved passages and its own generated text using reflection signals.',
        leadParagraphs: [
          'It aims to make retrieval and evidence use more adaptive than always retrieving a fixed number of documents.',
        ],
        diagram: {
          caption: 'The original method learns reflection signals during training. A prompting-based reflection loop is related, not necessarily the same method.',
          steps: [
            { id: 'inp', label: 'Input', sublabel: 'user prompt', detail: 'Evaluates whether external knowledge is actually required.', tone: 'stone' },
            { id: 'ret', label: 'Retrieve if needed', sublabel: 'adaptive call', detail: 'Skips unnecessary lookups for self-contained questions.', tone: 'sky' },
            { id: 'gen', label: 'Generate response', sublabel: 'draft output', detail: 'Conditions on passages judged relevant.', tone: 'amber' },
            { id: 'crit', label: 'Critique evidence + output', sublabel: 'reflection tokens', detail: 'Scores factual support and utility before returning the answer.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'Practical systems may implement related reflection loops without reproducing the original training method; these should still be evaluated for reliability.',
        ],
        docLinks: [
          {
            source: 'Paper',
            label: 'Self-RAG (arXiv:2310.11511)',
            url: 'https://arxiv.org/abs/2310.11511',
          },
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-graph-rag',
      8,
      'What is graph-based RAG?',
      'Graph-Based RAG',
      'Traverse relationships across entities and documents to answer multi-hop questions single-vector search misses.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Graph-based RAG uses relationships among entities, documents, or concepts to support retrieval and context assembly.',
        leadParagraphs: [
          'For example, a question about an employee’s reporting chain may require traversing several linked entities rather than finding one similar passage.',
        ],
        diagram: {
          caption: 'Preserve source evidence references directly on every extracted graph edge.',
          steps: [
            { id: 'e1', label: 'Arjun', sublabel: 'reports_to', detail: 'Extracted from directory doc A with source reference attached.', tone: 'stone' },
            { id: 'e2', label: 'Priya', sublabel: 'manages', detail: 'Bridge entity connecting separate wiki documents.', tone: 'sky' },
            { id: 'e3', label: 'Infrastructure team', sublabel: 'multi-hop target', detail: 'Reached by traversing two edges instead of one similarity match.', tone: 'lavender' },
          ],
        },
        callout: {
          kind: 'example',
          title: 'Multi-hop example',
          body: 'A company wiki says Priya manages the infrastructure team, and another document says Arjun reports to Priya. A graph can follow Arjun → Priya → Infrastructure team to answer a reporting-chain question. Preserve source evidence for the edges.',
        },
        bodyParagraphs: [
          'Graphs can improve relational and multi-hop queries but add extraction, maintenance, and query complexity. They are most valuable when the underlying question depends on meaningful relationships.',
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-lost-in-middle',
      9,
      'What is the lost-in-the-middle problem?',
      'Lost in the Middle',
      'Some LLMs recall information placed at the start or end of long prompts more reliably than buried middle chunks.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '3 min read',
        definition:
          'The lost-in-the-middle problem is the observed tendency of some language models to use relevant information less reliably when it appears in the middle of long input sequences compared with near the beginning or end.',
        leadParagraphs: [
          'Understanding this U-shaped recall effect helps you place key instructions and top-ranked evidence deliberately inside long prompts.',
        ],
        widget: 'lost-in-middle',
        table: {
          headers: ['Position', 'Potential effect', 'Design response'],
          rows: [
            ['Beginning', 'Often stronger evidence usage', 'Place critical instructions clearly'],
            ['Middle', 'Evidence may be underused', 'Reduce distractors and rerank'],
            ['End', 'May also have stronger usage', 'Keep relevant evidence near generation context'],
            ['Caveat', 'Behavior varies by model and task', 'Test placement empirically'],
          ],
        },
        bodyParagraphs: [
          'RAG systems can mitigate it by reranking, removing distractors, structuring evidence clearly, and testing context placement rather than assuming longer prompts always improve responses.',
        ],
        docLinks: [
          {
            source: 'Paper',
            label: 'Lost in the Middle (arXiv:2307.03172)',
            url: 'https://arxiv.org/abs/2307.03172',
          },
        ],
      }
    ),
    makeAdvRagLesson(
      'genai-blog-adaptive-rag',
      10,
      'What is adaptive RAG?',
      'Adaptive RAG',
      'Route simple lookups to fast retrieval and reserve decomposition or multi-source loops for complex questions.',
      {
        sectionLabel: 'Advanced RAG',
        difficulty: 'Advanced',
        readTime: '2 min read',
        definition:
          'Adaptive RAG chooses retrieval strategies according to the question or evidence quality instead of applying the same pipeline to every request.',
        leadParagraphs: [
          'Simple questions may require one search, while complex questions may need decomposition, multiple sources, or iterative evidence gathering.',
        ],
        diagram: {
          caption: 'A router selects a strategy; an evidence check determines whether more retrieval is needed. Budget every branch.',
          steps: [
            { id: 'rtr', label: 'Query router', sublabel: 'classify complexity', detail: 'Estimates whether zero, single-shot, or multi-hop search fits.', tone: 'stone' },
            { id: 'sim', label: 'Simple lookup', sublabel: 'single retrieval', detail: 'Low-latency path for direct factual or policy lookups.', tone: 'sage' },
            { id: 'cmp', label: 'Complex question', sublabel: 'decompose + search', detail: 'Fans out across multiple sources with strict token & retry caps.', tone: 'amber' },
            { id: 'chk', label: 'Evidence check', sublabel: 'stop or escalate', detail: 'Verifies sufficiency before finalizing the response.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'Some requests need no retrieval at all. A routing policy should be evaluated for quality, latency, cost, and failures caused by incorrect complexity classification.',
        ],
      }
    ),
  ],
};
