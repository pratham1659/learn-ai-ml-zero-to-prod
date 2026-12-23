import type { Module } from '../../../types/course';

export const genaiModule03: Module = {
  id: 'genai-m3-embeddings',
  order: 3,
  title: 'Data Representation & Embeddings',
  shortTitle: 'Embeddings',
  description: 'Move from sparse TF-IDF counts to dense semantic vectors and measure meaning with cosine similarity.',
  tone: 'amber',
  lessons: [
    {
      id: 'genai-m3-l1-sparse-vs-dense',
      moduleId: 'genai-m3-embeddings',
      order: 1,
      title: 'Sparse Vectors vs. Dense Embeddings',
      shortTitle: 'Sparse vs. Dense',
      duration: '3 min',
      tagline: 'Keyword vectors only match exact spelling. Dense embeddings map similar meanings near each other in vector space.',
      analogy: {
        title: 'Exact Ctrl+F vs. Semantic Map',
        body: 'TF-IDF is Ctrl+F: "timeout" misses "latency spike". Embeddings are a 3D map where both phrases sit in the same neighborhood.',
      },
      keyTakeaways: [
        'One-Hot / BoW / TF-IDF create huge sparse vectors based on exact word overlap.',
        'Dense embeddings compress meaning into fixed-size float arrays (e.g., 384 or 1536 dims).',
        'Hybrid search combines both for best recall on error codes + natural-language questions.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'q', label: 'Query Text', sublabel: '"DB slow"', x: 102, y: 135, tone: 'stone', w: 126 },
        { id: 'tfidf', label: 'TF-IDF', sublabel: 'sparse [0,1,0,0..]', x: 344, y: 74, tone: 'coral', w: 158, h: 52 },
        { id: 'emb', label: 'Embedding', sublabel: 'dense [0.21,-0.8..]', x: 344, y: 196, tone: 'sage', w: 158, h: 52 },
        { id: 'hit', label: 'Match Result', sublabel: '"query latency"', x: 626, y: 196, tone: 'mint', w: 148, h: 52 },
      ],
      edges: [
        { id: 'e1', from: 'q', to: 'tfidf', label: 'exact', curve: -12 },
        { id: 'e2', from: 'q', to: 'emb', label: 'semantic', curve: 12 },
        { id: 'e3', from: 'emb', to: 'hit', label: 'nearest' },
      ],
      steps: [
        {
          title: 'Same phrase enters both encoders',
          caption: 'A user searches "DB slow" while the runbook says "Postgres query latency".',
          activeNodes: ['q'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: 'words', tone: 'coral' },
            { edgeId: 'e2', label: 'meaning', tone: 'sage' },
          ],
          state: { query: 'DB slow', doc: 'Postgres query latency' },
          changedKeys: ['query', 'doc'],
        },
        {
          title: 'Sparse misses synonym, dense finds it',
          caption: 'TF-IDF sees zero shared words; the embedding model places both vectors close together.',
          activeNodes: ['emb', 'hit'],
          visitedNodes: ['q', 'tfidf'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'sim: 0.89' },
          badge: 'Semantic hit',
          state: { tfidf_score: 0.0, embedding_score: 0.89 },
          changedKeys: ['tfidf_score', 'embedding_score'],
        },
      ],
      code: {
        filename: 'embedding_vector.py',
        snippet: `from pydantic import BaseModel

class VectorRecord(BaseModel):
    text: str
    vector: list[float]

def dims(record: VectorRecord) -> int:
    return len(record.vector)

item = VectorRecord(text="DB slow", vector=[0.21, -0.82, 0.44])
print(f"{item.text} -> {dims(item)}-d vector")

# Expected Output:
# DB slow -> 3-d vector`,
        note: 'Always use the exact same embedding model to encode documents and search queries.',
      },
      comparison: {
        headers: ['Feature', 'TF-IDF (Sparse)', 'Embeddings (Dense)'],
        rows: [
          ['Dimensions', 'Vocab size (10k–100k)', 'Fixed (384–1536)'],
          ['Synonyms', 'Misses them', 'Captures meaning'],
          ['Exact codes', 'Strong (e.g., ERR-502)', 'Can blur rare IDs'],
        ],
      },
      quiz: {
        question: 'Why must you embed queries with the same model used to index your documents?',
        options: [
          'Different models live in completely incompatible vector spaces',
          'To satisfy Python typing rules',
          'Otherwise JSON serialization fails',
        ],
        correctIndex: 0,
        explanation: 'Similarity scores are meaningless unless both vectors share the same model’s coordinate space.',
      },
      sourceRef: '05_GenerativeAI/03_Data_Representation/01_Data_Representation_and_Vectorization.md',
    },
    {
      id: 'genai-m3-l2-cosine',
      moduleId: 'genai-m3-embeddings',
      order: 2,
      title: 'Cosine Similarity Search',
      shortTitle: 'Cosine Similarity',
      duration: '3 min',
      tagline: 'Measure the angle between two vectors: 1.0 points the same way, 0.0 is unrelated, and -1.0 is opposite.',
      analogy: {
        title: 'Two Compass Needles',
        body: 'You care about whether two arrows point in the same direction (topic), not how long the document happens to be.',
      },
      keyTakeaways: [
        'Cosine similarity compares direction, making it invariant to document length.',
        'Range is [-1, 1]; values close to 1 mean strong semantic match.',
        'Vector stores run fast top-k nearest-neighbor search using cosine or dot product.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'vec', label: 'Query Vector', sublabel: '[0.8, 0.6]', x: 112, y: 130, tone: 'sky', w: 134 },
        { id: 'calc', label: 'cosine(A, B)', sublabel: '(A·B)/(‖A‖‖B‖)', x: 374, y: 130, tone: 'amber', kind: 'router', w: 150 },
        { id: 'top', label: 'Top-K Docs', sublabel: '0.96, 0.89', x: 642, y: 130, tone: 'sage', w: 134 },
      ],
      edges: [
        { id: 'e1', from: 'vec', to: 'calc', label: 'compare' },
        { id: 'e2', from: 'calc', to: 'top', label: 'rank' },
      ],
      steps: [
        {
          title: 'Query vector compared to candidates',
          caption: 'The retriever measures the angle between the query and each stored chunk vector.',
          activeNodes: ['vec', 'calc'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'A · B' },
          state: { candidates: 3, metric: 'cosine' },
          changedKeys: ['candidates', 'metric'],
        },
        {
          title: 'Top-K ranked chunks returned',
          caption: 'Only the highest-scoring chunks enter the LLM prompt—keeping cost low and accuracy high.',
          activeNodes: ['top'],
          visitedNodes: ['vec', 'calc'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'top_k=2' },
          badge: '0.96 match',
          state: { top_k: ['runbook_tls.md (0.96)', 'gateway_cfg.md (0.89)'] },
          changedKeys: ['top_k'],
        },
      ],
      code: {
        filename: 'cosine_sim.py',
        snippet: `import math
from pydantic import BaseModel

class Pair(BaseModel):
    a: list[float]
    b: list[float]

def cosine(p: Pair) -> float:
    dot = sum(x * y for x, y in zip(p.a, p.b))
    mag = math.hypot(*p.a) * math.hypot(*p.b)
    return round(dot / mag, 3)

print(cosine(Pair(a=[0.8, 0.6], b=[0.82, 0.57])))

# Expected Output:
# 0.999`,
        note: 'When vectors are unit-normalized, cosine similarity simplifies directly to the dot product.',
      },
      quiz: {
        question: 'Which cosine similarity score indicates the strongest semantic match?',
        options: ['0.96', '0.02', '-0.85'],
        correctIndex: 0,
        explanation: 'Scores closest to +1.0 indicate two vectors point in nearly the exact same direction.',
      },
      sourceRef: '05_GenerativeAI/04_Rag_Implementation/02_embedding_models/embedding_models.ipynb',
    },
  ],
};
