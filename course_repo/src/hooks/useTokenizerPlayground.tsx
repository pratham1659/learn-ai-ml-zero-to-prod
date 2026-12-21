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
  COMPARE_ENCODINGS,
  DEFAULT_CHAT_MESSAGES,
  MODEL_BY_ID,
  TOKENIZER_PRESETS,
} from '../data/tokenizerCatalog';
import type {
  ChatMessageRow,
  EncodingCompareItem,
  TiktokenEncodingName,
  TokenizeResult,
  TokenizerModelId,
} from '../types/tokenizer';
import {
  fallbackTokenize,
  formatChatTemplate,
  isEncoderCached,
  loadExactEncoder,
  tokenizeWithExactEncoder,
} from '../utils/tokenizer/tiktokenEngine';

type EngineStatus = 'idle' | 'loading' | 'ready' | 'error';

interface TokenizerPlaygroundContextValue {
  modelId: TokenizerModelId;
  setModelId: (id: TokenizerModelId) => void;
  inputText: string;
  setInputText: (text: string) => void;
  showWhitespace: boolean;
  setShowWhitespace: (v: boolean) => void;
  chatMessages: ChatMessageRow[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessageRow[]>>;
  resetChatMessages: () => void;
  chatModelId: TokenizerModelId;
  chatFormattedText: string;
  chatRawTextOnly: string;
  engineStatus: EngineStatus;
  engineError: string | null;
  result: TokenizeResult;
  chatResult: TokenizeResult;
  chatRawResult: TokenizeResult;
  compareItems: EncodingCompareItem[];
  triggerCompareLoad: () => void;
  hoveredIdx: number | null;
  setHoveredIdx: (idx: number | null) => void;
}

const TokenizerPlaygroundContext = createContext<TokenizerPlaygroundContextValue | null>(null);

export function TokenizerPlaygroundProvider({ children }: { children: ReactNode }) {
  const [modelId, setModelId] = useState<TokenizerModelId>('gpt-4o');
  const [inputText, setInputText] = useState<string>(TOKENIZER_PRESETS[0].text);
  const [showWhitespace, setShowWhitespace] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessageRow[]>(DEFAULT_CHAT_MESSAGES);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const [engineStatus, setEngineStatus] = useState<EngineStatus>('idle');
  const [engineError, setEngineError] = useState<string | null>(null);
  const [encoderVersion, setEncoderVersion] = useState(0);
  const [compareLoaded, setCompareLoaded] = useState(false);

  const activeSpec = MODEL_BY_ID[modelId];
  const chatModelId: TokenizerModelId = activeSpec.isChat ? modelId : 'gpt-4o';
  const chatSpec = MODEL_BY_ID[chatModelId];

  const encoderRef = useRef<
    Map<string, Awaited<ReturnType<typeof loadExactEncoder>>>
  >(new Map());
  const compareStatusRef = useRef<
    Partial<Record<TiktokenEncodingName, EngineStatus>>
  >({});

  const ensureEncoder = useCallback(
    async (encoding: TiktokenEncodingName, specialTokens?: Record<string, number>) => {
      const key = specialTokens ? `${encoding}+chat` : encoding;
      if (encoderRef.current.has(key)) return encoderRef.current.get(key)!;
      const enc = await loadExactEncoder(encoding, specialTokens);
      encoderRef.current.set(key, enc);
      return enc;
    },
    []
  );

  // Lazy-load the active model's exact tiktoken encoder (cached across tab switches)
  useEffect(() => {
    let cancelled = false;
    const key = activeSpec.specialTokens ? `${activeSpec.encoding}+chat` : activeSpec.encoding;

    if (encoderRef.current.has(key) || isEncoderCached(activeSpec.encoding, activeSpec.specialTokens)) {
      setEngineStatus('ready');
      setEngineError(null);
      if (!encoderRef.current.has(key)) {
        ensureEncoder(activeSpec.encoding, activeSpec.specialTokens)
          .then(() => {
            if (!cancelled) setEncoderVersion((v) => v + 1);
          })
          .catch(() => undefined);
      }
      return;
    }

    setEngineStatus('loading');
    setEngineError(null);
    ensureEncoder(activeSpec.encoding, activeSpec.specialTokens)
      .then(() => {
        if (cancelled) return;
        setEngineStatus('ready');
        setEncoderVersion((v) => v + 1);
      })
      .catch((err) => {
        if (cancelled) return;
        setEngineStatus('error');
        setEngineError(
          err instanceof Error
            ? `${err.message} — using instant offline approximation.`
            : 'CDN unavailable — using instant offline approximation.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [activeSpec.encoding, activeSpec.specialTokens, ensureEncoder]);

  // Also ensure the chat encoder is loaded if user switches to Chat Template from a base encoding
  useEffect(() => {
    if (chatSpec.id === activeSpec.id) return;
    let cancelled = false;
    ensureEncoder(chatSpec.encoding, chatSpec.specialTokens)
      .then(() => {
        if (!cancelled) setEncoderVersion((v) => v + 1);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [activeSpec.id, chatSpec.encoding, chatSpec.id, chatSpec.specialTokens, ensureEncoder]);

  const triggerCompareLoad = useCallback(() => {
    setCompareLoaded(true);
    for (const item of COMPARE_ENCODINGS) {
      if (encoderRef.current.has(item.encoding)) {
        compareStatusRef.current[item.encoding] = 'ready';
        continue;
      }
      if (compareStatusRef.current[item.encoding] === 'loading') continue;
      compareStatusRef.current[item.encoding] = 'loading';
      setEncoderVersion((v) => v + 1);
      ensureEncoder(item.encoding)
        .then(() => {
          compareStatusRef.current[item.encoding] = 'ready';
          setEncoderVersion((v) => v + 1);
        })
        .catch(() => {
          compareStatusRef.current[item.encoding] = 'error';
          setEncoderVersion((v) => v + 1);
        });
    }
  }, [ensureEncoder]);

  const tokenizeSafe = useCallback(
    (text: string, targetModelId: TokenizerModelId): TokenizeResult => {
      const spec = MODEL_BY_ID[targetModelId];
      const key = spec.specialTokens ? `${spec.encoding}+chat` : spec.encoding;
      const enc = encoderRef.current.get(key);
      if (enc) {
        try {
          return tokenizeWithExactEncoder(
            enc,
            text,
            spec.id,
            spec.encoding,
            spec.specialTokens
          );
        } catch {
          // Fall through safely to offline estimate
        }
      }
      return fallbackTokenize(text, spec.id, spec.encoding);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [encoderVersion]
  );

  const result = useMemo(
    () => tokenizeSafe(inputText, modelId),
    [inputText, modelId, tokenizeSafe]
  );

  const chatFormattedText = useMemo(
    () => formatChatTemplate(chatMessages, chatModelId),
    [chatMessages, chatModelId]
  );

  const chatRawTextOnly = useMemo(
    () => chatMessages.map((m) => m.content).join('\n'),
    [chatMessages]
  );

  const chatResult = useMemo(
    () => tokenizeSafe(chatFormattedText, chatModelId),
    [chatFormattedText, chatModelId, tokenizeSafe]
  );

  const chatRawResult = useMemo(
    () => tokenizeSafe(chatRawTextOnly, chatModelId),
    [chatRawTextOnly, chatModelId, tokenizeSafe]
  );

  const compareItems: EncodingCompareItem[] = useMemo(() => {
    const charLen = inputText.length;
    return COMPARE_ENCODINGS.map((meta) => {
      const enc = encoderRef.current.get(meta.encoding);
      let res: TokenizeResult;
      if (enc) {
        try {
          res = tokenizeWithExactEncoder(enc, inputText, meta.encoding, meta.encoding);
        } catch {
          res = fallbackTokenize(inputText, meta.encoding, meta.encoding);
        }
      } else {
        res = fallbackTokenize(inputText, meta.encoding, meta.encoding);
      }
      const status: EncodingCompareItem['status'] = enc
        ? 'ready'
        : compareStatusRef.current[meta.encoding] ?? (compareLoaded ? 'loading' : 'idle');
      return {
        ...meta,
        count: res.count,
        charsPerToken: res.count > 0 ? charLen / res.count : 0,
        source: res.source,
        status,
        segments: res.segments,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputText, encoderVersion, compareLoaded]);

  const resetChatMessages = useCallback(() => {
    setChatMessages(DEFAULT_CHAT_MESSAGES);
  }, []);

  const value = useMemo<TokenizerPlaygroundContextValue>(
    () => ({
      modelId,
      setModelId,
      inputText,
      setInputText,
      showWhitespace,
      setShowWhitespace,
      chatMessages,
      setChatMessages,
      resetChatMessages,
      chatModelId,
      chatFormattedText,
      chatRawTextOnly,
      engineStatus,
      engineError,
      result,
      chatResult,
      chatRawResult,
      compareItems,
      triggerCompareLoad,
      hoveredIdx,
      setHoveredIdx,
    }),
    [
      modelId,
      inputText,
      showWhitespace,
      chatMessages,
      resetChatMessages,
      chatModelId,
      chatFormattedText,
      chatRawTextOnly,
      engineStatus,
      engineError,
      result,
      chatResult,
      chatRawResult,
      compareItems,
      triggerCompareLoad,
      hoveredIdx,
    ]
  );

  return (
    <TokenizerPlaygroundContext.Provider value={value}>
      {children}
    </TokenizerPlaygroundContext.Provider>
  );
}

export function useTokenizerPlayground() {
  const ctx = useContext(TokenizerPlaygroundContext);
  if (!ctx) {
    throw new Error('useTokenizerPlayground must be used inside TokenizerPlaygroundProvider');
  }
  return ctx;
}
