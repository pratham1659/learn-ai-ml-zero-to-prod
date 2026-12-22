import type { Module } from '../../../types/course';
import { ML_ALGORITHMS_MODULE } from './algorithms_module';
import { ML_FOUNDATIONS_MODULE } from './foundations_module';

export const MACHINE_LEARNING_MODULES: Module[] = [
  ML_FOUNDATIONS_MODULE,
  ML_ALGORITHMS_MODULE,
];
