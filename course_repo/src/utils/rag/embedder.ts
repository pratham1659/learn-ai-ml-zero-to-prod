const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'it', 'its', 'this', 'that', 'these', 'those', 'as', 'if', 'so', 'not',
  'no', 'do', 'does', 'did', 'can', 'could', 'will', 'would', 'should',
  'have', 'has', 'had', 'you', 'your', 'we', 'our', 'they', 'their', 'what',
  'how', 'why', 'when', 'where', 'which', 'who', 'into', 'than', 'then',
]);

function tokenizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function l2Normalize(vec: number[]): number[] {
  let sumSq = 0;
  for (let i = 0; i < vec.length; i++) sumSq += vec[i] * vec[i];
  const norm = Math.sqrt(sumSq);
  if (norm === 0) return vec;
  return vec.map((v) => v / norm);
}

/** Light synonym/stem folding so TF-IDF local demo catches basic variants cleanly. */
function foldToken(token: string): string {
  if (token.endsWith('ies') && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith('ing') && token.length > 5) return token.slice(0, -3);
  if (token.endsWith('tion') && token.length > 6) return token.slice(0, -4);
  if (token.endsWith('ed') && token.length > 4) return token.slice(0, -2);
  if (token.endsWith('s') && token.length > 3 && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}

export interface LocalTfidfModel {
  vocab: string[];
  idf: number[];
}

export function buildLocalTfidfModel(docs: string[]): LocalTfidfModel {
  const df = new Map<string, number>();
  const n = Math.max(1, docs.length);

  for (const doc of docs) {
    const unique = new Set(tokenizeWords(doc).map(foldToken));
    for (const term of unique) {
      df.set(term, (df.get(term) ?? 0) + 1);
    }
  }

  // Keep up to 1024 terms so long 2,000+ word docs keep rare headings & error codes non-zero
  const entries = Array.from(df.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 1024);

  const vocab = entries.map(([term]) => term);
  const idf = entries.map(([, count]) => Math.log((1 + n) / (1 + count)) + 1);
  return { vocab, idf };
}

export function vectorizeWithTfidf(text: string, model: LocalTfidfModel): number[] {
  const counts = new Map<string, number>();
  const tokens = tokenizeWords(text).map(foldToken);
  for (const tok of tokens) {
    counts.set(tok, (counts.get(tok) ?? 0) + 1);
  }

  const vec = model.vocab.map((term, idx) => {
    const tf = counts.get(term) ?? 0;
    if (tf === 0) return 0;
    return (1 + Math.log(tf)) * model.idf[idx];
  });

  return l2Normalize(vec);
}

export function embedLocallyTfidf(chunks: string[], query: string): {
  chunkVectors: number[][];
  queryVector: number[];
  dimensions: number;
  vocab: string[];
} {
  const model = buildLocalTfidfModel(chunks);
  const chunkVectors = chunks.map((text) => vectorizeWithTfidf(text, model));
  const queryVector = vectorizeWithTfidf(query, model);
  return {
    chunkVectors,
    queryVector,
    dimensions: model.vocab.length,
    vocab: model.vocab,
  };
}
