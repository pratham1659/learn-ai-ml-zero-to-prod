import type { Lesson, Module } from '../../types/course';
import { module01 } from './01_foundations';
import { module02 } from './02_state_schemas';
import { module03 } from './03_sequential_conditional';
import { module04 } from './04_parallel_reducers';
import { module05 } from './05_loops_tools';
import { module06 } from './06_memory_hitl';
import { module07 } from './07_multi_agent_capstone';
import { agentBlogArch } from './blog_agentic_arch';
import { agentEcosystemModule } from './blog_agent_ecosystem';
import { agentBlogTools } from './blog_agents_tools';

export const COURSE_MODULES: Module[] = [
  agentBlogTools,
  agentBlogArch,
  { ...module01, order: 3 },
  { ...module02, order: 4 },
  { ...module03, order: 5 },
  { ...module04, order: 6 },
  { ...module05, order: 7 },
  { ...module06, order: 8 },
  { ...module07, order: 9 },
  agentEcosystemModule,
];

export const ALL_LESSONS: Array<{ lesson: Lesson; module: Module }> = COURSE_MODULES.flatMap(
  (module) => module.lessons.map((lesson) => ({ lesson, module }))
);
