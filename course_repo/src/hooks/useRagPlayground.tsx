import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_SYSTEM_PROMPT_TEMPLATE,
  DEFAULT_USER_PROMPT_TEMPLATE,
  RAG_SAMPLE_PRESETS,
} from '../data/ragSamples';
import type {
  EmbeddingEngineMode,
  RagChunk,
  SeparatorSpec,
  SimilarityHit,
  SplitStrategy,
  WorkerResponse,
} from '../types/rag';
import { embedLocallyTfidf } from '../utils/rag/embedder';
import {
  DEFAULT_FIXED_SEPARATOR,
  DEFAULT_RECURSIVE_SEPARATORS,
} from '../utils/rag/separators';
import { buildTopContext, rankSimilarities, type ContextExcerpt } from '../utils/rag/similarity';
import { splitDocumentText } from '../utils/rag/splitText';

export interface ModelFileProgress {
  file: string;
  progress: number;
  status: 'initiate' | 'progress' | 'done';
}

interface RagPlaygroundContextValue {
  presetId: string;
  selectPreset: (id: string) => void;
  sourceText: string;
  setSourceText: (text: string) => void;
  strategy: SplitStrategy;
  setStrategy: (s: SplitStrategy) => void;
  chunkSize: number;
  setChunkSize: (n: number) => void;
  overlap: number;
  setOverlap: (n: number) => void;
  parentChunkSize: number;
  setParentChunkSize: (n: number) => void;
  fixedSeparator: SeparatorSpec;
  setFixedSeparator: (sep: SeparatorSpec) => void;
  resetFixedSeparator: () => void;
  recursiveSeparators: SeparatorSpec[];
  addRecursiveSeparator: (sep: SeparatorSpec) => void;
  removeRecursiveSeparator: (char: string) => void;
  resetRecursiveSeparators: () => void;
  chunks: RagChunk[];
  hoveredChunkIndex: number | null;
  setHoveredChunkIndex: (idx: number | null) => void;

  // Embedding engine (hybrid: instant TF-IDF + optional Arctic-Embed Web Worker)
  engineMode: EmbeddingEngineMode;
  setEngineMode: (mode: EmbeddingEngineMode) => void;
  arcticStatus: 'idle' | 'loading' | 'ready' | 'embedding' | 'error';
  arcticError: string | null;
  arcticFiles: ModelFileProgress[];
  arcticEmbedProgress: { completed: number; total: number } | null;
  loadArcticModel: () => void;
  chunkVectors: number[][];
  queryVector: number[];
  vectorDimensions: number;
  tfidfVocab: string[];
  vectorsAreStale: boolean;

  // Semantic Search
  query: string;
  setQuery: (q: string) => void;
  similarities: SimilarityHit[];

  // Context Generation (100% backend-free)
  topContext: ContextExcerpt[];
  systemPrompt: string;
  setSystemPrompt: (s: string) => void;
  userPrompt: string;
  setUserPrompt: (s: string) => void;
  resetPrompts: () => void;
  temperature: number;
  setTemperature: (t: number) => void;
  maxTokens: number;
  setMaxTokens: (m: number) => void;
}

const RagPlaygroundContext = createContext<RagPlaygroundContextValue | null>(null);

