import type { Module } from '../../../types/course';
import { genaiModule01 } from './01_genai_intro';
import { genaiModule02 } from './02_preprocessing';
import { genaiModule03 } from './03_embeddings';
import { genaiModule04 } from './04_rag_pipeline';
import { genaiModule05 } from './05_runnables_tools';
import { genaiModule06 } from './06_langchain_lcel';

export const GENAI_MODULES: Module[] = [
  genaiModule01,
  genaiModule02,
  genaiModule03,
  genaiModule04,
  genaiModule05,
  genaiModule06,
];
