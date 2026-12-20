import { UMAP } from 'umap-js';
import type { SimilarityHit, Vector2DPoint } from '../../types/rag';

const MIN_POINTS_FOR_UMAP = 3;

/** Deterministic Mulberry32 PRNG so UMAP plots stay stable across re-renders. */
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function projectRawUmap(vectors: number[][]): { x: number; y: number }[] {
  if (vectors.length < MIN_POINTS_FOR_UMAP) return [];
  const optimalNeighbors = Math.min(15, Math.max(2, Math.floor(vectors.length / 2)));
  const nNeighbors = Math.min(optimalNeighbors, Math.max(2, vectors.length - 1));
  if (vectors.length <= nNeighbors) return [];

  // Guard against all-zero vectors which can break cosine/euclidean UMAP distance
  const safeVectors = vectors.map((vec) =>
    vec.every((v) => v === 0) ? vec.map((_, i) => (i === 0 ? 1e-6 : 0)) : vec
  );

  const umap = new UMAP({
    nComponents: 2,
    nNeighbors,
    minDist: 0.1,
    spread: 1.0,
    nEpochs: 120,
    random: createSeededRandom(42),
  });

  const coords = umap.fit(safeVectors);
  return coords.map(([x, y]) => ({
    x: Number.isFinite(x) ? x : 0,
    y: Number.isFinite(y) ? y : 0,
  }));
}

export function projectChunks2D(vectors: number[][]): Vector2DPoint[] {
  if (vectors.length < MIN_POINTS_FOR_UMAP) return [];
  try {
    return projectRawUmap(vectors).map((pt, idx) => ({
      ...pt,
      title: `Chunk ${idx + 1}`,
      kind: 'chunk',
      chunkIndex: idx,
    }));
  } catch {
    return [];
  }
}

export function projectSearch2D(
  queryVector: number[],
  chunkVectors: number[][],
  queryLabel: string,
  similarities: SimilarityHit[]
): Vector2DPoint[] {
  if (queryVector.length === 0 || chunkVectors.length === 0) return [];
  const combined = [queryVector, ...chunkVectors];
  if (combined.length < MIN_POINTS_FOR_UMAP) return [];

  const scoreMap = new Map<number, number>();
  for (const hit of similarities) scoreMap.set(hit.index, hit.score);

  try {
    return projectRawUmap(combined).map((pt, idx) => {
      if (idx === 0) {
        return {
          ...pt,
          title: queryLabel.trim() || 'Query',
          kind: 'query',
        };
      }
      const chunkIndex = idx - 1;
      return {
        ...pt,
        title: `Chunk ${chunkIndex + 1}`,
        kind: 'chunk',
        chunkIndex,
        score: scoreMap.get(chunkIndex),
      };
    });
  } catch {
    return [];
  }
}
