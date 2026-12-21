import type { BlogLessonData } from '../../types/blog';
import type { Lesson, Module } from '../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeAgentNoteLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'agent-blog-tools',
    order,
    title,
    shortTitle,
    duration: blogDoc.readTime,
    tagline,
    analogy: { title: blogDoc.sectionLabel, body: tagline },
    keyTakeaways: [],
    nodes: [],
    edges: [],
    steps: [],
    code: blogDoc.code ?? EMPTY_CODE,
    quiz: {
      question: `Review check for ${shortTitle}`,
      options: ['Read complete'],
      correctIndex: 0,
      explanation: tagline,
    },
    blogDoc,
  };
}

export const agentBlogTools: Module = {
  id: 'agent-blog-tools',
  order: 1,
  title: 'AI Agents & Tool Calling',
  shortTitle: 'Agents & Tools',
  description:
    'Agent loops, workflows vs agents, tool calling, ReAct, planners, tool selection, memory vs operational state, MCP, and loop guards.',
  tone: 'accent',
  lessons: [
    makeAgentNoteLesson(
      'agent-blog-what-is-agent',
      1,
      'What is an AI agent?',
      'What Is an Agent',
      'A model-driven system that selects actions, observes results, and iterates until a goal or stop condition fires.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'An AI agent is a system that uses a model to select actions toward an objective, observes the results, and decides what to do next. Actions may include retrieving information, calling APIs, or interacting with software.',
        ],
        diagram: {
          caption: 'An agent repeats the action-observation cycle until the goal is reached or an enforced stop condition fires.',
          steps: [
            { id: 'obj', label: 'Objective', sublabel: 'task + rules', detail: 'Receives the user goal, allowed tools, and stopping budget.', tone: 'stone' },
            { id: 'act', label: 'Select action', sublabel: 'model decision', detail: 'Chooses a tool call or final answer from current state.', tone: 'sky' },
            { id: 'run', label: 'Execute tool', sublabel: 'backend action', detail: 'Application validates access and invokes the requested tool.', tone: 'amber' },
            { id: 'obs', label: 'Observe result', sublabel: 'update state', detail: 'Feeds structured output back into the loop for the next step.', tone: 'lavender' },
          ],
          loopBack: { fromIndex: 3, toIndex: 0, label: 'repeat if needed' },
        },
        bodyParagraphs: [
          'Unlike a simple one-turn chatbot, an agent can participate in a multi-step process. Its autonomy depends on the permissions, decision rules, and stopping conditions defined by its application.',
        ],
        crossLink: {
          label: 'GenAI vs Agentic Diagram',
          description: 'Step through a live incident-response agent loop in LangGraph.',
          lessonId: 'm1-l1-genai-vs-agentic',
        },
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-vs-workflow',
      2,
      'How is an agent different from an AI workflow?',
      'Agent vs Workflow',
      'Workflows follow explicit predefined transitions; agents choose actions dynamically at runtime.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'A workflow follows a predefined sequence or graph of operations, with branches typically determined by explicit conditions.',
        ],
        table: {
          headers: ['Aspect', 'Deterministic workflow', 'Agent'],
          rows: [
            ['Control', 'Defined transitions and rules', 'Model selects actions at runtime'],
            ['Predictability', 'Generally easier to test', 'More execution variability'],
            ['Best fit', 'Invoice approval with fixed rules', 'Research requiring flexible exploration'],
            ['Hybrid', 'Model extracts or routes', 'Workflow enforces critical steps'],
          ],
        },
        bodyParagraphs: [
          'Prefer workflows when the process is predictable and agents when meaningful flexibility is necessary.',
        ],
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-tool-calling',
      3,
      'What is tool calling?',
      'Tool Calling',
      'The model proposes a structured tool request; your backend validates auth and executes the real operation.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Tool calling allows a model to request a predefined external operation by producing its name and structured arguments. The application validates the request, invokes the authorized function, and returns the result for further processing.',
        ],
        diagram: {
          caption: 'A valid JSON request is not authorization. Authenticate and enforce domain rules before execution.',
          steps: [
            { id: 'prop', label: 'LLM proposes tool call', sublabel: 'name + JSON args', detail: 'Emits a structured message requesting an operation—does not execute it.', tone: 'stone' },
            { id: 'val', label: 'Backend validates', sublabel: 'args & access', detail: 'Checks authenticated user permissions, types, and domain limits.', tone: 'amber' },
            { id: 'exec', label: 'Tool executes', sublabel: 'DB / API call', detail: 'Runs the real external operation safely outside the model.', tone: 'sky' },
            { id: 'res', label: 'Result to model', sublabel: 'tool message', detail: 'Returns concise structured output so the model decides the next step.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'A model’s tool-call message is not itself execution. For example, a model may request order status, but the backend must authenticate the customer and perform the actual database lookup.',
        ],
        crossLink: {
          label: 'Interactive ToolNode Lab',
          description: 'Watch a LangGraph agent propose, validate, and execute tool calls.',
          lessonId: 'm5-l2-toolnode',
        },
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-react',
      4,
      'What is the ReAct pattern?',
      'ReAct Pattern',
      'Interleave reasoning, external tool actions, and observations in an iterative inspectable trace.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'ReAct combines reasoning and acting by interleaving decisions, external actions, and observations in an iterative process. The agent uses each observation to determine the next useful action or produce a final answer.',
        ],
        diagram: {
          caption: 'Record action and observation traces for debugging. Avoid exposing hidden internal reasoning.',
          steps: [
            { id: 'facts', label: 'Assess known facts', sublabel: 'current state', detail: 'Reviews objective, previous observations, and missing gaps.', tone: 'stone' },
            { id: 'act', label: 'Choose action', sublabel: 'tool or answer', detail: 'Selects the next targeted lookup or final synthesis.', tone: 'sky' },
            { id: 'obs', label: 'Observe output', sublabel: 'external data', detail: 'Reads returned policy text, API response, or error message.', tone: 'amber' },
            { id: 'upd', label: 'Update next decision', sublabel: 'refine plan', detail: 'Decides whether to gather more facts or conclude.', tone: 'lavender' },
          ],
          loopBack: { fromIndex: 3, toIndex: 0, label: 'repeat if needed' },
        },
        bodyParagraphs: [
          'For instance, it might search a product policy, inspect a result, and then request missing information. Practical implementations need not expose private reasoning; they can record action traces, observations, and outcomes for debugging.',
        ],
        docLinks: [
          {
            source: 'Paper',
            label: 'ReAct (arXiv:2210.03629)',
            url: 'https://arxiv.org/abs/2210.03629',
          },
        ],
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-planner',
      5,
      'What is an agent planner?',
      'Agent Planner',
      'Decompose complex goals into ordered subtasks and revise the plan when new observations invalidate assumptions.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'An agent planner decomposes a complex objective into smaller tasks, identifies dependencies, and proposes an execution sequence. For a research task, it might plan source collection, verification, and synthesis.',
        ],
        diagram: {
          caption: 'Validate plan steps as evidence arrives—an unverified plan compounds errors downstream.',
          steps: [
            { id: 's1', label: 'Find sources', sublabel: 'primary docs', detail: 'Step 1: Collect authoritative material matching the objective.', tone: 'stone' },
            { id: 's2', label: 'Extract & spot gaps', sublabel: 'missing info', detail: 'Step 2: Pull facts and flag unanswered or missing sources.', tone: 'sky' },
            { id: 's3', label: 'Validate claims', sublabel: 'cross-check', detail: 'Step 3: Revise the plan if a source is unavailable.', tone: 'amber' },
            { id: 's4', label: 'Draft answer', sublabel: 'grounded synth', detail: 'Step 4: Produce the final output from verified facts.', tone: 'lavender' },
          ],
        },
        callout: {
          kind: 'example',
          title: 'Research agent plan',
          body: '1. Find primary sources. 2. Extract evidence and identify missing information. 3. Validate claims. 4. Draft the answer. If a source is unavailable, revise the plan before proceeding rather than assuming its contents.',
        },
        bodyParagraphs: [
          'A planner may update its plan when new observations invalidate assumptions. Separating planning from execution improves inspectability but adds overhead, and an unreliable plan can amplify errors if later steps are executed without validation.',
        ],
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-tool-selection',
      6,
      'How does an agent decide which tool to use?',
      'Tool Selection',
      'Matches current state against tool names, descriptions, and typed argument schemas—then enforces permissions.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'The model receives tool descriptions, argument schemas, current instructions, and relevant state, then predicts an appropriate tool request or direct response.',
        ],
        checklist: [
          { label: 'Tool design', body: 'Use unique names, specific descriptions and typed arguments.' },
          { label: 'Context', body: 'Expose only relevant tools and latest execution state.' },
          { label: 'Execution', body: 'Check permissions and arguments before calling a service.' },
          { label: 'Evaluation', body: 'Measure selection accuracy independently of end-task success.' },
        ],
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-memory',
      7,
      'What is agent memory?',
      'Agent Memory',
      'Distinguish short-term session context, long-term approved preferences, and run-specific operational state.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Agent memory is information retained or retrieved across steps or sessions to help the agent act consistently.',
        ],
        table: {
          headers: ['Memory type', 'Example', 'Persistence'],
          rows: [
            ['Short-term', 'Recent messages and tool results', 'Current execution or session'],
            ['Long-term', 'User-approved preferences and useful facts', 'Across sessions, subject to retention'],
            ['Operational state', 'Pending approval or completed step', 'Specific run checkpoint'],
          ],
        },
        bodyParagraphs: [
          'It should have explicit retention, correction, privacy, and access policies because stored information can be outdated, mistaken, or sensitive.',
        ],
        crossLink: {
          label: 'Checkpointers & Persistence Lab',
          description: 'See how LangGraph stores durable thread state across restarts.',
          lessonId: 'm6-l1-checkpointers',
        },
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-state',
      8,
      'What is agent state?',
      'Agent State',
      'Structured execution snapshot allowing a paused or failed run to resume safely without repeating side effects.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Agent state represents the current execution status and data needed to continue an agent run. It can include the objective, completed steps, tool results, pending approvals, retry counters, and intermediate artifacts.',
        ],
        callout: {
          kind: 'example',
          title: 'Checkpoint example',
          body: '{"run_id": "r42", "step": "awaiting_approval", "completed": ["lookup_order"], "pending_action": "cancel_order"} — the state lets the workflow resume without repeating the order lookup or executing the cancellation prematurely.',
        },
        bodyParagraphs: [
          'Durable state enables recovery when a process fails or pauses. Unlike general long-term memory, state is usually tied to a specific execution and must remain consistent across transitions and external side effects.',
        ],
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-mcp',
      9,
      'What is Model Context Protocol (MCP)?',
      'Model Context Protocol',
      'Standardized client–server interface connecting AI hosts to external tools, resources, and prompts.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'MCP is an open protocol designed to connect AI applications with external tools, resources, and related context through a standardized client-server interface. It helps integrations expose capabilities consistently instead of requiring every application to invent a different connector design.',
        ],
        diagram: {
          caption: 'A server exposes capabilities through the protocol; the host must still manage access and approvals. A tool response is data, not a trusted instruction.',
          steps: [
            { id: 'host', label: 'AI host / MCP client', sublabel: 'auth & approvals', detail: 'Manages credentials, user consent, and untrusted output boundaries.', tone: 'stone' },
            { id: 'srv', label: 'MCP server', sublabel: 'standard protocol', detail: 'Exposes domain capabilities cleanly over a shared client–server interface.', tone: 'sky' },
            { id: 'cap', label: 'Tools, resources, prompts', sublabel: 'data only', detail: 'Returned tool outputs remain untrusted data, never system authority.', tone: 'lavender' },
          ],
        },
        bodyParagraphs: [
          'MCP does not automatically authorize an operation or guarantee trustworthiness. Hosts must still manage credentials, validate permissions, and handle untrusted content appropriately.',
        ],
      }
    ),
    makeAgentNoteLesson(
      'agent-blog-loop-guards',
      10,
      'How do you prevent an agent from looping indefinitely?',
      'Preventing Infinite Loops',
      'Enforce explicit step, token, time, and retry budgets plus state-progress checks.',
      {
        sectionLabel: 'Agents & Tool Calling',
        difficulty: 'Intermediate',
        readTime: '2 min read',
        leadParagraphs: [
          'Set explicit limits on execution steps, total time, token usage, and retries.',
        ],
        diagram: {
          caption: 'Hard budgets belong in orchestration code outside the prompt.',
          steps: [
            { id: 'bud', label: 'Execution budget', sublabel: 'steps / tok / time', detail: 'Caps total turns, wall-clock duration, token usage, and cost.', tone: 'stone' },
            { id: 'ret', label: 'Retry policy', sublabel: 'dedupe calls', detail: 'Bounds retries and stops repeated identical failing invocations.', tone: 'amber' },
            { id: 'prg', label: 'Progress check', sublabel: 'new evidence?', detail: 'Requires measurable state change or fresh information per loop.', tone: 'sky' },
            { id: 'end', label: 'Terminal state', sublabel: 'finish / escalate', detail: 'Returns partial output or hands off to human support safely.', tone: 'sage' },
          ],
        },
        checklist: [
          { label: 'Execution budget', body: 'Cap steps, tokens, wall-clock time and cost.' },
          { label: 'Retry policy', body: 'Bound retries and detect repeated unchanged calls.' },
          { label: 'Progress check', body: 'Require useful new evidence or a state change.' },
          { label: 'Terminal state', body: 'Finish, escalate or return a partial result when the budget is exhausted.' },
        ],
        crossLink: {
          label: 'Cyclic Loop Guards Lab',
          description: 'Explore bounded retry loops and exit conditions in LangGraph.',
          lessonId: 'm5-l1-cyclic-guards',
        },
      }
    ),
  ],
};
