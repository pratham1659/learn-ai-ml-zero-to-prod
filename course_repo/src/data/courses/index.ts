import type { Course, Lesson, Module } from '../../types/course';
import { COURSE_MODULES as AGENTIC_MODULES } from '../modules';
import { CLOUD_CONTAINERS_MODULES } from './cloud_containers';
import { DATA_SCIENCE_MODULES } from './data_science';
import { DEEP_LEARNING_MODULES } from './deep_learning';
import { FASTAPI_MODULES } from './fastapi';
import { FDE_MODULES } from './fde';
import { FINE_TUNING_MODULES } from './fine_tuning';
import { GENAI_MODULES } from './genai';
import { MACHINE_LEARNING_MODULES } from './machine_learning';
import { MATH_AIML_MODULES } from './math_aiml';
import { MLOPS_LLMOPS_MODULES } from './mlops_llmops';
import { PLANNED_SYLLABUS_BY_COURSE } from './plannedSyllabus';
import { PROMPT_ENGINEERING_MODULES } from './prompt_engineering';
import { PYTHON_DSA_MODULES } from './python_dsa';
import { SQL_MODULES } from './sql';
import { SYSTEM_DESIGN_MODULES } from './system_design';

export const APP_VERSION = 'v1.0';
export const LAST_UPDATED = 'Dec 22, 2026';

