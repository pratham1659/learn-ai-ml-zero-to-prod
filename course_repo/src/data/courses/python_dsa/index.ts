import type { Module } from '../../../types/course';
import { PYTHON_DSA_PHASE1_MODULES } from './phase1';
import { PYTHON_DSA_PHASE2_MODULES } from './phase2';
import { PYTHON_DSA_PHASE3_MODULES } from './phase3';

export const PYTHON_DSA_MODULES: Module[] = [
  ...PYTHON_DSA_PHASE1_MODULES,
  ...PYTHON_DSA_PHASE2_MODULES,
  ...PYTHON_DSA_PHASE3_MODULES,
];
