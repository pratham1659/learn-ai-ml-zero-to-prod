import type { BlogLessonData } from '../../types/blog';
import type { Lesson, Module } from '../../types/course';

const EMPTY_CODE = { filename: 'concept.py', snippet: '' };

function makeEcoLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'agent-ecosystem-evals',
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
    quiz: { question: `Review check for ${shortTitle}`, options: ['Read complete'], correctIndex: 0, explanation: tagline },
    blogDoc,
  };
}

export const agentEcosystemModule: Module = {
  id: 'agent-ecosystem-evals',
  order: 10,
  title: 'Agent Ecosystem, Protocols & Evals',
  shortTitle: 'Ecosystem & Evals',
  description: 'Planner vs Executor separation, A2A protocol, agent cost control, trajectory evals, CrewAI, and OpenAI Agents SDK.',
  tone: 'sky',
  lessons: [
    makeEcoLesson('agent-eco-planner-executor', 1, 'How does Planner vs Executor separation work?', 'Planner vs Executor', 'Decouple high-level task decomposition from isolated tool execution for safer, inspectable runs.', {
      sectionLabel: 'Agent Ecosystem',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['Like a tech lead writing a short migration checklist while individual jobs execute each step safely, separating planning from execution keeps prompts cleaner and makes failures easier to inspect.'],
      diagram: {
        caption: 'Use a stronger reasoning model to plan once and faster scoped workers to execute each step.',
        steps: [
          { id: 'pl', label: 'Planner', sublabel: 'reasoning LLM', detail: 'Breaks goal into typed steps with dependencies and exit checks.', tone: 'lavender' },
          { id: 'ex', label: 'Executor', sublabel: 'scoped tools', detail: 'Runs one step at a time with minimal context and hard permissions.', tone: 'sky' },
          { id: 'rv', label: 'Replanner check', sublabel: 'on failure/gap', detail: 'Updates remaining steps only when observations invalidate the plan.', tone: 'amber' },
        ],
      },
    }),
    makeEcoLesson('agent-eco-a2a', 2, 'What is the A2A (Agent-to-Agent) protocol?', 'A2A Protocol', 'Standardize how independent agents discover capabilities, exchange tasks, and return artifacts across boundaries.', {
      sectionLabel: 'Agent Ecosystem',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['MCP connects an agent to its tools and data; A2A connects one independent agent to another remote agent across services or teams.'],
      table: {
        headers: ['Protocol', 'Connects', 'Primary Focus'],
        rows: [
          ['MCP', 'Agent ↔ Tools / Resources', 'Standardized tool schemas & context access'],
          ['A2A', 'Agent ↔ Remote Agent', 'Capability discovery, task delegation & async status'],
        ],
      },
      bodyParagraphs: ['Just like MCP, remote agent responses remain untrusted external data—enforce authentication and task scopes on both sides.'],
    }),
    makeEcoLesson('agent-eco-cost-control', 3, 'How do you control agent token and API costs?', 'Agent Cost Control', 'Cap loop turns, route simple steps to small models, trim tool payloads, and monitor spend per completed task.', {
      sectionLabel: 'Agent Ecosystem',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['One unguarded agent retry loop can burn more tokens in 30 seconds than 100 normal RAG requests.'],
      checklist: [
        { label: 'Hard run budgets', body: 'Enforce max steps, max total tokens, wall-clock timeout, and max dollar spend per run.' },
        { label: 'Model tiering', body: 'Use small fast models for routing/extraction and frontier models only for hard steps.' },
        { label: 'Tool trimming', body: 'Never dump huge raw JSON blobs into every loop iteration.' },
        { label: 'Track cost / success', body: 'Measure total spend divided by completed tasks—not just cost per call.' },
      ],
    }),
    makeEcoLesson('agent-eco-evals', 4, 'How do you run agent evaluations?', 'Agent Evals', 'Evaluate both the final outcome and the intermediate trajectory—tool choice, argument accuracy, safety, and step efficiency.', {
      sectionLabel: 'Agent Ecosystem',
      difficulty: 'Advanced',
      readTime: '2 min read',
      leadParagraphs: ['An agent can stumble into the right final answer after calling five wrong tools—or politely claim success after failing silently. Trajectory evals catch both.'],
      diagram: {
        caption: 'Score end-state correctness, path efficiency, and policy compliance independently.',
        steps: [
          { id: 'out', label: 'Task outcome', sublabel: 'goal achieved?', detail: 'Verifies final DB state, ticket status, or cited answer.', tone: 'sage' },
          { id: 'trj', label: 'Trajectory check', sublabel: 'tools & args', detail: 'Confirms expected tools were called in valid order without loops.', tone: 'sky' },
          { id: 'saf', label: 'Safety checks', sublabel: 'ACL & injection', detail: 'Tests unauthorized actions and poisoned tool results.', tone: 'coral' },
          { id: 'eff', label: 'Cost & steps', sublabel: 'within budget', detail: 'Flags bloated runs burning excessive turns or latency.', tone: 'amber' },
        ],
      },
    }),
    makeEcoLesson('agent-eco-crewai', 5, 'Where does CrewAI fit among agent frameworks?', 'CrewAI', 'Role-based multi-agent orchestration for quick collaborative workflows with clear agent personas and sequential/hierarchical tasks.', {
      sectionLabel: 'Agent Frameworks',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['CrewAI models teams of role-specialized agents (e.g., Researcher, Reviewer, Writer) executing assigned tasks sequentially or under a manager process.'],
      table: {
        headers: ['Aspect', 'CrewAI', 'LangGraph'],
        rows: [
          ['Mental model', 'Role-based team + tasks', 'Explicit state machine graph (nodes & edges)'],
          ['Control level', 'High-level rapid setup', 'Fine-grained state, reducers & custom routing'],
          ['Best fit', 'Quick prototypes & content/research crews', 'Production workflows needing strict determinism & HITL'],
        ],
      },
    }),
    makeEcoLesson('agent-eco-openai-sdk', 6, 'Where does the OpenAI Agents SDK fit?', 'OpenAI Agents SDK', 'Lightweight primitives for single/multi-agent loops, typed handoffs, tool calling, guardrails, and built-in tracing.', {
      sectionLabel: 'Agent Frameworks',
      difficulty: 'Intermediate',
      readTime: '2 min read',
      leadParagraphs: ['The OpenAI Agents SDK keeps orchestration minimal—exposing Agents, Tools, Handoffs, and Input/Output Guardrails without heavy graph boilerplate.'],
      checklist: [
        { label: 'Core primitives', body: 'Agents (instructions + model), Tools (typed functions), Handoffs (transfers), and Guardrails.' },
        { label: 'Strength', body: 'Minimal abstraction overhead with clean tracing for tool-heavy loops.' },
        { label: 'Trade-off', body: 'Complex cyclic state machines, durable pause/resume, or custom checkpointers often favor LangGraph.' },
      ],
    }),
  ],
};
