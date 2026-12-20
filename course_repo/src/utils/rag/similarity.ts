import type { RagChunk, SimilarityHit } from '../../types/rag';

export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;

  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function rankSimilarities(
  queryVector: number[],
  chunkVectors: number[][]
): SimilarityHit[] {
  if (queryVector.length === 0 || chunkVectors.length === 0) return [];
  return chunkVectors
    .map((vec, index) => ({
      index,
      score: cosineSimilarity(queryVector, vec),
    }))
    .sort((a, b) => b.score - a.score);
}

export interface ContextExcerpt {
  label: string;
  text: string;
  score: number;
  isParent: boolean;
  chunkIndex: number;
}

/** Builds Top-K context for prompt generation; deduplicates parentText in parent-child mode. */
export function buildTopContext(
  chunks: RagChunk[],
  hits: SimilarityHit[],
  useParentContext: boolean,
  limit = 3
): ContextExcerpt[] {
  const topHits = hits.slice(0, limit);
  if (useParentContext) {
    const seen = new Set<number>();
    const out: ContextExcerpt[] = [];
    for (const hit of topHits) {
      const chunk = chunks[hit.index];
      if (!chunk) continue;
      if (chunk.parentId !== undefined && chunk.parentText) {
        if (seen.has(chunk.parentId)) continue;
        seen.add(chunk.parentId);
        out.push({
          label: `Parent #${chunk.parentId + 1} (via Chunk ${hit.index + 1})`,
          text: chunk.parentText,
          score: hit.score,
          isParent: true,
          chunkIndex: hit.index,
        });
      } else {
        out.push({
          label: `Chunk ${hit.index + 1}`,
          text: chunk.text,
          score: hit.score,
          isParent: false,
          chunkIndex: hit.index,
        });
      }
    }
    return out;
  }

  return topHits
    .map((hit) => {
      const chunk = chunks[hit.index];
      if (!chunk) return null;
      return {
        label: `Chunk ${hit.index + 1}`,
        text: chunk.text,
        score: hit.score,
        isParent: false,
        chunkIndex: hit.index,
      };
    })
    .filter((item): item is ContextExcerpt => item !== null);
}
