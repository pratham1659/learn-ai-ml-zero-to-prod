import type { Course, Lesson, Module } from '../../types/course';
import { COURSE_MODULES as AGENTIC_MODULES } from '../modules';
import { GENAI_MODULES } from './genai';

export const APP_VERSION = 'v1.0';

export const COURSES: Course[] = [
  {
    id: 'python-dsa',
    order: 1,
    folderName: '01_PythonTutorial',
    title: 'Python & DSA',
    shortTitle: 'Python',
    description: 'Core Python syntax, data structures, sorting algorithms, OOP, exceptions, and multithreading.',
    tone: 'stone',
    status: 'coming-soon',
    version: APP_VERSION,
    plannedSections: ['Basic Python', 'DSA Patterns & Sorting', 'Advance Python & OOP'],
    modules: [],
  },
  {
    id: 'data-science',
    order: 2,
    folderName: '02_DataScience',
    title: 'Data Science',
    shortTitle: 'Data Science',
    description: 'Statistics, probability, NumPy arrays, Matplotlib/Plotly visualization, and Pandas DataFrames.',
    tone: 'sky',
    status: 'coming-soon',
    version: APP_VERSION,
    plannedSections: ['Statistics & Probability', 'NumPy Python', 'Data Visualization', 'Pandas Python'],
    modules: [],
  },
  {
    id: 'machine-learning',
    order: 3,
    folderName: '03_MachineLearning',
    title: 'Machine Learning',
    shortTitle: 'ML',
    description: 'Exploratory data analysis, regression, classification, evaluation metrics, and scikit-learn projects.',
    tone: 'amber',
    status: 'coming-soon',
    version: APP_VERSION,
    plannedSections: ['ML Foundations & EDA', 'Supervised Algorithms', 'End-to-End Models'],
    modules: [],
  },
  {
    id: 'deep-learning',
    order: 4,
    folderName: '04_DeepLearning',
    title: 'Deep Learning',
    shortTitle: 'Deep Learning',
    description: 'Neural networks, backpropagation, optimizers, CNNs, and sequence architectures.',
    tone: 'lavender',
    status: 'coming-soon',
    version: APP_VERSION,
    plannedSections: ['Perceptrons & MLPs', 'Backpropagation', 'CNNs & Sequences'],
    modules: [],
  },
  {
    id: 'generative-ai',
    order: 5,
    folderName: '05_GenerativeAI',
    title: 'Generative AI',
    shortTitle: 'Generative AI',
    description: 'Transformers, text preprocessing, embeddings, RAG with ChromaDB, Runnables, tools, and LangChain LCEL.',
    tone: 'sage',
    status: 'live',
    version: APP_VERSION,
    modules: GENAI_MODULES,
  },
  {
    id: 'agentic-ai',
    order: 6,
    folderName: '06_AgenticAI',
    title: 'Agentic AI',
    shortTitle: 'Agentic AI',
    description: 'Interactive LangGraph course: StateGraph, schemas, routing, reducers, tool loops, HITL interrupts, and capstones.',
    tone: 'accent',
    status: 'live',
    version: APP_VERSION,
    modules: AGENTIC_MODULES,
  },
];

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