export function RagPlaygroundProvider({ children }: { children: ReactNode }) {
  const initialPreset = RAG_SAMPLE_PRESETS[0];
  const [presetId, setPresetId] = useState(initialPreset.id);
  const [sourceText, setSourceText] = useState(initialPreset.text);
  const [strategy, setStrategy] = useState<SplitStrategy>('recursive-character');
  const [chunkSize, setChunkSize] = useState(320);
  const [overlap, setOverlap] = useState(40);
  const [parentChunkSize, setParentChunkSize] = useState(720);
  const [fixedSeparator, setFixedSeparator] = useState<SeparatorSpec>(DEFAULT_FIXED_SEPARATOR);
  const [recursiveSeparators, setRecursiveSeparators] = useState<SeparatorSpec[]>(
    DEFAULT_RECURSIVE_SEPARATORS
  );
  const [hoveredChunkIndex, setHoveredChunkIndex] = useState<number | null>(null);

  const [engineMode, setEngineModeState] = useState<EmbeddingEngineMode>('tfidf');
  const [arcticStatus, setArcticStatus] = useState<'idle' | 'loading' | 'ready' | 'embedding' | 'error'>('idle');
  const [arcticError, setArcticError] = useState<string | null>(null);
  const [arcticFiles, setArcticFiles] = useState<ModelFileProgress[]>([]);
  const [arcticEmbedProgress, setArcticEmbedProgress] = useState<{
    completed: number;
    total: number;
  } | null>(null);
  const [arcticBlockVectors, setArcticBlockVectors] = useState<number[][]>([]);
  const [arcticBlockTexts, setArcticBlockTexts] = useState<string[]>([]);
  const [arcticQueryVector, setArcticQueryVector] = useState<number[]>([]);
  const workerRef = useRef<Worker | null>(null);
  const reqIdRef = useRef(0);
  const latestBlocksReqRef = useRef(0);
  const latestQueryReqRef = useRef(0);

  const [query, setQuery] = useState(initialPreset.defaultQuery);
  const [temperature, setTemperature] = useState(0.3);
  const [maxTokens, setMaxTokens] = useState(1000);

  const chunks = useMemo(
    () =>
      splitDocumentText(sourceText, strategy, {
        chunkSize,
        overlap,
        parentChunkSize,
        fixedSeparator,
        recursiveSeparators,
      }),
    [sourceText, strategy, chunkSize, overlap, parentChunkSize, fixedSeparator, recursiveSeparators]
  );

  const chunkTexts = useMemo(() => chunks.map((c) => c.text), [chunks]);

  // Instant zero-dependency TF-IDF vectors (always available immediately)
  const localEmbedding = useMemo(() => {
    if (chunkTexts.length === 0) {
      return {
        chunkVectors: [] as number[][],
        queryVector: [] as number[],
        dimensions: 0,
        vocab: [] as string[],
      };
    }
    return embedLocallyTfidf(chunkTexts, query);
  }, [chunkTexts, query]);

  const ensureWorker = useCallback(() => {
    if (workerRef.current) return workerRef.current;
    const worker = new Worker(
      new URL('../workers/ragEmbedding.worker.ts', import.meta.url),
      { type: 'module' }
    );
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;
      if (msg.type === 'progress' && msg.progress) {
        const { file, progress, status } = msg.progress;
        if (file) {
          setArcticFiles((prev) => {
            const idx = prev.findIndex((item) => item.file === file);
            const nextStatus: ModelFileProgress['status'] =
              status === 'done' || status === 'ready' ? 'done' : status === 'initiate' ? 'initiate' : 'progress';
            const nextItem: ModelFileProgress = {
              file,
              progress: nextStatus === 'done' ? 100 : Math.round(progress ?? 0),
              status: nextStatus,
            };
            if (idx === -1) return [...prev, nextItem];
            const copy = [...prev];
            copy[idx] = nextItem;
            return copy;
          });
        }
        return;
      }
      if (msg.type === 'embed-progress' && msg.target === 'blocks') {
        if (msg.requestId === latestBlocksReqRef.current && msg.total && msg.completed !== undefined) {
          setArcticEmbedProgress({ completed: msg.completed, total: msg.total });
        }
        return;
      }
      if (msg.type === 'ready') {
        setArcticStatus('ready');
        setArcticError(null);
        return;
      }
      if (msg.type === 'embedded') {
        if (msg.target === 'blocks' && msg.vectors && msg.texts) {
          if (msg.requestId !== latestBlocksReqRef.current) return;
          setArcticBlockVectors(msg.vectors);
          setArcticBlockTexts(msg.texts);
          setArcticEmbedProgress(null);
          setArcticStatus('ready');
          setArcticError(null);
        } else if (msg.target === 'query' && msg.vectors) {
          if (msg.requestId !== latestQueryReqRef.current) return;
          setArcticQueryVector(msg.vectors[0] ?? []);
          setArcticError(null);
        }
        return;
      }
      if (msg.type === 'error') {
        setArcticEmbedProgress(null);
        setArcticStatus('error');
        setArcticError(msg.message ?? 'Browser embedding error');
      }
    };
    workerRef.current = worker;
    return worker;
  }, []);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const loadArcticModel = useCallback(() => {
    setEngineModeState('arctic-embed');
    setArcticError(null);
    if (arcticStatus === 'ready' || arcticStatus === 'embedding' || arcticStatus === 'loading') {
      return;
    }
    setArcticStatus('loading');
    const worker = ensureWorker();
    worker.postMessage({ type: 'load' });
  }, [arcticStatus, ensureWorker]);

  const setEngineMode = useCallback(
    (mode: EmbeddingEngineMode) => {
      setEngineModeState(mode);
      if (mode === 'arctic-embed' && arcticStatus === 'idle') {
        loadArcticModel();
      }
    },
    [arcticStatus, loadArcticModel]
  );

  const arcticVectorsMatch =
    chunkTexts.length > 0 &&
    arcticBlockTexts.length === chunkTexts.length &&
    chunkTexts.every((t, i) => t === arcticBlockTexts[i]);

  // Re-embed chunks in worker when Arctic-Embed is active and chunks change
  useEffect(() => {
    if (engineMode !== 'arctic-embed' || arcticStatus !== 'ready') return;
    if (chunkTexts.length === 0 || arcticVectorsMatch) return;
    const id = window.setTimeout(() => {
      const worker = ensureWorker();
      reqIdRef.current += 1;
      latestBlocksReqRef.current = reqIdRef.current;
      setArcticEmbedProgress({ completed: 0, total: chunkTexts.length });
      setArcticStatus('embedding');
      worker.postMessage({
        type: 'embed',
        requestId: reqIdRef.current,
        target: 'blocks',
        texts: chunkTexts,
      });
    }, 350);
    return () => window.clearTimeout(id);
  }, [engineMode, arcticStatus, chunkTexts, arcticVectorsMatch, ensureWorker]);

  // Re-embed query in worker (debounced) once model is loaded and chunks are ready
  useEffect(() => {
    if (engineMode !== 'arctic-embed' || arcticStatus !== 'ready' || !arcticVectorsMatch) return;
    if (!query.trim()) {
      setArcticQueryVector([]);
      return;
    }
    const id = window.setTimeout(() => {
      const worker = ensureWorker();
      reqIdRef.current += 1;
      latestQueryReqRef.current = reqIdRef.current;
      worker.postMessage({
        type: 'embed',
        requestId: reqIdRef.current,
        target: 'query',
        texts: [query],
      });
    }, 450);
    return () => window.clearTimeout(id);
  }, [engineMode, arcticStatus, arcticVectorsMatch, query, ensureWorker]);

  const usingArctic = engineMode === 'arctic-embed' && arcticVectorsMatch;
  const chunkVectors = usingArctic ? arcticBlockVectors : engineMode === 'tfidf' ? localEmbedding.chunkVectors : [];
  const queryVector = usingArctic ? arcticQueryVector : engineMode === 'tfidf' ? localEmbedding.queryVector : [];
  const vectorDimensions =
    chunkVectors[0]?.length ?? (engineMode === 'tfidf' ? localEmbedding.dimensions : 0);
  const vectorsAreStale = engineMode === 'arctic-embed' && chunkTexts.length > 0 && !arcticVectorsMatch;

  const similarities = useMemo(
    () => rankSimilarities(queryVector, chunkVectors),
    [queryVector, chunkVectors]
  );

  const topContext = useMemo(
    () => buildTopContext(chunks, similarities, strategy === 'parent-child', 3),
    [chunks, similarities, strategy]
  );

  const combinedContextText = useMemo(
    () => topContext.map((c) => `[${c.label}]\n${c.text}`).join('\n\n'),
    [topContext]
  );

  const [systemPrompt, setSystemPrompt] = useState(() =>
    DEFAULT_SYSTEM_PROMPT_TEMPLATE(combinedContextText)
  );
  const [userPrompt, setUserPrompt] = useState(() => DEFAULT_USER_PROMPT_TEMPLATE(query));

  useEffect(() => {
    setSystemPrompt(DEFAULT_SYSTEM_PROMPT_TEMPLATE(combinedContextText));
  }, [combinedContextText]);

  useEffect(() => {
    setUserPrompt(DEFAULT_USER_PROMPT_TEMPLATE(query));
  }, [query]);

  const resetPrompts = useCallback(() => {
    setSystemPrompt(DEFAULT_SYSTEM_PROMPT_TEMPLATE(combinedContextText));
    setUserPrompt(DEFAULT_USER_PROMPT_TEMPLATE(query));
  }, [combinedContextText, query]);

  const selectPreset = useCallback((id: string) => {
    const preset = RAG_SAMPLE_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setPresetId(preset.id);
    setSourceText(preset.text);
    setQuery(preset.defaultQuery);
    setHoveredChunkIndex(null);
  }, []);

  const addRecursiveSeparator = useCallback((sep: SeparatorSpec) => {
    setRecursiveSeparators((prev) =>
      prev.some((item) => item.char === sep.char) ? prev : [...prev, sep]
    );
  }, []);

  const removeRecursiveSeparator = useCallback((char: string) => {
    setRecursiveSeparators((prev) =>
      prev.length <= 1 ? prev : prev.filter((item) => item.char !== char)
    );
  }, []);

  const resetRecursiveSeparators = useCallback(() => {
    setRecursiveSeparators(DEFAULT_RECURSIVE_SEPARATORS);
  }, []);

  const resetFixedSeparator = useCallback(() => {
    setFixedSeparator(DEFAULT_FIXED_SEPARATOR);
  }, []);

  const value: RagPlaygroundContextValue = {
    presetId,
    selectPreset,
    sourceText,
    setSourceText,
    strategy,
    setStrategy,
    chunkSize,
    setChunkSize,
    overlap,
    setOverlap,
    parentChunkSize,
    setParentChunkSize,
    fixedSeparator,
    setFixedSeparator,
    resetFixedSeparator,
    recursiveSeparators,
    addRecursiveSeparator,
    removeRecursiveSeparator,
    resetRecursiveSeparators,
    chunks,
    hoveredChunkIndex,
    setHoveredChunkIndex,
    engineMode,
    setEngineMode,
    arcticStatus,
    arcticError,
    arcticFiles,
    arcticEmbedProgress,
    loadArcticModel,
    chunkVectors,
    queryVector,
    vectorDimensions,
    tfidfVocab: localEmbedding.vocab,
    vectorsAreStale,
    query,
    setQuery,
    similarities,
    topContext,
    systemPrompt,
    setSystemPrompt,
    userPrompt,
    setUserPrompt,
    resetPrompts,
    temperature,
    setTemperature,
    maxTokens,
    setMaxTokens,
  };

  return (
    <RagPlaygroundContext.Provider value={value}>
      {children}
    </RagPlaygroundContext.Provider>
  );
}

export function useRagPlayground(): RagPlaygroundContextValue {
  const ctx = useContext(RagPlaygroundContext);
  if (!ctx) {
    throw new Error('useRagPlayground must be used inside RagPlaygroundProvider');
  }
  return ctx;
}
