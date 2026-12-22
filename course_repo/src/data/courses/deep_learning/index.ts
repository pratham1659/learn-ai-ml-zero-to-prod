import type { Module } from '../../../types/course';
import { genaiModule01 } from '../genai/01_genai_intro';
import { genaiBlogTransformers } from '../genai/blog_transformers';

export const DEEP_LEARNING_MODULES: Module[] = [
  { ...genaiBlogTransformers, order: 1 },
  { ...genaiModule01, order: 2 },
];
