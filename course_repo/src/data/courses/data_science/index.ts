import type { Module } from '../../../types/course';
import { DS_NUMPY_MODULE } from './numpy_module';
import { DS_PANDAS_MODULE } from './pandas_module';
import { DS_VISUALIZATION_MODULE } from './visualization_module';

export const DATA_SCIENCE_MODULES: Module[] = [
  DS_NUMPY_MODULE,
  DS_VISUALIZATION_MODULE,
  DS_PANDAS_MODULE,
];
