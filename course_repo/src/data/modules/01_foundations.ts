import type { Module } from '../../types/course';

export const module01: Module = {
  id: 'm1-foundations',
  order: 1,
  title: 'LangGraph Foundations',
  shortTitle: 'Foundations',
  description: 'Why graphs beat linear chains, when to go agentic, and the three core building blocks of every StateGraph.',
  tone: 'sage',
  lessons: [
    {
      id: 'm1-l1-genai-vs-agentic',
      moduleId: 'm1-foundations',
      order: 1,
      title: 'Generative AI vs. Agentic AI',
      shortTitle: 'GenAI vs. Agentic AI',
      duration: '3 min',
      tagline: 'One-shot text generation stops after a single reply. An agent observes results, picks tools, and loops until the goal is done.',
      analogy: {
        title: 'Autocomplete vs. On-Call Engineer',
        body: 'Generative AI is like autocomplete suggesting one SQL query. Agentic AI is an on-call engineer who runs the query, reads the error log, adjusts the filter, and posts the fix.',
      },
      keyTakeaways: [
        'Generative AI follows a single pass: prompt in, completion out.',
        'Agentic AI keeps state, invokes tools, branches on results, and repeats until done.',
        'Use plain LLM calls for deterministic formatting; use agents when the next step depends on runtime feedback.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'prompt', label: 'Alert Input', sublabel: '502 spike', x: 96, y: 145, tone: 'stone', kind: 'terminal', w: 106, h: 46 },
        { id: 'llm', label: 'LLM Reason', sublabel: 'plan next step', x: 268, y: 145, tone: 'lavender' },
        { id: 'tool', label: 'Query Logs', sublabel: 'fetch metrics', x: 452, y: 84, tone: 'sky', kind: 'tool' },
        { id: 'check', label: 'Solved?', sublabel: 'evaluate', x: 452, y: 206, tone: 'amber', kind: 'router' },
        { id: 'end', label: 'END', sublabel: 'post RCA', x: 644, y: 206, tone: 'sage', kind: 'terminal', w: 96, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'prompt', to: 'llm' },
        { id: 'e2', from: 'llm', to: 'tool', label: 'act', curve: -10 },
        { id: 'e3', from: 'tool', to: 'check', label: 'observe' },
        { id: 'e4', from: 'check', to: 'llm', label: 'retry', route: 'loop-bottom', curve: 42, dashed: true },
        { id: 'e5', from: 'check', to: 'end', label: 'done' },
      ],
      steps: [
        {
          title: 'Goal arrives',
          caption: 'Instead of asking for one paragraph, the system receives a task to resolve.',
          activeNodes: ['prompt'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: '502 alert' },
          state: { alert: 'api-gateway 502 spike', attempts: 0, resolved: false },
          changedKeys: ['alert'],
        },
        {
          title: 'Model chooses an action',
          caption: 'The LLM decides it needs real telemetry before guessing the root cause.',
          activeNodes: ['llm'],
          visitedNodes: ['prompt'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'tool call' },
          state: { alert: 'api-gateway 502 spike', next_action: 'query_logs', attempts: 1, resolved: false },
          changedKeys: ['next_action', 'attempts'],
        },
        {
          title: 'Tool returns real evidence',
          caption: 'Logs come back showing an expired upstream TLS cert—new data the prompt never had.',
          activeNodes: ['tool', 'check'],
          visitedNodes: ['prompt', 'llm'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'TLS err' },
          state: { finding: 'upstream TLS expired', attempts: 1, resolved: false },
          changedKeys: ['finding'],
        },
        {
          title: 'Loop or finish',
          caption: 'If evidence is incomplete, it loops back to reason again. Here it is clear, so it exits.',
          activeNodes: ['check', 'end'],
          visitedNodes: ['prompt', 'llm', 'tool'],
          activeEdges: ['e5'],
          packet: { edgeId: 'e5', label: 'RCA ready' },
          badge: 'Goal reached',
          state: { finding: 'upstream TLS expired', attempts: 1, resolved: true },
          changedKeys: ['resolved'],
        },
      ],
      code: {
        filename: 'agent_goal.py',
        snippet: `from pydantic import BaseModel

class IncidentTask(BaseModel):
    service: str
    attempts: int = 0
    resolved: bool = False

def inspect_task(task: IncidentTask) -> IncidentTask:
    task.attempts += 1
    task.resolved = task.attempts >= 1
    return task

result = inspect_task(IncidentTask(service="api-gateway"))
print(result.model_dump())`,
        note: 'Agentic workflows wrap typed state and run it through small, inspectable decision functions.',
      },
      comparison: {
        headers: ['Trait', 'Generative AI', 'Agentic AI'],
        rows: [
          ['Execution', 'Single pass (1 call)', 'Multi-step loop until goal is met'],
          ['State', 'Stateless between calls', 'Maintains structured shared state'],
          ['Tools & APIs', 'Usually none', 'Calls tools, reads logs, takes actions'],
          ['Who steers?', 'Human picks every step', 'Graph & LLM pick the next branch'],
        ],
      },
      quiz: {
        question: 'Which trait most clearly distinguishes Agentic AI from plain Generative AI?',
        options: [
          'It always uses a larger language model',
          'It can take actions, read feedback, and loop across steps using shared state',
          'It only works with Python dictionaries',
        ],
        correctIndex: 1,
        explanation: 'Model size does not make a system agentic—stateful multi-step control with tools and feedback loops does.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/01_langgraph_basics.ipynb',
    },
    {
      id: 'm1-l2-langchain-vs-langgraph',
      moduleId: 'm1-foundations',
      order: 2,
      title: 'LangChain vs. LangGraph',
      shortTitle: 'Why LangGraph?',
      duration: '4 min',
      tagline: 'LCEL chains are Directed Acyclic Graphs (DAGs)—great straight lines, zero loops. LangGraph adds cycles, shared state, and persistence.',
      analogy: {
        title: 'Conveyor Belt vs. Railway Switchyard',
        body: 'A LangChain chain is a straight conveyor belt: A → B → C. LangGraph is a switchyard with tracks that branch, merge, loop back on failure, and pause at signals.',
      },
      keyTakeaways: [
        'Keep using LangChain components (prompts, chat models, tools) inside your LangGraph nodes.',
        'Switch to LangGraph the moment you need retries, self-correction, branching, or human approval.',
        'Every LangGraph loop should carry a counter or guard so it terminates safely.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'draft', label: 'Write PR', sublabel: 'generate patch', x: 112, y: 145, tone: 'sky' },
        { id: 'test', label: 'Run Tests', sublabel: 'pytest suite', x: 306, y: 145, tone: 'amber' },
        { id: 'gate', label: 'Pass?', sublabel: 'check status', x: 492, y: 145, tone: 'lavender', kind: 'router' },
        { id: 'done', label: 'END', sublabel: 'merge ready', x: 660, y: 145, tone: 'sage', kind: 'terminal', w: 92, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'draft', to: 'test' },
        { id: 'e2', from: 'test', to: 'gate' },
        { id: 'e3', from: 'gate', to: 'done', label: 'pass' },
        { id: 'e4', from: 'gate', to: 'draft', label: 'fail & tries < 3', route: 'loop-top', curve: 58, dashed: true },
      ],
      steps: [
        {
          title: 'First patch generated',
          caption: 'A linear chain would stop right after writing and running tests once.',
          activeNodes: ['draft'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'patch v1' },
          state: { patch: 'v1', tests_passed: false, tries: 1 },
          changedKeys: ['patch', 'tries'],
        },
        {
          title: 'CI fails on an edge case',
          caption: 'Tests return an assertion failure. In a DAG, you have to manually wrap everything in Python while-loops.',
          activeNodes: ['test', 'gate'],
          visitedNodes: ['draft'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'FAIL' },
          state: { patch: 'v1', tests_passed: false, error: 'AssertionError: 404', tries: 1 },
          changedKeys: ['error'],
        },
        {
          title: 'LangGraph cycles cleanly back',
          caption: 'The router sees tries < 3 and sends state directly back to Write PR with the error attached.',
          activeNodes: ['draft'],
          visitedNodes: ['test', 'gate'],
          activeEdges: ['e4'],
          packet: { edgeId: 'e4', label: 'retry #2' },
          badge: 'Cycle edge',
          state: { patch: 'v2', error: 'AssertionError: 404', tries: 2 },
          changedKeys: ['patch', 'tries'],
        },
        {
          title: 'Second pass succeeds',
          caption: 'Tests turn green and the router exits to END. Same graph, zero ad-hoc glue code.',
          activeNodes: ['gate', 'done'],
          visitedNodes: ['draft', 'test'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'PASS' },
          state: { patch: 'v2', tests_passed: true, error: null, tries: 2 },
          changedKeys: ['tests_passed', 'error'],
        },
      ],
      code: {
        filename: 'retry_router.py',
        snippet: `from pydantic import BaseModel

class PatchState(BaseModel):
    tests_passed: bool = False
    tries: int = 0

def route_after_test(state: PatchState) -> str:
    if state.tests_passed or state.tries >= 3:
        return "end"
    return "write_pr"

# graph.add_conditional_edges("run_tests", route_after_test)`,
        note: 'LangGraph does not replace LangChain—it orchestrates LangChain calls inside cyclic, stateful graphs.',
      },
      comparison: {
        headers: ['Feature', 'LangChain (LCEL)', 'LangGraph'],
        rows: [
          ['Topology', 'DAG (no cycles)', 'Cyclic directed graph'],
          ['Retry / self-fix', 'Manual Python loop', 'Native conditional loop edge'],
          ['Persistence', 'Basic chat history', 'Checkpointed snapshots per step'],
          ['Best for', 'Prompt → LLM → Parser', 'Agents, HITL, multi-agent systems'],
        ],
      },
      quiz: {
        question: 'When is LangGraph clearly a better fit than a simple LCEL chain?',
        options: [
          'Formatting one prompt into JSON',
          'Building a workflow that retries, branches, and pauses for human approval',
          'Streaming tokens from a single chat model call',
        ],
        correctIndex: 1,
        explanation: 'LCEL shines for straight pipelines; LangGraph is built for cycles, shared state, and pause/resume control.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/01_langgraph_basics.ipynb',
    },
    {
      id: 'm1-l3-stategraph-anatomy',
      moduleId: 'm1-foundations',
      order: 3,
      title: 'Anatomy of a StateGraph',
      shortTitle: 'State, Nodes & Edges',
      duration: '4 min',
      tagline: 'Every LangGraph app comes down to three primitives: a shared State schema, Node functions, and Edges connecting them.',
      analogy: {
        title: 'Shared Incident Whiteboard',
        body: 'State is the whiteboard everyone reads. Nodes are engineers updating their line on the board. Edges are the arrows deciding who steps up next.',
      },
      keyTakeaways: [
        'State is the typed single source of truth passed into every node.',
        'Each Node is a plain Python function that returns only the fields it wants to update.',
        'Calling .compile() freezes the graph and checks for dangling edges before execution.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'start', label: 'START', x: 84, y: 145, tone: 'stone', kind: 'terminal' },
        { id: 'parse', label: 'parse_alert', sublabel: 'Node 1', x: 256, y: 145, tone: 'sky' },
        { id: 'assign', label: 'assign_team', sublabel: 'Node 2', x: 472, y: 145, tone: 'sage' },
        { id: 'end', label: 'END', x: 660, y: 145, tone: 'stone', kind: 'terminal' },
        { id: 'state', label: 'Shared State', sublabel: 'IncidentState', x: 364, y: 244, tone: 'lavender', kind: 'store', w: 164, h: 48 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'parse', label: 'edge' },
        { id: 'e2', from: 'parse', to: 'assign', label: 'edge' },
        { id: 'e3', from: 'assign', to: 'end', label: 'edge' },
        { id: 's1', from: 'parse', to: 'state', dashed: true, label: 'update' },
        { id: 's2', from: 'assign', to: 'state', dashed: true, label: 'update' },
      ],
      steps: [
        {
          title: 'Initial state enters at START',
          caption: 'graph.invoke(initial_state) injects your typed payload at the virtual START node.',
          activeNodes: ['start', 'state'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'init' },
          state: { raw: 'DB latency > 2s', severity: '', owner: '' },
          changedKeys: ['raw'],
        },
        {
          title: 'Node 1 reads & returns a partial patch',
          caption: 'parse_alert returns {"severity": "high"}. LangGraph merges it into the shared State.',
          activeNodes: ['parse'],
          visitedNodes: ['start'],
          activeEdges: ['s1'],
          packet: { edgeId: 's1', label: 'severity' },
          state: { raw: 'DB latency > 2s', severity: 'high', owner: '' },
          changedKeys: ['severity'],
        },
        {
          title: 'Edge hands control to Node 2',
          caption: 'assign_team reads state.severity and writes {"owner": "platform-sre"}.',
          activeNodes: ['assign'],
          visitedNodes: ['start', 'parse'],
          activeEdges: ['e2', 's2'],
          packet: { edgeId: 's2', label: 'owner' },
          state: { raw: 'DB latency > 2s', severity: 'high', owner: 'platform-sre' },
          changedKeys: ['owner'],
        },
        {
          title: 'END returns final State',
          caption: 'After reaching END, invoke() returns the merged final state object to your caller.',
          activeNodes: ['end', 'state'],
          visitedNodes: ['start', 'parse', 'assign'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'final' },
          badge: 'Compiled & run',
          state: { raw: 'DB latency > 2s', severity: 'high', owner: 'platform-sre' },
        },
      ],
      code: {
        filename: 'stategraph_basics.py',
        snippet: `from pydantic import BaseModel
from langgraph.graph import StateGraph, START, END

class IncidentState(BaseModel):
    raw: str
    severity: str = ""
    owner: str = ""

def parse_alert(s: IncidentState) -> dict:
    return {"severity": "high" if "latency" in s.raw else "low"}

def assign_team(s: IncidentState) -> dict:
    return {"owner": "platform-sre" if s.severity == "high" else "triage-bot"}

g = StateGraph(IncidentState)
g.add_node("parse", parse_alert)
g.add_node("assign", assign_team)
g.add_edge(START, "parse")
g.add_edge("parse", "assign")
g.add_edge("assign", END)
app = g.compile()`,
        note: 'Nodes never call each other directly—edges wire the flow so you can re-route or pause cleanly.',
      },
      quiz: {
        question: 'What does a LangGraph node function typically return?',
        options: [
          'The next node function object to invoke',
          'A partial dict of only the state fields it wants to update',
          'A compiled StateGraph instance',
        ],
        correctIndex: 1,
        explanation: 'Nodes return partial updates; LangGraph merges them into the shared State automatically.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/02_langgraph_stategraph_basics.ipynb',
    },
  ],
};
