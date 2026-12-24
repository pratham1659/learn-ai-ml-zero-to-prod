import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeEmbLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'genai-blog-embeddings',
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

export const genaiBlogEmbeddings: Module = {
  id: 'genai-blog-embeddings',
  order: 5,
  title: 'Embeddings & Vector Databases',
  shortTitle: 'Vector DB Notes',
  description:
    'Semantic embeddings, cosine similarity, vector vs relational DBs, ANN & HNSW graphs, FAISS vs managed services, metadata filters, BM25, and hybrid search.',
  tone: 'sky',
  lessons: [
    makeEmbLesson(
      'genai-blog-text-embeddings',
      1,
      'How do text embedding models work?',
      'Embedding Models',
      'Encode text into fixed-length numerical vectors so related meanings land closer together in vector space.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Text embedding models transform input text into fixed-length numerical vectors designed to capture useful semantic relationships.',
        leadParagraphs: [
          'They are often trained to place related texts closer together and unrelated texts farther apart, using contrastive or related objectives.',
        ],
        diagram: {
          caption: 'Index document embeddings separately using a compatible model and metric.',
          steps: [
            { id: 'q', label: 'Query text', sublabel: 'user question', detail: 'Incoming natural-language search query at runtime.', tone: 'stone' },
            { id: 'enc', label: 'Query encoder', sublabel: 'same model', detail: 'Encodes text into the exact vector space used at index time.', tone: 'sky' },
            { id: 'vec', label: 'Vector', sublabel: 'fixed dimensions', detail: 'Dense array of floats representing semantic meaning.', tone: 'amber' },
            { id: 'sim', label: 'Similarity search', sublabel: 'top-K nearest', detail: 'Compares query vector against indexed document vectors.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'At retrieval time, a question and documents are encoded into compatible vectors. Similarity can then identify relevant content even when the exact words differ.',
        ],
        crossLink: {
          label: 'Interactive Embeddings Explorer',
          description: 'Compare sparse lexical vectors vs dense semantic embeddings.',
          lessonId: 'genai-m3-l1-sparse-vs-dense',
        },
      }
    ),
    makeEmbLesson(
      'genai-blog-cosine-similarity',
      2,
      'What is cosine similarity?',
      'Cosine Similarity',
      'Measures directional alignment between two nonzero vectors rather than raw vector length.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Cosine similarity measures the angle between two nonzero vectors by dividing their dot product by the product of their magnitudes.',
        leadParagraphs: [
          'It measures directional alignment rather than absolute vector length.',
        ],
        widget: 'cosine-similarity',
        callout: {
          kind: 'worked',
          title: 'Cosine similarity formula',
          body: 'Vectors (1, 0) and (1, 0) have cosine similarity 1. Vectors (1, 0) and (0, 1) have similarity 0. The formula is dot(a,b) / (norm(a) × norm(b)), defined for nonzero vectors.',
        },
        bodyParagraphs: [
          'Higher values usually indicate greater similarity for embeddings trained around this metric. For normalized vectors, cosine similarity and dot product produce equivalent rankings. Always choose a distance metric compatible with the embedding model.',
        ],
        crossLink: {
          label: 'Cosine Geometry Lab',
          description: 'Inspect vector projection angles inside the Embeddings track.',
          lessonId: 'genai-m3-l2-cosine',
        },
      }
    ),
    makeEmbLesson(
      'genai-blog-vector-vs-relational',
      3,
      'How does a vector database differ from a relational database?',
      'Vector vs Relational DB',
      'Exact B-tree filters and joins vs high-dimensional similarity search with HNSW/IVF indexes.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'A vector database specializes in storing high-dimensional vectors and searching by similarity, often with metadata filters and approximate indexes.',
        leadParagraphs: [
          'Unlike relational databases built for exact joins and B-tree filters, vector stores optimize nearest-neighbor lookup across dense embeddings.',
        ],
        table: {
          headers: ['Aspect', 'Relational query', 'Vector search'],
          rows: [
            ['Matching', 'Exact conditions and joins', 'Nearest neighbors by similarity'],
            ['Index', 'B-tree or related structures', 'HNSW, IVF or other vector index'],
            ['Example', 'Orders with status Paid', 'Passages about refund issues'],
            ['Nuance', 'Some SQL databases support both', 'Structured filters often accompany vectors'],
          ],
        },
        bodyParagraphs: [
          'Choose based on actual retrieval workload, scaling requirements, access controls, operational complexity, and latency instead of assuming every RAG system needs a separate vector database.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-ann-search',
      4,
      'What is approximate nearest neighbor search?',
      'ANN Search',
      'Trade a small amount of exact recall for dramatically faster similarity search over large corpora.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Approximate nearest neighbor (ANN) search finds vectors likely to be closest to a query without comparing it exhaustively against every stored vector.',
        leadParagraphs: [
          'By exploring only the most promising regions of the vector space, ANN trades a small amount of exact recall for dramatically lower search latency.',
        ],
        table: {
          headers: ['Aspect', 'Exact nearest neighbors', 'Approximate nearest neighbors'],
          rows: [
            ['Method', 'Compare every eligible candidate or exact index search', 'Explore promising candidates'],
            ['Recall', 'Exact under chosen metric', 'May miss true neighbors'],
            ['Best fit', 'Small corpus or strict exactness', 'Large corpus with latency targets'],
          ],
        },
        bodyParagraphs: [
          'Index parameters should be tuned by measuring retrieval recall, tail latency, memory use, and ingestion costs on representative data.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-hnsw',
      5,
      'How does HNSW indexing work?',
      'HNSW Indexing',
      'Layered navigable small-world graph: jump fast on sparse upper layers, refine on dense lower layers.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        definition:
          'Hierarchical Navigable Small World (HNSW) indexing organizes vectors into a layered graph for fast approximate nearest-neighbor search.',
        leadParagraphs: [
          'Searches begin in sparse upper layers, move toward promising regions, and refine candidates in denser lower layers.',
        ],
        widget: 'hnsw-layers',
        bodyParagraphs: [
          'HNSW can achieve a useful balance of search speed and recall but may require substantial memory for graph edges. Construction and query settings affect build time, memory consumption, and the likelihood of finding true nearest neighbors.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-faiss-vs-managed',
      6,
      'What is the difference between FAISS and a managed vector database?',
      'FAISS vs Managed DB',
      'Embedded similarity-search library you operate vs a hosted storage and retrieval service.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'FAISS is an embedded library for efficient dense vector similarity search and clustering, whereas a managed vector database is a hosted search and storage service.',
        leadParagraphs: [
          'FAISS offers multiple index types and full control over local/custom deployments, while managed services offload infrastructure and data lifecycle operations.',
        ],
        table: {
          headers: ['Aspect', 'FAISS', 'Managed vector database'],
          rows: [
            ['Primary role', 'Similarity-search library', 'Hosted search/storage service'],
            ['Operations', 'Application manages deployment and data lifecycle', 'Provider manages much of infrastructure'],
            ['Choice', 'Control, embedded/offline or custom indexes', 'Reduced operations and service-level features'],
          ],
        },
        bodyParagraphs: [
          'A FAISS-based application often implements additional service-layer capabilities itself, while a managed service reduces operational responsibilities.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-metadata-filtering',
      7,
      'What is metadata filtering in vector retrieval?',
      'Metadata Filtering',
      'Restrict eligible vector candidates using tenant ID, document type, department, or policy version.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Metadata filtering limits eligible search candidates using structured attributes such as tenant ID, document type, department, or effective date.',
        leadParagraphs: [
          'For example, a support assistant can restrict search to the current customer’s product version.',
        ],
        diagram: {
          caption: 'Filter by verified identity inside retrieval—never rely on the prompt to hide unauthorized chunks.',
          steps: [
            { id: 'auth', label: 'Verified tenant', sublabel: 'tenant_id = A', detail: 'Derived from authenticated session token, never model output.', tone: 'sage' },
            { id: 'filt', label: 'Metadata filter', sublabel: 'current version', detail: 'Narrows candidate pool to tenant A active docs only.', tone: 'sky' },
            { id: 'ann', label: 'Vector search', sublabel: 'eligible pool', detail: 'Ranks similarity strictly among authorized candidates.', tone: 'lavender' },
          ],
        },
        callout: {
          kind: 'example',
          title: 'Access-aware retrieval',
          body: 'An authenticated tenant A requests refund policies. The retrieval filter includes tenant_id = A and the current policy version. Results must never include tenant B documents, even if semantically more similar.',
        },
        bodyParagraphs: [
          'Filtering improves relevance and can enforce part of the access policy. Depending on the index, pre-filtering or post-filtering affects recall and latency; access checks must remain mandatory throughout retrieval.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-sparse-retrieval',
      8,
      'What is sparse retrieval?',
      'Sparse Retrieval (BM25)',
      'Lexical matching over exact terms, error codes, and identifiers where dense embeddings can blur details.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Sparse retrieval represents text using mostly zero-valued features tied to words or learned lexical terms, ranking matches with methods such as BM25.',
        leadParagraphs: [
          'Techniques such as BM25 rank documents using term frequency, inverse document frequency, and document length normalization.',
        ],
        callout: {
          kind: 'example',
          title: 'Exact-match strength',
          body: 'A user searches “HTTP 429 error”. Lexical search can prioritize passages containing the exact identifier, which may be more useful than a semantically similar passage about general failures. Dense search complements lexical retrieval when wording differs.',
        },
        bodyParagraphs: [
          'Sparse search is particularly useful for exact identifiers, error codes, and specialized terminology. Unlike dense semantic retrieval, traditional lexical matching depends strongly on shared terms and can miss paraphrases.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-hybrid-search',
      9,
      'What is hybrid search?',
      'Hybrid Search',
      'Combine BM25 lexical matching with dense semantic search, fuse rankings, deduplicate, and rerank.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Hybrid search combines lexical retrieval with dense semantic retrieval to capture both exact matches and conceptual similarity.',
        leadParagraphs: [
          'A question mentioning error code E401 may benefit from lexical matching, while its natural-language explanation benefits from embeddings.',
        ],
        diagram: {
          caption: 'Fuse rankings, deduplicate, then rerank. Lexical signals preserve exact terms; semantic signals surface paraphrases.',
          steps: [
            { id: 'lex', label: 'Lexical (BM25)', sublabel: 'exact codes', detail: 'Captures exact identifiers like error code E401 or SKUs.', tone: 'amber' },
            { id: 'den', label: 'Dense vector', sublabel: 'paraphrases', detail: 'Surfaces conceptually similar explanations with different wording.', tone: 'sky' },
            { id: 'fuse', label: 'Fuse & dedupe', sublabel: 'RRF / calibrated', detail: 'Merges both ranked lists without requiring identical score scales.', tone: 'stone' },
            { id: 'rr', label: 'Rerank', sublabel: 'top candidates', detail: 'Reorders merged passages using a precision-focused scorer.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'Results can be merged with reciprocal rank fusion or calibrated score combinations, then reranked. A successful hybrid design measures improvements against both individual retrieval methods.',
        ],
      }
    ),
    makeEmbLesson(
      'genai-blog-choose-embedding-model',
      10,
      'How do you choose an embedding model?',
      'Choosing Embeddings',
      'Match domain language, benchmark recall@K on real queries, check cost/dimensions, and plan re-indexing.',
      {
        sectionLabel: 'Embeddings & Vector DBs',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        definition:
          'Embedding model selection is the process of matching a vector encoder to your domain language, query structure, latency/cost budget, and recall@K benchmark before indexing.',
        leadParagraphs: [
          'Start with the data languages, domain vocabulary, query-document structure, throughput, cost, and required vector dimensions.',
        ],
        diagram: {
          caption: 'Always benchmark on your own labeled queries before locking a model version into production.',
          steps: [
            { id: 'fit', label: 'Task fit', sublabel: 'domain & langs', detail: 'Check supported languages, jargon, and short-query vs long-doc shape.', tone: 'stone' },
            { id: 'bench', label: 'Benchmark', sublabel: 'recall@K', detail: 'Measure ranking quality on labeled representative queries.', tone: 'sky' },
            { id: 'ops', label: 'Operations', sublabel: 'dims & latency', detail: 'Balance vector size, throughput, storage memory, and cost.', tone: 'amber' },
            { id: 'mig', label: 'Migration', sublabel: 're-index plan', detail: 'Version every index; incompatible models require full re-embedding.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Task fit', body: 'Define languages, domain terms, and query-document types.' },
          { label: 'Benchmark', body: 'Measure recall@K and ranking quality on labeled queries.' },
          { label: 'Operations', body: 'Compare embedding latency, dimensions, throughput and cost.' },
          { label: 'Migration', body: 'Record model version and re-index when replacing incompatible models.' },
        ],
      }
    ),
  ],
};
