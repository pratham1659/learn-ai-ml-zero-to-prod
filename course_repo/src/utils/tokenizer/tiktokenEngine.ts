import { MODEL_BY_ID } from '../../data/tokenizerCatalog';
import type {
  ChatMessageRow,
  TiktokenEncodingName,
  TokenizeResult,
  TokenizerModelId,
  TokenSegment,
} from '../../types/tokenizer';

const JS_TIKTOKEN_CDN = 'https://cdn.jsdelivr.net/npm/js-tiktoken@1.0.21/lite/+esm';
const RANK_BASE_URL = 'https://tiktoken.pages.dev/js';
const CACHE_NAME = 'tiktokenizer-ranks-v1';

interface RawRankFile {
  pat_str: string;
  special_tokens: Record<string, number>;
  bpe_ranks: string;
}

interface JsTiktokenInstance {
  encode(text: string, allowedSpecial?: 'all' | string[]): number[];
  decode(tokens: number[]): string;
}

interface JsTiktokenModule {
  Tiktoken: new (
    ranks: RawRankFile,
    extendedSpecialTokens?: Record<string, number>
  ) => JsTiktokenInstance;
}

const modulePromiseRef: { current: Promise<JsTiktokenModule> | null } = { current: null };
const rankCache = new Map<TiktokenEncodingName, Promise<RawRankFile>>();
const encoderCache = new Map<string, JsTiktokenInstance>();
const utf8Encoder = new TextEncoder();

const graphemeSegmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

function splitGraphemes(text: string): string[] {
  if (!graphemeSegmenter) return Array.from(text);
  return Array.from(graphemeSegmenter.segment(text), (s) => s.segment);
}

async function loadJsTiktoken(): Promise<JsTiktokenModule> {
  if (!modulePromiseRef.current) {
    modulePromiseRef.current = import(
      /* @vite-ignore */ JS_TIKTOKEN_CDN
    ) as Promise<JsTiktokenModule>;
  }
  return modulePromiseRef.current;
}

async function fetchRankFile(encoding: TiktokenEncodingName): Promise<RawRankFile> {
  const cached = rankCache.get(encoding);
  if (cached) return cached;

  const url = `${RANK_BASE_URL}/${encoding}.json`;
  const promise = (async () => {
    if (typeof caches !== 'undefined') {
      try {
        const store = await caches.open(CACHE_NAME);
        const hit = await store.match(url);
        if (hit) return (await hit.json()) as RawRankFile;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status} loading ${encoding}`);
        const clone = res.clone();
        const data = (await res.json()) as RawRankFile;
        store.put(url, clone).catch(() => undefined);
        return data;
      } catch {
        // Fallback to direct fetch if Cache API is blocked (e.g. private mode)
      }
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} loading ${encoding}`);
    return (await res.json()) as RawRankFile;
  })();

  rankCache.set(encoding, promise);
  promise.catch(() => rankCache.delete(encoding));
  return promise;
}

function getCacheKey(encoding: TiktokenEncodingName, specialTokens?: Record<string, number>) {
  return specialTokens ? `${encoding}+chat` : encoding;
}

export async function loadExactEncoder(
  encoding: TiktokenEncodingName,
  specialTokens?: Record<string, number>
): Promise<JsTiktokenInstance> {
  const key = getCacheKey(encoding, specialTokens);
  const existing = encoderCache.get(key);
  if (existing) return existing;

  const [mod, rank] = await Promise.all([loadJsTiktoken(), fetchRankFile(encoding)]);
  const enc = new mod.Tiktoken(rank, specialTokens);
  encoderCache.set(key, enc);
  return enc;
}

export function isEncoderCached(
  encoding: TiktokenEncodingName,
  specialTokens?: Record<string, number>
): boolean {
  return encoderCache.has(getCacheKey(encoding, specialTokens));
}

function buildSpecialSet(
  encoding: TiktokenEncodingName,
  extra?: Record<string, number>
): Set<string> {
  const set = new Set<string>(['<|endoftext|>', '<|endofprompt|>']);
  if (encoding === 'cl100k_base' || encoding === 'p50k_edit') {
    set.add('<|fim_prefix|>');
    set.add('<|fim_middle|>');
    set.add('<|fim_suffix|>');
  }
  if (extra) {
    for (const k of Object.keys(extra)) set.add(k);
  }
  return set;
}

