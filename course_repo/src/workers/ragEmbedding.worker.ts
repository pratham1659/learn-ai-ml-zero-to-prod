import type { WorkerResponse } from '../types/rag';

const MODEL_ID = 'Snowflake/snowflake-arctic-embed-xs';
const TRANSFORMERS_CDN_URL =
  'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
const ORT_WASM_CDN_PATH =
  'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.0-dev.20260914-8d85527a0/dist/';
const EMBED_BATCH_SIZE = 4;

type ExtractorOutput = {
  data: Float32Array;
  dims: number[];
};

type ExtractorFn = (
  texts: string[],
  options: { pooling: 'mean'; normalize: true }
) => Promise<ExtractorOutput>;

type TransformersModule = {
  env: {
    allowLocalModels: boolean;
    backends?: {
      onnx?: {
        wasm?: {
          wasmPaths?: string;
        };
      };
    };
  };
  pipeline: (
    task: 'feature-extraction',
    model: string,
    options: {
      dtype: 'q8';
      progress_callback: (info: Record<string, unknown>) => void;
    }
  ) => Promise<ExtractorFn>;
};

let extractorPromise: Promise<ExtractorFn> | null = null;

async function getExtractor(): Promise<ExtractorFn> {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      const mod = (await import(
        /* @vite-ignore */ TRANSFORMERS_CDN_URL
      )) as TransformersModule;

      mod.env.allowLocalModels = false;
      if (mod.env.backends?.onnx?.wasm) {
        mod.env.backends.onnx.wasm.wasmPaths = ORT_WASM_CDN_PATH;
      }

      return mod.pipeline('feature-extraction', MODEL_ID, {
        dtype: 'q8',
        progress_callback: (info: Record<string, unknown>) => {
          const msg: WorkerResponse = {
            type: 'progress',
            progress: {
              status: (info.status as 'initiate' | 'progress' | 'done' | 'ready') ?? 'progress',
              file: typeof info.file === 'string' ? info.file : undefined,
              progress: typeof info.progress === 'number' ? info.progress : undefined,
            },
          };
          self.postMessage(msg);
        },
      });
    })();
  }
  return extractorPromise;
}

interface WorkerRequest {
  type: 'load' | 'embed';
  requestId?: number;
  target?: 'blocks' | 'query';
  texts?: string[];
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const { type, requestId, target, texts = [] } = event.data;

  try {
    const extractor = await getExtractor();

    if (type === 'load') {
      self.postMessage({ type: 'ready' } satisfies WorkerResponse);
      return;
    }

    if (texts.length === 0) {
      self.postMessage({
        type: 'embedded',
        requestId,
        target,
        texts: [],
        vectors: [],
      } satisfies WorkerResponse);
      return;
    }

    // Batch in small slices so WASM stays fast, bounded in RAM, and streams live progress
    const vectors: number[][] = [];
    const total = texts.length;

    for (let start = 0; start < total; start += EMBED_BATCH_SIZE) {
      const batch = texts.slice(start, start + EMBED_BATCH_SIZE);
      const output = await extractor(batch, { pooling: 'mean', normalize: true });
      const flat = Array.from(output.data);
      const dim = output.dims[output.dims.length - 1] ?? flat.length;

      for (let i = 0; i < batch.length; i++) {
        vectors.push(flat.slice(i * dim, (i + 1) * dim));
      }

      if (target === 'blocks') {
        self.postMessage({
          type: 'embed-progress',
          requestId,
          target,
          completed: vectors.length,
          total,
        } satisfies WorkerResponse);
      }
    }

    self.postMessage({
      type: 'embedded',
      requestId,
      target,
      texts,
      vectors,
    } satisfies WorkerResponse);
  } catch (err) {
    extractorPromise = null;
    self.postMessage({
      type: 'error',
      requestId,
      target,
      message: err instanceof Error ? err.message : 'Failed to run embedding model in browser.',
    } satisfies WorkerResponse);
  }
};