const BASE_COURSES: Course[] = [
  {
    id: 'python-dsa',
    order: 1,
    folderName: '01_PythonTutorial',
    title: 'Python & DSA',
    shortTitle: 'Python & DSA',
    description: 'Master Python from basics, OOP, and concurrency through time complexity, sorting, async workflows, and all 17 core DSA patterns.',
    tone: 'stone',
    status: 'live',
    difficulty: 'Beginner',
    version: APP_VERSION,
    modules: PYTHON_DSA_MODULES,
  },
  {
    id: 'sql-databases',
    order: 2,
    folderName: 'SQLDatabases',
    title: 'SQL & Databases',
    shortTitle: 'SQL & DBs',
    description: 'Watch SQL run step by step: tables, SELECT filters, writes, marching PK↔FK joins, GROUP BY, and live app previews.',
    tone: 'sky',
    status: 'live',
    difficulty: 'Beginner',
    version: APP_VERSION,
    modules: SQL_MODULES,
  },
  {
    id: 'fastapi',
    order: 3,
    folderName: 'FastAPI',
    title: 'FastAPI',
    shortTitle: 'FastAPI',
    description: 'Build fast, typed async REST APIs with Pydantic validation, dependency injection, auth, and OpenAPI docs.',
    tone: 'mint',
    status: 'live',
    difficulty: 'Beginner',
    version: APP_VERSION,
    modules: FASTAPI_MODULES,
  },
  {
    id: 'cloud-containers',
    order: 4,
    folderName: 'CloudContainers',
    title: 'Cloud & Containers',
    shortTitle: 'Cloud',
    description: 'Package and deploy AI workloads reliably with Docker, Kubernetes, GitHub Actions CI/CD, and GPU basics.',
    tone: 'sky',
    status: 'live',
    difficulty: 'Intermediate',
    version: APP_VERSION,
    modules: CLOUD_CONTAINERS_MODULES,
  },
  {
    id: 'system-design',
    order: 5,
    folderName: 'SystemDesign',
    title: 'System Design',
    shortTitle: 'System Design',
    description: 'Design scalable backend systems: load balancing, caching, sharding, queues, reliability, and trade-offs.',
    tone: 'coral',
    status: 'live',
    difficulty: 'Intermediate',
    version: APP_VERSION,
    modules: SYSTEM_DESIGN_MODULES,
  },
  {
    id: 'math-aiml',
    order: 6,
    folderName: 'MathAIML',
    title: 'Math for AI/ML',
    shortTitle: 'Math',
    description: 'Visual probability, distributions, inference, regression, and descriptive statistics — complete with interactive simulators, boxplots, outliers, and Z-scores.',
    tone: 'amber',
    status: 'live',
    difficulty: 'Beginner',
    version: APP_VERSION,
    modules: MATH_AIML_MODULES,
  },
  {
    id: 'data-science',
    order: 7,
    folderName: '02_DataScience',
    title: 'Data Science',
    shortTitle: 'Data Science',
    description: 'Master Python’s core data stack — NumPy vectorization, data visualization, and Pandas DataFrames — built step by step with runnable examples.',
    tone: 'sky',
    status: 'live',
    difficulty: 'Beginner',
    version: APP_VERSION,
    plannedSections: ['NumPy Arrays', 'Data Visualization', 'Pandas DataFrames'],
    modules: DATA_SCIENCE_MODULES,
  },
  {
    id: 'machine-learning',
    order: 8,
    folderName: '03_MachineLearning',
    title: 'Machine Learning',
    shortTitle: 'ML',
    description: 'Build reliable models end to end: exploratory data analysis, cleaning, encoding, scaling pipelines, core algorithms, cross-validation, and deployment.',
    tone: 'amber',
    status: 'live',
    difficulty: 'Intermediate',
    version: APP_VERSION,
    plannedSections: ['Foundations & EDA', 'Supervised Algorithms', 'Model Serving'],
    modules: MACHINE_LEARNING_MODULES,
  },
  {
    id: 'deep-learning',
    order: 9,
    folderName: '04_DeepLearning',
    title: 'Deep Learning',
    shortTitle: 'Deep Learning',
    description: 'Master the Transformer architecture from the ground up — self-attention, Q/K/V math, multi-head attention, positional encoding, KV-cache, and interactive stage-by-stage explorers.',
    tone: 'lavender',
    status: 'live',
    difficulty: 'Intermediate',
    version: APP_VERSION,
    modules: DEEP_LEARNING_MODULES,
  },
  {
    id: 'prompt-engineering',
    order: 10,
    folderName: 'PromptEngineering',
    title: 'Prompt Engineering',
    shortTitle: 'Prompt Eng.',
    description: 'Design reliable LLM prompts with few-shot examples, chain-of-thought, format control, caching, and regression tests.',
    tone: 'mint',
    status: 'live',
    difficulty: 'Intermediate',
    version: APP_VERSION,
    modules: PROMPT_ENGINEERING_MODULES,
  },
  {
    id: 'generative-ai',
    order: 11,
    folderName: '05_GenerativeAI',
    title: 'Generative AI',
    shortTitle: 'Generative AI',
    description: 'LLM foundations, preprocessing & tokenization, embeddings, vector search, RAG & advanced RAG, Runnables, LCEL chains, and structured outputs.',
    tone: 'sage',
    status: 'live',
    difficulty: 'Intermediate',
    version: APP_VERSION,
    modules: GENAI_MODULES,
  },
  {
    id: 'fine-tuning-serving',
    order: 12,
    folderName: 'FineTuning',
    title: 'Fine-Tuning & Serving',
    shortTitle: 'Fine-Tuning',
    description: 'Adapt and serve open-weight LLMs efficiently using LoRA/QLoRA, SFT, DPO, quantization, and vLLM.',
    tone: 'lavender',
    status: 'live',
    difficulty: 'Advanced',
    version: APP_VERSION,
    modules: FINE_TUNING_MODULES,
  },
  {
    id: 'agentic-ai',
    order: 13,
    folderName: '06_AgenticAI',
    title: 'Agentic AI',
    shortTitle: 'Agentic AI',
    description: 'Interactive LangGraph course: StateGraph, schemas, routing, reducers, tool loops, HITL interrupts, and capstones.',
    tone: 'accent',
    status: 'live',
    difficulty: 'Advanced',
    version: APP_VERSION,
    modules: AGENTIC_MODULES,
  },
  {
    id: 'mlops-llmops',
    order: 14,
    folderName: 'MLOpsLLMOps',
    title: 'MLOps & LLMOps',
    shortTitle: 'MLOps / LLMOps',
    description: 'Ship and operate reliable AI systems with RAGAS evals, guardrails, LangSmith tracing, and cost control.',
    tone: 'mint',
    status: 'live',
    difficulty: 'Advanced',
    version: APP_VERSION,
    modules: MLOPS_LLMOPS_MODULES,
  },
  {
    id: 'forward-deployed-engineer',
    order: 15,
    folderName: 'FDE',
    title: 'Forward Deployed Engineer',
    shortTitle: 'FDE Track',
    description: 'Bridge engineering and real-world impact: scoping problems, rapid prototyping, integrations, and shipping in prod.',
    tone: 'coral',
    status: 'live',
    difficulty: 'Final',
    version: APP_VERSION,
    modules: FDE_MODULES,
  },
];

export const COURSES: Course[] = BASE_COURSES.map((course) => ({
  ...course,
  plannedSyllabus: PLANNED_SYLLABUS_BY_COURSE[course.id],
}));

export const LIVE_COURSES: Course[] = COURSES.filter((c) => c.status === 'live');

export interface FlatCourseLesson {
  course: Course;
  module: Module;
  lesson: Lesson;
}

export const ALL_COURSE_LESSONS: FlatCourseLesson[] = LIVE_COURSES.flatMap((course) =>
  course.modules.flatMap((module) =>
    module.lessons.map((lesson) => ({ course, module, lesson }))
  )
);
