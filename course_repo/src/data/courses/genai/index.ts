import type { Module } from '../../../types/course';
import { genaiModule02 } from './02_preprocessing';
import { genaiModule03 } from './03_embeddings';
import { genaiModule04 } from './04_rag_pipeline';
import { genaiModule05 } from './05_runnables_tools';
import { genaiModule06 } from './06_langchain_lcel';
import { genaiBlogAdvancedRag } from './blog_advanced_rag';
import { genaiScaleStructuredModule } from './blog_context_scale';
import { genaiBlogEmbeddings } from './blog_embeddings';
import { genaiBlogFoundations } from './blog_foundations';
import { genaiBlogRagPipeline } from './blog_rag_pipeline';
import { genaiCapstoneProjectsModule } from './capstone_projects';
import { genaiLifecycleGuideModule } from './genai_lifecycle_guide';

const runnablesOnly: Module = {
  ...genaiModule05,
  title: 'Runnables',
  shortTitle: 'Runnables',
  description: 'Compose prompts, models, and parsers with the uniform invoke, batch, and stream Runnable interface.',
  lessons: genaiModule05.lessons.filter((l) => l.id !== 'genai-m5-l2-tool-calling'),
};

const lcelOnly: Module = {
  ...genaiModule06,
  title: 'LangChain & LCEL',
  shortTitle: 'LangChain & LCEL',
  description: 'Build composable Prompt → Model → Pydantic Parser chains using LCEL pipe syntax.',
  lessons: genaiModule06.lessons.filter((l) => l.id !== 'genai-m6-l2-langserve'),
};

export const GENAI_MODULES: Module[] = [
  genaiBlogFoundations,
  genaiLifecycleGuideModule,
  genaiModule02,
  genaiBlogEmbeddings,
  genaiModule03,
  genaiBlogRagPipeline,
  genaiBlogAdvancedRag,
  genaiModule04,
  runnablesOnly,
  lcelOnly,
  genaiScaleStructuredModule,
  genaiCapstoneProjectsModule,
].map((mod, idx) => ({ ...mod, order: idx + 1 }));
