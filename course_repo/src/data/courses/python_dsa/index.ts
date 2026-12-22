import type { Module } from '../../../types/course';
import { PYTHON_DSA_PHASE1_MODULES } from './phase1';
import { PYTHON_DSA_PHASE2_MODULES } from './phase2';
import { PYTHON_DSA_PHASE3_MODULES } from './phase3';
import { PYTHON_COLLECTIONS_MODULE } from './python_collections';
import { PYTHON_CORE_MODULES } from './python_core';
import { PYTHON_OOP_MODULE } from './python_oop';
import { PYTHON_SORTING_DSA_MODULE } from './python_sorting_dsa';
import { PYTHON_SYSTEMS_MODULE } from './python_systems';
import { PYTHON_DSA_TIME_COMPLEXITY_MODULE } from './time_complexity';

const ORDERED: Module[] = [
  ...PYTHON_CORE_MODULES,
  PYTHON_COLLECTIONS_MODULE,
  PYTHON_DSA_TIME_COMPLEXITY_MODULE,
  PYTHON_SORTING_DSA_MODULE,
  ...PYTHON_DSA_PHASE1_MODULES,
  ...PYTHON_DSA_PHASE2_MODULES,
  PYTHON_DSA_PHASE3_MODULES[0], // Trees & Graphs
  PYTHON_OOP_MODULE,
  PYTHON_SYSTEMS_MODULE,
  PYTHON_DSA_PHASE3_MODULES[1], // Python Async & Git Workflow
];

export const PYTHON_DSA_MODULES: Module[] = ORDERED.map((mod, idx) => ({
  ...mod,
  order: idx + 1,
}));
