import type { Lesson, Module } from '../../../types/course';
import { genaiModule02 } from './02_preprocessing';
import { genaiModule03 } from './03_embeddings';
import { genaiModule04 } from './04_rag_pipeline';
import { genaiModule05 } from './05_runnables_tools';
import { genaiModule06 } from './06_langchain_lcel';
import { genaiAdvancedRagLabs } from './advanced_rag_labs';
import { genaiBlogAdvancedRag } from './blog_advanced_rag';
import { genaiScaleStructuredModule } from './blog_context_scale';
import { genaiBlogEmbeddings } from './blog_embeddings';
import { genaiBlogFoundations } from './blog_foundations';
import { genaiBlogRagPipeline } from './blog_rag_pipeline';
import { genaiCapstoneProjectsModule } from './capstone_projects';
import { genaiLifecycleGuideModule } from './genai_lifecycle_guide';
import { genaiLangChainLabs } from './langchain_lcel_labs';
import { genaiMultimodalLabsModule } from './multimodal_ai_labs';

const pickGuideLesson = (id: string) =>
  genaiLifecycleGuideModule.lessons.find((l) => l.id === id);

const reindex = (moduleId: string, lessons: Lesson[]): Lesson[] =>
  lessons.map((l, idx) => ({ ...l, moduleId, order: idx + 1 }));

const pickFoundationLesson = (id: string) =>
  genaiBlogFoundations.lessons.find((l) => l.id === id);

const genVsDiscLesson = pickFoundationLesson('genai-blog-gen-vs-disc');

const walkthroughOverview: Module = {
  ...genaiLifecycleGuideModule,
  title: 'Generative AI Walkthrough',
  shortTitle: 'GenAI Walkthrough',
  description:
    'Start here for the big-picture map of AI, ML, deep learning, Generative vs Discriminative AI, and how RAG, live tools, and Python work together end to end.',
  lessons: reindex(
    genaiLifecycleGuideModule.id,
    [
      pickGuideLesson('genai-guide-ai-ml-dl-llm'),
      genVsDiscLesson,
      pickGuideLesson('genai-guide-lifecycle-branches'),
    ].filter((l): l is Lesson => Boolean(l))
  ),
};

const tokensTempLesson = pickGuideLesson('genai-guide-tokens-temp');
const foundationLessons: Lesson[] = (() => {
  const base = genaiBlogFoundations.lessons.filter(
    (l) => l.id !== 'genai-blog-what-is-genai' && l.id !== 'genai-blog-gen-vs-disc'
  );
  if (!tokensTempLesson) return base;
  const autoIdx = base.findIndex((l) => l.id === 'genai-blog-autoregressive');
  const renamed: Lesson = {
    ...tokensTempLesson,
    shortTitle: 'Sampling & Temperature',
  };
  if (autoIdx === -1) return [...base, renamed];
  base.splice(autoIdx + 1, 0, renamed);
  return base;
})();

const foundationsClean: Module = {
  ...genaiBlogFoundations,
  description:
    'Core concepts behind generative vs discriminative models, LLMs, tokens, embeddings, autoregressive decoding, sampling temperature, parameters, training vs inference, and hallucinations.',
  lessons: reindex(genaiBlogFoundations.id, foundationLessons),
};

const embeddingsKwLesson = pickGuideLesson('genai-guide-embeddings-kw');
const embeddingsNotesClean: Module = {
  ...genaiBlogEmbeddings,
  lessons: reindex(
    genaiBlogEmbeddings.id,
    embeddingsKwLesson
      ? [embeddingsKwLesson, ...genaiBlogEmbeddings.lessons]
      : genaiBlogEmbeddings.lessons
  ),
};

const ragDebugLesson = pickGuideLesson('genai-guide-rag-debugging');
const ragNotesClean: Module = {
  ...genaiBlogRagPipeline,
  lessons: reindex(
    genaiBlogRagPipeline.id,
    ragDebugLesson
      ? [ragDebugLesson, ...genaiBlogRagPipeline.lessons]
      : genaiBlogRagPipeline.lessons
  ),
};

const runnablesOnly: Module = {
  ...genaiModule05,
  title: 'Runnables',
  shortTitle: 'Runnables',
  description:
    'Compose prompts, models, and parsers with the uniform invoke, batch, and stream Runnable interface.',
  lessons: genaiModule05.lessons.filter((l) => l.id !== 'genai-m5-l2-tool-calling'),
};

const lcelOnly: Module = {
  ...genaiModule06,
  title: 'LangChain & LCEL',
  shortTitle: 'LangChain & LCEL',
  description:
    'Build composable Prompt → Model → Pydantic Parser chains using LCEL pipe syntax.',
  lessons: genaiModule06.lessons.filter((l) => l.id !== 'genai-m6-l2-langserve'),
};

export const GENAI_MODULES: Module[] = [
  walkthroughOverview,
  foundationsClean,
  genaiModule02,
  embeddingsNotesClean,
  genaiModule03,
  ragNotesClean,
  genaiBlogAdvancedRag,
  genaiAdvancedRagLabs,
  genaiModule04,
  runnablesOnly,
  lcelOnly,
  genaiLangChainLabs,
  genaiScaleStructuredModule,
  genaiMultimodalLabsModule,
  genaiCapstoneProjectsModule,
].map((mod, idx) => ({ ...mod, order: idx + 1 }));
