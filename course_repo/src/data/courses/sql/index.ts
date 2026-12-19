import type { Module } from '../../../types/course';
import { sqlModule01 } from './01_fundamentals';
import { sqlModule02 } from './02_filtering';
import { sqlModule03 } from './03_mutations';
import { sqlModule04 } from './04_joins';
import { sqlModule05 } from './05_aggregation';

export const SQL_MODULES: Module[] = [
  sqlModule01,
  sqlModule02,
  sqlModule03,
  sqlModule04,
  sqlModule05,
];
