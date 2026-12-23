import type { Module } from '../../../types/course';

export const genaiModule04: Module = {
  id: 'genai-m4-rag',
  order: 4,
  title: 'RAG Implementation',
  shortTitle: 'RAG Pipeline',
  description: 'Connect document loaders, vector stores (Chroma), and retrievers so LLMs answer with grounded citations.',
  tone: 'sage',
  lessons: [
    {
      id: 'genai-m4-l1-rag-flow',
      moduleId: 'genai-m4-rag',
      order: 1,
      title: 'Indexing vs. Retrieval Flow',
      shortTitle: 'RAG Architecture',
      duration: '4 min',
      tagline: 'RAG has two halves: index your private docs once offline, then retrieve only the relevant chunks on every user question.',
      analogy: {
        title: 'Open-Book Exam vs. Memorizing',
        body: 'Fine-tuning tries to memorize every runbook page. RAG gives the model an open-book index so it reads the exact paragraph before answering.',
      },
      keyTakeaways: [
        'Ingestion pipeline: Load → Split → Embed → Upsert to Vector DB (e.g., Chroma).',
        'Query pipeline: Embed Question → Top-K Retrieve → Inject Context → LLM Answer.',
        'Ground prompts with "answer only from context" to reduce hallucinations.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'load', label: 'Loaders', sublabel: 'PDF / MD / CSV', x: 112, y: 74, tone: 'stone', w: 132, h: 48 },
        { id: 'embed', label: 'Embedder', sublabel: 'chunks -> vecs', x: 312, y: 74, tone: 'sky', w: 132, h: 48 },
        { id: 'db', label: 'ChromaDB', sublabel: 'vector store', x: 520, y: 145, tone: 'amber', kind: 'store', w: 140, h: 54 },
        { id: 'q', label: 'User Query', sublabel: 'live question', x: 112, y: 216, tone: 'lavender', kind: 'terminal', w: 132, h: 46 },
        { id: 'ret', label: 'Retriever', sublabel: 'top-k match', x: 312, y: 216, tone: 'mint', w: 132, h: 48 },
        { id: 'llm', label: 'LLM Answer', sublabel: 'with citations', x: 678, y: 145, tone: 'sage', w: 118, h: 52 },
      ],
      edges: [
        { id: 'e1', from: 'load', to: 'embed', label: 'chunks' },
        { id: 'e2', from: 'embed', to: 'db', label: 'upsert' },
        { id: 'e3', from: 'q', to: 'ret' },
        { id: 'e4', from: 'ret', to: 'db', label: 'search', dashed: true },
        { id: 'e5', from: 'db', to: 'llm', label: 'context' },
      ],
      steps: [
        {
          title: 'Offline indexing',
          caption: 'Load runbooks, split into chunks, embed each chunk, and store vectors in ChromaDB.',
          activeNodes: ['load', 'embed', 'db'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: 'chunks' },
            { edgeId: 'e2', label: 'vectors' },
          ],
          state: { indexed_docs: 12, chunks: 148, store: 'chroma_db' },
          changedKeys: ['indexed_docs', 'chunks'],
        },
        {
          title: 'Live question retrieves top-k',
          caption: 'The query is embedded and matched against ChromaDB to pull the 3 closest chunks.',
          activeNodes: ['q', 'ret', 'db'],
          visitedNodes: ['load', 'embed'],
          activeEdges: ['e3', 'e4'],
          packet: { edgeId: 'e4', label: 'k=3' },
          state: { query: 'TLS cert rotation?', retrieved: 3 },
          changedKeys: ['query', 'retrieved'],
        },
        {
          title: 'LLM generates grounded reply',
          caption: 'Only retrieved excerpts enter the prompt, yielding accurate answers with source metadata.',
          activeNodes: ['llm'],
          visitedNodes: ['db', 'ret'],
          activeEdges: ['e5'],
          packet: { edgeId: 'e5', label: '3 chunks' },
          badge: 'Grounded',
          state: { answer: 'Rotate every 90 days via cert-manager.', source: 'devops_handbook.pdf' },
          changedKeys: ['answer', 'source'],
        },
      ],
      code: {
        filename: 'rag_pipeline.py',
        snippet: `from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_template(
    "Answer using only context:\\n{context}\\n\\nQuestion: {question}"
)

def build_rag_input(question: str, docs: list[str]) -> dict:
    return {"question": question, "context": "\\n---\\n".join(docs)}

payload = build_rag_input("TLS rotation?", ["Rotate every 90 days."])
print(prompt.format(**payload))

# Expected Output:
# Human: Answer using only context:
# Rotate every 90 days.
#
# Question: TLS rotation?`,
        note: 'Separate ingestion (runs when docs change) from querying (runs per user request).',
      },
      comparison: {
        headers: ['Trait', 'RAG', 'Fine-Tuning'],
        rows: [
          ['Fresh data', 'Update vector DB in seconds', 'Requires retraining'],
          ['Citations', 'Returns exact source chunks', 'Cannot cite reliably'],
          ['Best for', 'Private docs, runbooks, policies', 'Style, format, domain tone'],
        ],
      },
      quiz: {
        question: 'When should you prefer RAG over fine-tuning?',
        options: [
          'When answers must stay fresh and cite private documents accurately',
          'When you only want to change the model’s writing tone',
          'When you have no documents to search',
        ],
        correctIndex: 0,
        explanation: 'RAG lets you swap or update documents immediately and cite the exact retrieved chunks.',
      },
      sourceRef: '05_GenerativeAI/04_Rag_Implementation/03_vector_store/vector_store.ipynb',
    },
    {
      id: 'genai-m4-l2-retrievers',
      moduleId: 'genai-m4-rag',
      order: 2,
      title: 'Retriever Strategies (Similarity vs. MMR)',
      shortTitle: 'Retrievers',
      duration: '3 min',
      tagline: 'Raw similarity search often returns near-duplicate chunks. MMR balances relevance with diversity.',
      analogy: {
        title: 'Diverse Panel vs. 3 Clones',
        body: 'Similarity search can return three copies of the same paragraph. Maximal Marginal Relevance (MMR) picks the best hit, then favors distinct useful angles.',
      },
      keyTakeaways: [
        'Similarity search returns the k closest vectors—fast baseline.',
        'MMR (Maximal Marginal Relevance) reduces redundant chunks inside your prompt window.',
        'Metadata filters (e.g., service="auth") shrink the search space before vector matching.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'db', label: 'Chroma Index', sublabel: '1,200 chunks', x: 112, y: 130, tone: 'amber', kind: 'store', w: 136 },
        { id: 'sim', label: 'Similarity', sublabel: '3 near-dupes', x: 382, y: 74, tone: 'coral', w: 152, h: 48 },
        { id: 'mmr', label: 'MMR Retriever', sublabel: 'relevant + diverse', x: 382, y: 186, tone: 'sage', w: 152, h: 48 },
        { id: 'ctx', label: 'Prompt Context', sublabel: 'rich coverage', x: 642, y: 186, tone: 'mint', w: 142, h: 48 },
      ],
      edges: [
        { id: 'e1', from: 'db', to: 'sim', label: 'top-k', curve: -12 },
        { id: 'e2', from: 'db', to: 'mmr', label: 'mmr', curve: 12 },
        { id: 'e3', from: 'mmr', to: 'ctx', label: 'distinct' },
      ],
      steps: [
        {
          title: 'Pool of matching chunks fetched',
          caption: 'MMR starts with a wider pool (fetch_k=12) before choosing the final k=3.',
          activeNodes: ['db'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: 'k=3', tone: 'coral' },
            { edgeId: 'e2', label: 'fetch_k=12', tone: 'sage' },
          ],
          state: { fetch_k: 12, k: 3 },
          changedKeys: ['fetch_k', 'k'],
        },
        {
          title: 'MMR removes duplicate paragraphs',
          caption: 'Instead of repeating one page three times, context now covers setup, limits, and rollback.',
          activeNodes: ['mmr', 'ctx'],
          visitedNodes: ['db', 'sim'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '3 unique' },
          badge: 'Higher coverage',
          state: { strategy: 'mmr', selected: ['setup.md', 'limits.md', 'rollback.md'] },
          changedKeys: ['strategy', 'selected'],
        },
      ],
      code: {
        filename: 'mmr_retriever.py',
        snippet: `retriever = vectorstore.as_retriever(
    search_type="mmr",
    search_kwargs={
        "k": 3,
        "fetch_k": 12,
        "filter": {"service": "api-gateway"},
    },
)

# Sample Output:
# retriever.invoke("502 timeout") -> returns 3 diverse Document objects
# filtered to metadata {"service": "api-gateway"}`,
        note: 'Combining MMR with metadata filters keeps prompt tokens focused and non-repetitive.',
      },
      quiz: {
        question: 'What problem does MMR (Maximal Marginal Relevance) solve in RAG?',
        options: [
          'Returning duplicate or nearly identical chunks in top-k results',
          'Converting PDFs into plain text',
          'Encrypting vector embeddings at rest',
        ],
        correctIndex: 0,
        explanation: 'MMR selects chunks that are both relevant to the query and diverse from chunks already chosen.',
      },
      sourceRef: '05_GenerativeAI/04_Rag_Implementation/04_retrievers/retrievers.ipynb',
    },
    {
      id: 'genai-m4-l3-text-splitting',
      moduleId: 'genai-m4-rag',
      order: 3,
      title: 'Text Splitting Playground',
      shortTitle: 'Text Splitting',
      duration: '6 min',
      tagline: 'Experiment live with Fixed Character, Recursive Character, and Parent-Child chunking, overlap, and custom separators.',
      analogy: {
        title: 'Index Cards vs. Torn Pages',
        body: 'Cutting a runbook blindly mid-sentence creates torn pages that lose meaning. Recursive splitting cuts at paragraphs and lines first, keeping each index card readable with a small overlap bookmark.',
      },
      keyTakeaways: [
        'Recursive Character is the best default: it tries ["\\n\\n", "\\n", " ", ""] in order to respect natural text structure.',
        'Chunk overlap repeats a trailing slice across neighboring chunks so answers crossing a boundary stay intact.',
        'Parent-Child embeds small child chunks for precision search while returning larger parent chunks for full LLM context.',
        'Some chunks may exceed chunk_size when no separator appears inside a long unbroken span.',
      ],
      nodes: [],
      edges: [],
      steps: [],
      ragPlayground: { initialStep: 'text-splitting' },
      docLinks: [
        {
          label: 'Text Splitters Overview',
          url: 'https://docs.langchain.com/oss/python/integrations/splitters',
          source: 'LangChain',
        },
        {
          label: 'RecursiveCharacterTextSplitter',
          url: 'https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter',
          source: 'LangChain',
        },
        {
          label: 'CharacterTextSplitter',
          url: 'https://docs.langchain.com/oss/python/integrations/splitters/character_text_splitter',
          source: 'LangChain',
        },
        {
          label: 'RAG-Play Source (MIT)',
          url: 'https://github.com/Kain-90/RAG-Play',
          source: 'Reference',
        },
      ],
      code: {
        filename: 'text_splitting.py',
        snippet: `from langchain_text_splitters import (
    CharacterTextSplitter,
    RecursiveCharacterTextSplitter,
)

raw_runbook = "API Gateway Runbook\\n\\nCheck upstream health on 502 spikes."

recursive = RecursiveCharacterTextSplitter(
    chunk_size=320,
    chunk_overlap=40,
    separators=["\\n\\n", "\\n", " ", ""],
)
chunks = recursive.create_documents([raw_runbook])

fixed = CharacterTextSplitter(separator="\\n\\n", chunk_size=320, chunk_overlap=40)
print(len(chunks), len(fixed.split_text(raw_runbook)))

# Expected Output:
# 1 1`,
        note: 'Start with RecursiveCharacterTextSplitter and tune chunk_size/overlap while watching retrieval quality.',
      },
      comparison: {
        headers: ['Strategy', 'How It Cuts', 'Best For'],
        rows: [
          ['Fixed Character', 'Splits on a single separator (or every N chars)', 'Structured records with a strict delimiter'],
          ['Recursive Character', 'Tries separators in order: \\n\\n → \\n → ␣ → char', 'General docs, runbooks, markdown, articles'],
          ['Parent-Child', 'Indexes small children, returns larger parents', 'High precision search + full surrounding context'],
        ],
      },
      quiz: {
        question: 'Why does RecursiveCharacterTextSplitter outperform fixed-length cutting on most docs?',
        options: [
          'It prefers natural boundaries (paragraphs, newlines, spaces) before splitting mid-word',
          'It eliminates the need for an embedding model',
          'It always guarantees every chunk has the exact same token count',
        ],
        correctIndex: 0,
        explanation: 'Recursive splitting keeps paragraphs and sentences intact whenever possible so each chunk preserves semantic meaning.',
      },
    },
    {
      id: 'genai-m4-l4-embeddings',
      moduleId: 'genai-m4-rag',
      order: 4,
      title: 'Vector Embedding Playground',
      shortTitle: 'Vector Embeddings',
      duration: '5 min',
      tagline: 'Turn your split chunks into numeric vectors and explore how UMAP projects high-dimensional meaning into a 2D map.',
      analogy: {
        title: 'GPS Coordinates for Concepts',
        body: 'Just as nearby coffee shops share close latitude/longitude pairs, chunks discussing the same incident or API rule land near each other in embedding space.',
      },
      keyTakeaways: [
        'Every chunk must be embedded with the exact same model used later for queries.',
        'Always track source chunk texts alongside vectors so edits invalidate stale embeddings.',
        'UMAP projects high-dimensional vectors (e.g., 384 dims) into 2D while preserving local neighborhoods.',
        'Switch between instant local TF-IDF vectors and real in-browser Arctic-Embed (`@huggingface/transformers`) anytime.',
      ],
      nodes: [],
      edges: [],
      steps: [],
      ragPlayground: { initialStep: 'embedding' },
      docLinks: [
        {
          label: 'Embedding Models',
          url: 'https://docs.langchain.com/oss/python/integrations/embeddings',
          source: 'LangChain',
        },
        {
          label: 'Vector Stores Overview',
          url: 'https://docs.langchain.com/oss/python/integrations/vectorstores',
          source: 'LangChain',
        },
        {
          label: 'Transformers.js Docs',
          url: 'https://huggingface.co/docs/transformers.js/index',
          source: 'Transformers.js',
        },
      ],
      code: {
        filename: 'embed_and_store.py',
        snippet: `from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings

embedder = HuggingFaceEmbeddings(
    model_name="Snowflake/snowflake-arctic-embed-xs"
)

def index_chunks(chunks: list[str]) -> Chroma:
    return Chroma.from_texts(
        texts=chunks,
        embedding=embedder,
        collection_name="runbooks",
    )

store = index_chunks(["Rotate TLS certs every 90 days."])

# Sample Output:
# store._collection.count() -> 1
# Collection "runbooks" indexed with dense embedding vectors`,
        note: 'Dense neural embeddings capture synonyms ("502 error" ↔ "gateway failure") far better than raw keyword counts.',
      },
      comparison: {
        headers: ['Mode', 'Speed & Size', 'Semantic Matching'],
        rows: [
          ['Local TF-IDF (instant)', '0 ms · 0 MB download · offline', 'Strong on shared terms & light stems'],
          ['Arctic-Embed XS (Web Worker)', 'One-time ~25 MB browser download', 'True neural meaning & synonym capture'],
        ],
      },
      quiz: {
        question: 'Why should embeddings be invalidated whenever chunk text changes?',
        options: [
          'Stale vectors represent old text and cause mismatched similarity scores and 2D plots',
          'ChromaDB automatically deletes the database otherwise',
          'Vectors can only be computed once per browser session',
        ],
        correctIndex: 0,
        explanation: 'Tracking chunk texts alongside computed vectors prevents silently querying or plotting outdated representations.',
      },
    },
    {
      id: 'genai-m4-l5-semantic-search',
      moduleId: 'genai-m4-rag',
      order: 5,
      title: 'Semantic Search Playground',
      shortTitle: 'Semantic Search',
      duration: '5 min',
      tagline: 'Embed a live question, rank every chunk by cosine similarity, and inspect Top-5 dashed neighbor links on the 2D UMAP map.',
      analogy: {
        title: 'Magnet on a Topic Map',
        body: 'Dropping your question onto the 2D map pulls the closest chunks toward it with cosine similarity lines—ranking meaning, not just exact keyword matches.',
      },
      keyTakeaways: [
        'Cosine similarity measures the angle between normalized vectors: 1.0 means identical direction, 0.0 means unrelated.',
        'Top-10 ranked matches help you debug whether chunk size and separators surfaced the right passage.',
        'Clicking a point on the 2D scatter plot highlights its matching card directly inside Top Matches.',
      ],
      nodes: [],
      edges: [],
      steps: [],
      ragPlayground: { initialStep: 'semantic-search' },
      docLinks: [
        {
          label: 'Semantic Search & Knowledge Base',
          url: 'https://docs.langchain.com/oss/python/langchain/knowledge-base',
          source: 'LangChain',
        },
        {
          label: 'Chroma Vector Store',
          url: 'https://docs.langchain.com/oss/python/integrations/vectorstores/chroma',
          source: 'LangChain',
        },
        {
          label: 'Retrieval Guide',
          url: 'https://docs.langchain.com/oss/python/deepagents/retrieval',
          source: 'LangChain',
        },
      ],
      code: {
        filename: 'semantic_search.py',
        snippet: `def search_runbooks(store, query: str, k: int = 5):
    hits = store.similarity_search_with_score(query, k=k)
    for doc, score in hits:
        print(f"score={score:.3f} | {doc.page_content[:60]}")
    return hits

results = search_runbooks(store, "How do we handle a 502 spike?", k=5)

# Sample Output:
# score=0.184 | API Gateway Runbook: Check upstream health on 502 spikes.
# score=0.412 | Retry policy: Use exponential backoff with jitter.`,
        note: 'Lower distance means closer match in Chroma L2 mode; higher score (up to 1.0) means closer match in cosine similarity.',
      },
      quiz: {
        question: 'What does a cosine similarity score close to 1.0 indicate?',
        options: [
          'The query and chunk vectors point in nearly the same semantic direction',
          'The chunk has the longest character count in the corpus',
          'The query contains zero overlapping letters with the chunk',
        ],
        correctIndex: 0,
        explanation: 'Cosine similarity measures the cosine of the angle between two vectors, peaking at 1.0 when aligned.',
      },
    },
    {
      id: 'genai-m4-l6-context-generation',
      moduleId: 'genai-m4-rag',
      order: 6,
      title: 'Context Generation Playground',
      shortTitle: 'Context Generation',
      duration: '5 min',
      tagline: 'Inspect how Top-3 retrieved chunks (or deduplicated parent chunks) assemble into the final grounded prompt, ready to copy into your local LCEL script.',
      analogy: {
        title: 'Packing a Briefing Folder',
        body: 'Before handing a question to an on-call engineer, you clip the top 3 relevant runbook sections into a folder and ask them to answer only from those pages.',
      },
      keyTakeaways: [
        'In Parent-Child mode, Top-3 child matches are deduplicated and swapped for their fuller parentText before prompting.',
        'System instructions like "answer only from context" sharply cut unsupported hallucinations.',
        'Lower temperature (0.0–0.3) keeps RAG answers faithful and deterministic; max_tokens bounds output cost.',
        'Copy the assembled prompt or Python LCEL script to run locally — zero backend keys required here.',
      ],
      nodes: [],
      edges: [],
      steps: [],
      ragPlayground: { initialStep: 'generation' },
      docLinks: [
        {
          label: 'RAG Guide',
          url: 'https://docs.langchain.com/oss/python/deepagents/rag',
          source: 'LangChain',
        },
        {
          label: 'Agentic RAG Tutorial',
          url: 'https://docs.langchain.com/oss/python/langgraph/agentic-rag',
          source: 'LangGraph',
        },
        {
          label: 'LangGraph RAG Notebooks (CRAG / Self-RAG)',
          url: 'https://github.com/langchain-ai/langgraph/tree/main/examples/rag',
          source: 'LangGraph',
        },
      ],
      code: {
        filename: 'rag_generation_lcel.py',
        snippet: `from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer using only context:\\n{context}"),
    ("human", "{question}"),
])

llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.3, max_tokens=1000)
chain = prompt | llm | StrOutputParser()

answer = chain.invoke({"context": context_text, "question": query})
print(answer)

# Sample Output:
# Based on the provided context, rotate TLS certificates every 90 days.`,
        note: 'Ready for Agentic RAG? Upgrade linear retrieval into a LangGraph loop that grades chunks and rewrites weak queries.',
      },
      comparison: {
        headers: ['Parameter', 'Recommended RAG Setting', 'Effect'],
        rows: [
          ['temperature', '0.0 – 0.3', 'More grounded, deterministic citations'],
          ['max_tokens', '500 – 1000', 'Caps answer length and latency'],
          ['Context Strategy', 'Top-3 chunks (or deduped parents)', 'Balances completeness vs. prompt noise'],
        ],
      },
      quiz: {
        question: 'In Parent-Child RAG, what gets injected into the final LLM prompt context?',
        options: [
          'The deduplicated larger parent chunks corresponding to the top matching child chunks',
          'Only the single matching sentence with zero surrounding text',
          'The entire raw vector array of every chunk',
        ],
        correctIndex: 0,
        explanation: 'Child chunks optimize vector precision; their deduplicated parent chunks give the LLM complete context to answer accurately.',
      },
    },
  ],
};
