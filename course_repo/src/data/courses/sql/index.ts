import type { Module } from '../../../types/course';
import { sqlModule01 } from './01_fundamentals';
import { sqlModule02 } from './02_filtering';
import { sqlModule03 } from './03_mutations';
import { sqlModule04 } from './04_joins';
import { sqlModule05 } from './05_aggregation';
import { sqlModule06 } from './06_ctes';
import { sqlModule07 } from './07_windows';
import { sqlModule08 } from './08_indexes';
import { sqlModule09 } from './09_reliability_pgvector';

export const SQL_MODULES: Module[] = [
  sqlModule01,
  sqlModule02,
  sqlModule03,
  sqlModule04,
  sqlModule05,
  sqlModule06,
  sqlModule07,
  sqlModule08,
  sqlModule09,
];