export function tokenizeWithExactEncoder(
  enc: JsTiktokenInstance,
  text: string,
  modelId: TokenizerModelId,
  encoding: TiktokenEncodingName,
  specialTokens?: Record<string, number>
): TokenizeResult {
  if (!text) {
    return { modelId, encoding, tokens: [], segments: [], count: 0, source: 'exact' };
  }

  const tokens = enc.encode(text, 'all');
  const specialSet = buildSpecialSet(encoding, specialTokens);
  const segments: TokenSegment[] = [];

  let remainingGraphemes = splitGraphemes(text);
  let tokenAcc: { id: number; idx: number }[] = [];
  let rawIdsAcc: number[] = [];

  for (let idx = 0; idx < tokens.length; idx++) {
    const id = tokens[idx];
    rawIdsAcc.push(id);
    tokenAcc.push({ id, idx });

    const decoded = enc.decode(rawIdsAcc);
    if (!decoded.includes('\uFFFD')) {
      const segGraphemes = splitGraphemes(decoded);
      if (
        segGraphemes.length > 0 &&
        segGraphemes.every((g, i) => remainingGraphemes[i] === g)
      ) {
        segments.push({
          text: decoded,
          tokens: tokenAcc,
          isSpecial: tokenAcc.length === 1 && specialSet.has(decoded),
        });
        tokenAcc = [];
        rawIdsAcc = [];
        remainingGraphemes = remainingGraphemes.slice(segGraphemes.length);
      } else if (idx === tokens.length - 1 || decoded.length > 16) {
        segments.push({
          text: decoded,
          tokens: tokenAcc,
          isSpecial: tokenAcc.length === 1 && specialSet.has(decoded),
        });
        tokenAcc = [];
        rawIdsAcc = [];
        remainingGraphemes = remainingGraphemes.slice(Math.max(1, segGraphemes.length));
      }
    }
  }

  if (tokenAcc.length > 0) {
    const decoded = enc.decode(rawIdsAcc);
    segments.push({
      text: decoded,
      tokens: tokenAcc,
      isSpecial: tokenAcc.length === 1 && specialSet.has(decoded),
    });
  }

  return {
    modelId,
    encoding,
    tokens,
    segments,
    count: tokens.length,
    source: 'exact',
  };
}

function stableHashId(piece: string, mod: number): number {
  let h = 2166136261;
  for (let i = 0; i < piece.length; i++) {
    h ^= piece.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % mod;
}

const FALLBACK_REGEX =
  /<\|[a-z_]+\|>| ?[A-Za-z]{1,6}|[0-9]{1,3}| ?[^\sA-Za-z0-9]+|\s*\n+|\s+/g;

export function fallbackTokenize(
  text: string,
  modelId: TokenizerModelId,
  encoding: TiktokenEncodingName
): TokenizeResult {
  if (!text) {
    return { modelId, encoding, tokens: [], segments: [], count: 0, source: 'fallback' };
  }

  const vocabMod =
    encoding === 'o200k_base' ? 200000 : encoding === 'cl100k_base' ? 100256 : 50256;
  const spec = MODEL_BY_ID[modelId];
  const matches = text.match(FALLBACK_REGEX) ?? [];
  const tokens: number[] = [];
  const segments: TokenSegment[] = [];

  for (let i = 0; i < matches.length; i++) {
    const piece = matches[i];
    const specialId = spec?.specialTokens?.[piece];
    const isSpecial = specialId !== undefined || /^<\|[a-z_]+\|>$/.test(piece);
    const id = specialId ?? stableHashId(piece, vocabMod);
    tokens.push(id);
    segments.push({
      text: piece,
      tokens: [{ id, idx: i }],
      isSpecial,
    });
  }

  return {
    modelId,
    encoding,
    tokens,
    segments,
    count: tokens.length,
    source: 'fallback',
  };
}

export function encodeWhitespace(str: string): string {
  return str
    .replaceAll(' ', '⋅')
    .replaceAll('\t', '→')
    .replaceAll('\r\n', '↵\n')
    .replaceAll('\r', '\\r')
    .replaceAll('\n', '↵\n');
}

export function formatChatTemplate(
  messages: ChatMessageRow[],
  modelId: TokenizerModelId
): string {
  const isGpt35 = modelId === 'gpt-3.5-turbo';
  const msgSep = isGpt35 ? '\n' : '';
  const roleSep = isGpt35 ? '\n' : '<|im_sep|>';

  const formatted = messages.map((msg) => {
    const header = msg.role === 'custom' && msg.name.trim() ? msg.name.trim() : msg.role;
    return `<|im_start|>${header}${roleSep}${msg.content}<|im_end|>`;
  });

  formatted.push(`<|im_start|>assistant${roleSep}`);
  return formatted.join(msgSep);
}

export function utf8ByteLength(text: string): number {
  return utf8Encoder.encode(text).length;
}
