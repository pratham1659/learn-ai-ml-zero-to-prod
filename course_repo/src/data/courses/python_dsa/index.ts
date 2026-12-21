import type { Module } from '../../../types/course';
import { PYTHON_DSA_PHASE1_MODULES } from './phase1';
import { PYTHON_DSA_PHASE2_MODULES } from './phase2';
import { PYTHON_DSA_PHASE3_MODULES } from './phase3';
import { PYTHON_DSA_TIME_COMPLEXITY_MODULE } from './time_complexity';

export const PYTHON_DSA_MODULES: Module[] = [
  PYTHON_DSA_TIME_COMPLEXITY_MODULE,
  ...PYTHON_DSA_PHASE1_MODULES.map((m) => ({ ...m, order: m.order + 1 })),
  ...PYTHON_DSA_PHASE2_MODULES.map((m) => ({ ...m, order: m.order + 1 })),
  ...PYTHON_DSA_PHASE3_MODULES.map((m) => ({ ...m, order: m.order + 1 })),
];
