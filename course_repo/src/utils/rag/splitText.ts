import type { RagChunk, SeparatorSpec, SplitStrategy } from '../../types/rag';

const DEFAULT_PARENT_MULTIPLIER = 2;

function mergeSplits(
  splits: string[],
  separator: string,
  chunkSize: number,
  chunkOverlap: number
): string[] {
  const sepLen = separator.length;
  const docs: string[] = [];
  let current: string[] = [];
  let total = 0;

  for (const part of splits) {
    const partLen = part.length;
    const addedLen = partLen + (current.length > 0 ? sepLen : 0);

    if (total + addedLen > chunkSize && current.length > 0) {
      const joined = current.join(separator).trim();
      if (joined.length > 0) docs.push(joined);

      while (
        total > chunkOverlap ||
        (total + partLen + (current.length > 0 ? sepLen : 0) > chunkSize && total > 0)
      ) {
        const removed = current.shift();
        if (removed === undefined) break;
        total -= removed.length + (current.length > 0 ? sepLen : 0);
      }
    }

    current.push(part);
    total += partLen + (current.length > 1 ? sepLen : 0);
  }

  const tail = current.join(separator).trim();
  if (tail.length > 0) docs.push(tail);
  return docs;
}

function splitFixedCharacter(
  text: string,
  separator: string,
  chunkSize: number,
  chunkOverlap: number
): string[] {
  const safeSize = Math.max(10, chunkSize);
  const safeOverlap = Math.max(0, Math.min(chunkOverlap, safeSize - 1));

  if (separator === '') {
    const step = Math.max(1, safeSize - safeOverlap);
    const out: string[] = [];
    for (let i = 0; i < text.length; i += step) {
      const piece = text.slice(i, i + safeSize);
      if (piece.length > 0) out.push(piece);
      if (i + safeSize >= text.length) break;
    }
    return out;
  }

  const splits = text.split(separator).filter((s) => s.length > 0);
  return mergeSplits(splits, separator, safeSize, safeOverlap);
}

function splitRecursive(
  text: string,
  separators: string[],
  chunkSize: number,
  chunkOverlap: number
): string[] {
  const safeSize = Math.max(10, chunkSize);
  const safeOverlap = Math.max(0, Math.min(chunkOverlap, safeSize - 1));
  const finalChunks: string[] = [];

  let chosenSep = separators[separators.length - 1] ?? '';
  let remainingSeps: string[] = [];

  for (let i = 0; i < separators.length; i++) {
    const sep = separators[i];
    if (sep === '') {
      chosenSep = '';
      remainingSeps = [];
      break;
    }
    if (text.includes(sep)) {
      chosenSep = sep;
      remainingSeps = separators.slice(i + 1);
      break;
    }
  }

  if (chosenSep === '') {
    return splitFixedCharacter(text, '', safeSize, safeOverlap);
  }

  const splits = text.split(chosenSep);
  let goodSplits: string[] = [];

  for (const part of splits) {
    if (part.length <= safeSize) {
      goodSplits.push(part);
      continue;
    }
    if (goodSplits.length > 0) {
      finalChunks.push(...mergeSplits(goodSplits, chosenSep, safeSize, safeOverlap));
      goodSplits = [];
    }
    if (remainingSeps.length === 0) {
      finalChunks.push(part);
    } else {
      finalChunks.push(...splitRecursive(part, remainingSeps, safeSize, safeOverlap));
    }
  }

  if (goodSplits.length > 0) {
    finalChunks.push(...mergeSplits(goodSplits, chosenSep, safeSize, safeOverlap));
  }

  return finalChunks;
}

function computeOverlapSuffix(prevText: string, currText: string, maxCheck: number): string | undefined {
  const limit = Math.min(prevText.length, currText.length, Math.max(0, maxCheck));
  for (let len = limit; len >= 2; len--) {
    if (prevText.endsWith(currText.slice(0, len))) {
      return currText.slice(0, len);
    }
  }
  return undefined;
}

function locateChunks(text: string, chunks: string[], overlapHint: number): RagChunk[] {
  let cursor = 0;
  return chunks.map((chunk, index) => {
    const searchFrom = Math.max(0, cursor - overlapHint);
    let startIndex = text.indexOf(chunk, searchFrom);
    if (startIndex < 0) startIndex = text.indexOf(chunk);
    if (startIndex < 0) startIndex = cursor;
    const endIndex = startIndex + chunk.length;
    cursor = Math.max(cursor, endIndex);

    const prev = index > 0 ? chunks[index - 1] : '';
    const overlapText =
      index > 0 && overlapHint > 0
        ? computeOverlapSuffix(prev, chunk, overlapHint + 24)
        : undefined;

    return {
      index,
      text: chunk,
      startIndex,
      endIndex,
      overlapText,
    };
  });
}

export interface SplitOptions {
  chunkSize: number;
  overlap: number;
  fixedSeparator: SeparatorSpec;
  recursiveSeparators: SeparatorSpec[];
  parentChunkSize?: number;
}

export function splitDocumentText(
  text: string,
  strategy: SplitStrategy,
  options: SplitOptions
): RagChunk[] {
  if (!text.trim()) return [];

  const chunkSize = Math.max(20, options.chunkSize);
  const overlap = Math.max(0, Math.min(options.overlap, chunkSize - 1));
  const sepList =
    options.recursiveSeparators.length > 0
      ? options.recursiveSeparators.map((s) => s.char)
      : ['\n\n', '\n', ' '];

  if (strategy === 'character') {
    const rawChunks = splitFixedCharacter(text, options.fixedSeparator.char, chunkSize, overlap);
    return locateChunks(text, rawChunks, overlap);
  }

  if (strategy === 'recursive-character') {
    const rawChunks = splitRecursive(text, sepList, chunkSize, overlap);
    return locateChunks(text, rawChunks, overlap);
  }

  // Parent-Child: non-overlapping parent blocks split into overlapping child chunks
  const parentSize = Math.max(chunkSize + 20, options.parentChunkSize ?? chunkSize * DEFAULT_PARENT_MULTIPLIER);
  const parentChunks = splitRecursive(text, sepList, parentSize, 0);
  const results: RagChunk[] = [];
  let parentCursor = 0;

  parentChunks.forEach((parentText, parentId) => {
    let parentStart = text.indexOf(parentText, parentCursor);
    if (parentStart < 0) parentStart = parentCursor;
    parentCursor = Math.max(parentCursor, parentStart + parentText.length);

    const children = splitRecursive(parentText, sepList, chunkSize, overlap);
    let childCursor = 0;

    children.forEach((childText, ci) => {
      const searchFrom = Math.max(0, childCursor - overlap);
      let relStart = parentText.indexOf(childText, searchFrom);
      if (relStart < 0) relStart = parentText.indexOf(childText);
      if (relStart < 0) relStart = childCursor;
      const absStart = parentStart + relStart;
      const absEnd = absStart + childText.length;
      childCursor = Math.max(childCursor, relStart + childText.length);

      const prevChild = ci > 0 ? children[ci - 1] : '';
      const overlapText =
        ci > 0 && overlap > 0
          ? computeOverlapSuffix(prevChild, childText, overlap + 24)
          : undefined;

      results.push({
        index: results.length,
        text: childText,
        startIndex: absStart,
        endIndex: absEnd,
        overlapText,
        parentId,
        parentText,
      });
    });
  });

  return results;
}
