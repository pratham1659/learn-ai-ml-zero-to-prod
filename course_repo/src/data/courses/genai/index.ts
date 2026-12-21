import type { Module } from '../../../types/course';
import { genaiModule01 } from './01_genai_intro';
import { genaiModule02 } from './02_preprocessing';
import { genaiModule03 } from './03_embeddings';
import { genaiModule04 } from './04_rag_pipeline';
import { genaiModule05 } from './05_runnables_tools';
import { genaiModule06 } from './06_langchain_lcel';
import { genaiBlogAdvancedRag } from './blog_advanced_rag';
import { genaiContextEngineeringModule, genaiScaleStructuredModule } from './blog_context_scale';
import { genaiBlogEmbeddings } from './blog_embeddings';
import { genaiBlogFoundations } from './blog_foundations';
import { genaiBlogRagPipeline } from './blog_rag_pipeline';
import { genaiBlogTransformers } from './blog_transformers';

export const GENAI_MODULES: Module[] = [
  genaiBlogFoundations,
  genaiBlogTransformers,
  { ...genaiModule01, order: 3 },
  { ...genaiModule02, order: 4 },
  genaiBlogEmbeddings,
  { ...genaiModule03, order: 6 },
  genaiBlogRagPipeline,
  genaiBlogAdvancedRag,
  { ...genaiModule04, order: 9 },
  { ...genaiModule05, order: 10 },
  { ...genaiModule06, order: 11 },
  genaiContextEngineeringModule,
  genaiScaleStructuredModule,
];
