import type { Lesson, Module } from '../../types/course';
import { agentPracticalWalkthroughModule } from '../courses/agentic_walkthrough';
import { genaiModule05 } from '../courses/genai/05_runnables_tools';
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
import { agentMcpLabsModule } from './agentic_mcp_labs';
import { langGraphHandbookLabsModule } from './langgraph_handbook_labs';

const toolCallingBridgeModule: Module = {
  id: 'agent-tool-calling-bridge',
  order: 3,
  title: 'Structured Tool Binding',
  shortTitle: 'Tool Calling',
  description: 'Bridge from plain LLM chains to agents by binding typed Python @tool functions and validating tool_calls.',
  tone: 'mint',
  lessons: genaiModule05.lessons
    .filter((l) => l.id === 'genai-m5-l2-tool-calling')
    .map((l) => ({ ...l, moduleId: 'agent-tool-calling-bridge', order: 1 })),
};

export const COURSE_MODULES: Module[] = [
  agentBlogTools,
  agentBlogArch,
  toolCallingBridgeModule,
  { ...module01, order: 4 },
  { ...module02, order: 5 },
  { ...module03, order: 6 },
  { ...module04, order: 7 },
  { ...module05, order: 8 },
  { ...module06, order: 9 },
  { ...module07, order: 10 },
  langGraphHandbookLabsModule,
  agentMcpLabsModule,
  agentEcosystemModule,
  agentPracticalWalkthroughModule,
].map((m, idx) => ({ ...m, order: idx + 1 }));

export const ALL_LESSONS: Array<{ lesson: Lesson; module: Module }> = COURSE_MODULES.flatMap(
  (module) => module.lessons.map((lesson) => ({ lesson, module }))
);
