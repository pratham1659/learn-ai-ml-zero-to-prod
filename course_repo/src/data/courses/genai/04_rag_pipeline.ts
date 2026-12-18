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
print(prompt.format(**payload))`,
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
)`,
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
  ],
};
