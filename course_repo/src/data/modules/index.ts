import type { Lesson, Module } from '../../types/course';
import { module01 } from './01_foundations';
import { module02 } from './02_state_schemas';
import { module03 } from './03_sequential_conditional';
import { module04 } from './04_parallel_reducers';
import { module05 } from './05_loops_tools';
import { module06 } from './06_memory_hitl';
import { module07 } from './07_multi_agent_capstone';

export const COURSE_MODULES: Module[] = [
  module01,
  module02,
  module03,
  module04,
  module05,
  module06,
  module07,
];

export const ALL_LESSONS: Array<{ lesson: Lesson; module: Module }> = COURSE_MODULES.flatMap(
  (module) => module.lessons.map((lesson) => ({ lesson, module }))
);
