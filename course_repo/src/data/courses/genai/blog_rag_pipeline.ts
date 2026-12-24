import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeRagNoteLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-blog-rag-pipeline',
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

export const genaiBlogRagPipeline: Module = {
  id: 'genai-blog-rag-pipeline',
  order: 7,
  title: 'RAG Architecture & Retrieval Pipeline',
  shortTitle: 'RAG Architecture',
  description:
    'How retrieval-augmented generation works end to end: chunking, overlap, semantic splitting, top-K retrieval, query rewriting, reranking, bi- vs cross-encoders, and citations.',
  tone: 'sage',
  lessons: [
    makeRagNoteLesson(
      'genai-blog-what-is-rag',
      1,
      'What is retrieval-augmented generation (RAG)?',
      'What Is RAG',
      'Retrieve relevant external evidence, pass it into the prompt context, and generate a grounded response.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Retrieval-augmented generation (RAG) combines external information retrieval with language model generation so answers are grounded in supplied evidence.',
        leadParagraphs: [
          'A system retrieves relevant material for a user question, provides that material as context, and asks the model to produce a grounded response.',
        ],
        diagram: {
          caption: 'The knowledge comes from the retrieved sources; the generator still needs to use them correctly.',
          steps: [
            { id: 'q', label: 'Question', sublabel: 'user input', detail: 'Receives the user query along with authenticated scope.', tone: 'stone' },
            { id: 'ret', label: 'Retrieve evidence', sublabel: 'external index', detail: 'Finds relevant passages from private or frequently updated docs.', tone: 'sky' },
            { id: 'ctx', label: 'Build grounded prompt', sublabel: 'evidence + rules', detail: 'Packages sources inside the token budget with citation IDs.', tone: 'amber' },
            { id: 'gen', label: 'Generate + cite', sublabel: 'grounded answer', detail: 'Produces the response linked directly to supporting passages.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'This allows applications to use private or frequently changing information without retraining the generator after every update. Quality depends on retrieval, context construction, generation, and how well evidence supports the answer.',
        ],
        crossLink: {
          label: 'Interactive RAG Playground',
          description: 'Walk through splitting, embedding, search, and grounded generation live.',
          lessonId: 'genai-m4-l1-rag-flow',
        },
      }
    ),
    makeRagNoteLesson(
      'genai-blog-complete-rag-pipeline',
      2,
      'How does a complete RAG pipeline work?',
      'Full RAG Pipeline',
      'Offline ingestion builds a versioned index; online retrieval queries, reranks, and generates cited answers.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'A complete RAG pipeline pairs an offline ingestion pipeline (extract, clean, chunk, embed, index) with an online retrieval-and-generation path within a token budget.',
        leadParagraphs: [
          'An ingestion pipeline extracts, cleans, chunks, and indexes source documents, usually with embeddings and metadata. At query time, the system processes the question, retrieves candidates, optionally reranks them, and constructs context within a token budget.',
        ],
        diagram: {
          caption: 'The online retrieval stage queries the offline index. Keep document versions and permissions synchronized.',
          steps: [
            { id: 'docs', label: 'Documents', sublabel: 'offline source', detail: 'Raw PDFs, wikis, markdown, or database records ingested asynchronously.', tone: 'stone' },
            { id: 'idx', label: 'Parse + chunk', sublabel: 'versioned index', detail: 'Cleans, chunks, embeds, and stores metadata + ACL permissions.', tone: 'sky' },
            { id: 'qry', label: 'Question + perms', sublabel: 'online path', detail: 'Attaches authenticated user scope before searching the index.', tone: 'amber' },
            { id: 'rr', label: 'Retrieve + rerank', sublabel: 'top candidates', detail: 'Pulls authorized candidates and reorders the best passages.', tone: 'mint' },
            { id: 'gen', label: 'Generate + cite', sublabel: 'traceable output', detail: 'Answers within token budget with verifiable source IDs.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'The generator then produces an answer, ideally with traceable citations. Logging, evaluation, updates, deletion handling, and access control are operational components of the complete pipeline.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-document-chunking',
      3,
      'What is document chunking?',
      'Document Chunking',
      'Split documents into indexable units—balancing match precision against surrounding context.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Chunking divides documents into smaller units that can be indexed and retrieved efficiently.',
        leadParagraphs: [
          'Choosing the right split balances sharp retrieval matches against keeping enough surrounding context and qualifiers intact.',
        ],
        table: {
          headers: ['Strategy', 'Advantage', 'Risk'],
          rows: [
            ['Small chunks', 'Precise matches', 'Lose surrounding qualifiers'],
            ['Large chunks', 'More context', 'Dilute relevance and consume tokens'],
            ['Structure-aware chunks', 'Preserve sections and headings', 'Variable sizes require careful budgeting'],
          ],
        },
        bodyParagraphs: [
          'Chunking should preserve titles and useful structure, and its effectiveness should be measured on the questions users actually ask.',
        ],
        crossLink: {
          label: 'Text Splitting Lab',
          description: 'Experiment with chunk sizes and separators directly in the browser.',
          lessonId: 'genai-m4-l3-text-splitting',
        },
      }
    ),
    makeRagNoteLesson(
      'genai-blog-chunk-size-overlap',
      4,
      'How do you choose chunk size and overlap?',
      'Chunk Size & Overlap',
      'Benchmark 256, 512, and 1,024-token chunks against real questions rather than assuming one magic number.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Chunk size and overlap are tuning parameters that control how much text sits inside each retrievable unit and how many tokens repeat across adjacent boundaries.',
        leadParagraphs: [
          'Choose chunk size by considering document structure, typical question scope, embedding model limits, and generation context budget. Overlap preserves information near boundaries but increases index size and can produce duplicate results.',
        ],
        widget: 'rerank-funnel',
        callout: {
          kind: 'worked',
          title: 'Chunk tuning experiment',
          body: 'Compare 256-, 512-, and 1,024-token chunks with controlled overlap on the same labeled questions. Measure retrieval recall, final answer faithfulness, latency and tokens passed to the generator. Select the smallest configuration meeting quality requirements rather than assuming one universal size.',
        },
        bodyParagraphs: [
          'Start with a reasonable baseline, experiment with several sizes and overlaps, and compare retrieval recall and answer quality. There is no universal chunk size that works best across every corpus.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-semantic-chunking',
      5,
      'What is semantic chunking?',
      'Semantic Chunking',
      'Split at meaning and topic boundaries instead of fixed character or token intervals.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Semantic chunking divides text at meaning-based boundaries rather than only fixed character or token counts.',
        leadParagraphs: [
          'It may use sentence embeddings, topic shifts, or document headings to group related ideas while separating different subjects.',
        ],
        diagram: {
          caption: 'Preserve headings and metadata; evaluate whether semantic splitting improves over simple structure-aware chunking.',
          steps: [
            { id: 'sec', label: 'Document sections', sublabel: 'headings intact', detail: 'Starts from raw parsed structure and paragraphs.', tone: 'stone' },
            { id: 'sim', label: 'Sentence-level similarity', sublabel: 'embed neighbors', detail: 'Computes similarity between consecutive sentences to detect topic shifts.', tone: 'sky' },
            { id: 'bnd', label: 'Boundary selection', sublabel: 'drop threshold', detail: 'Places splits where semantic coherence dips sharply.', tone: 'amber' },
            { id: 'chk', label: 'Coherent chunks', sublabel: 'attached metadata', detail: 'Exports uneven but topically complete chunks for indexing.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'This can improve retrieval coherence for complex documents, but it introduces preprocessing cost and can produce uneven chunk sizes. Compare it with simpler paragraph-aware splitting before adopting it widely.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-topk-retrieval',
      6,
      'What is top-K retrieval?',
      'Top-K Retrieval',
      'Control how many candidates enter the funnel versus how many final chunks fit into the generator prompt.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Top-K retrieval returns the K highest-ranked candidate items according to a chosen retrieval method.',
        leadParagraphs: [
          'A small K limits irrelevant context but may miss necessary evidence, while a large K increases coverage, token usage, and noise.',
        ],
        widget: 'rerank-funnel',
        callout: {
          kind: 'worked',
          title: 'Retrieval budget',
          body: 'If the initial search retrieves 30 candidates and a reranker chooses the best 5, candidate K = 30 and final context K = 5. Increasing the first K can improve coverage, but only if the later ranking and token budget remain effective.',
        },
        bodyParagraphs: [
          'The best K depends on corpus quality and question complexity. Candidate retrieval K can also be larger than the number of chunks ultimately passed to the generator.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-query-rewriting',
      7,
      'What is query rewriting in RAG?',
      'Query Rewriting',
      'Turn ambiguous or conversational follow-ups into crisp search queries without distorting intent.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Query rewriting transforms a user’s question into a search-friendly form while preserving the original intent.',
        leadParagraphs: [
          'For example, a follow-up such as “What about its warranty?” may be rewritten to mention the actual product.',
        ],
        diagram: {
          caption: 'Retrieve with both original and rewritten queries when rewrites risk drifting from user intent.',
          steps: [
            { id: 'prev', label: 'Earlier turn', sublabel: 'Pro plan context', detail: '“Tell me about the Pro plan.” establishes the entity.', tone: 'stone' },
            { id: 'fup', label: 'Follow-up query', sublabel: 'ambiguous pronoun', detail: '“What is its refund window?” fails standalone keyword/vector search.', tone: 'amber' },
            { id: 'rw', label: 'Rewritten query', sublabel: 'explicit entity', detail: '“Pro plan refund window.” preserves exact intent safely.', tone: 'sky' },
            { id: 'ret', label: 'Retrieve & compare', sublabel: 'original + rewrite', detail: 'Finds exact matching policy chunks without substituting another plan.', tone: 'lavender' },
          ],
        },
        callout: {
          kind: 'example',
          title: 'Conversational rewrite',
          body: 'Earlier: “Tell me about the Pro plan.” Follow-up: “What is its refund window?” Rewritten search: “Pro plan refund window.” Retain original intent and do not silently substitute another plan.',
        },
        bodyParagraphs: [
          'Rewriting can improve retrieval across conversational or vague inputs. Incorrect rewrites can alter the question, so systems can retrieve using both original and rewritten queries and compare results.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-reranking',
      8,
      'What is reranking?',
      'Reranking',
      'Reorder fast first-stage candidates with a sharper relevance model before building the prompt context.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Reranking reorders an initial candidate set using a more precise relevance model or scoring approach.',
        leadParagraphs: [
          'A fast first-stage retriever might collect many passages, then a cross-encoder may jointly process the query and each passage to score relevance.',
        ],
        diagram: {
          caption: 'Numbers are illustrative. Reranking cannot recover candidates absent from the original results.',
          steps: [
            { id: 'fast', label: 'Fast search: top 30', sublabel: 'bi-encoder / BM25', detail: 'Collects broad candidate coverage cheaply across large indexes.', tone: 'stone' },
            { id: 'score', label: 'Score query + passage', sublabel: 'cross-encoder', detail: 'Jointly reads each query–passage pair for sharper relevance.', tone: 'sky' },
            { id: 'top', label: 'Rerank to top 5', sublabel: 'highest signal', detail: 'Keeps only the strongest passages to fit tight token budgets.', tone: 'amber' },
            { id: 'ctx', label: 'Build context', sublabel: 'grounded prompt', detail: 'Passes concise, high-precision evidence to the generator.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'Reranking improves ordering but cannot recover documents never retrieved initially. It adds latency and cost, so candidate counts and model choice should be evaluated.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-bi-vs-cross-encoder',
      9,
      'What is the difference between a bi-encoder and a cross-encoder?',
      'Bi vs Cross-Encoder',
      'Bi-encoders precompute document vectors for fast retrieval; cross-encoders jointly score pairs for precision.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'A bi-encoder embeds the query and each document independently for fast indexed search, whereas a cross-encoder jointly processes each query–passage pair for sharper relevance scoring.',
        leadParagraphs: [
          'Because bi-encoders precompute document vectors in advance, they scale effortlessly to first-stage retrieval across millions of passages.',
        ],
        table: {
          headers: ['Aspect', 'Bi-encoder', 'Cross-encoder'],
          rows: [
            ['Encoding', 'Separately encode query and passage', 'Jointly process query-passage pair'],
            ['Scale', 'Precompute and index document vectors', 'Score each candidate pair'],
            ['Use', 'First-stage retrieval', 'Precision-focused reranking'],
          ],
        },
        bodyParagraphs: [
          'A common design uses bi-encoder retrieval to shortlist candidates and a cross-encoder to rerank those candidates.',
        ],
      }
    ),
    makeRagNoteLesson(
      'genai-blog-citations',
      10,
      'How do you handle citations in a RAG answer?',
      'RAG Citations',
      'Attach stable source IDs at ingest, reference them in generation, verify claims, and enforce access on display.',
      {
        sectionLabel: 'RAG Architecture',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'RAG citations link generated claims back to stable source identifiers, page numbers, section names, or document locations stored with each indexed chunk.',
        leadParagraphs: [
          'Preserve stable source identifiers, page numbers, section names, or document locations with each indexed chunk.',
        ],
        diagram: {
          caption: 'A citation badge means nothing unless the ID exists and genuinely supports the claim.',
          steps: [
            { id: 'ing', label: 'Ingest', sublabel: 'stable source ID', detail: 'Stores doc ID, section/page location, and version per chunk.', tone: 'stone' },
            { id: 'gen', label: 'Generate', sublabel: 'inline IDs', detail: 'Includes evidence IDs in the prompt and requests claim citations.', tone: 'sky' },
            { id: 'ver', label: 'Verify', sublabel: 'check support', detail: 'Confirms cited IDs exist and actually back each assertion.', tone: 'amber' },
            { id: 'dsp', label: 'Display', sublabel: 'authorized links', detail: 'Links to permitted sources and never exposes restricted docs.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Ingest', body: 'Store stable source ID, location and version with every chunk.' },
          { label: 'Generate', body: 'Include evidence IDs in the prompt and request citations for claims.' },
          { label: 'Verify', body: 'Confirm citation IDs exist and support the corresponding assertions.' },
          { label: 'Display', body: 'Link to the authorized source location, and never surface inaccessible documents.' },
        ],
      }
    ),
  ],
};
