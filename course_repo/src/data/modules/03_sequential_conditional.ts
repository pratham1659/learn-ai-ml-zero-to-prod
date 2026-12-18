import type { Module } from '../../types/course';

export const module03: Module = {
  id: 'm3-routing',
  order: 3,
  title: 'Sequential & Conditional Flow',
  shortTitle: 'Routing',
  description: 'Build clean multi-stage pipelines and dynamic routers using add_edge and add_conditional_edges.',
  tone: 'sky',
  lessons: [
    {
      id: 'm3-l1-sequential',
      moduleId: 'm3-routing',
      order: 1,
      title: 'Sequential Pipelines',
      shortTitle: 'Sequential Edges',
      duration: '3 min',
      tagline: 'Chain deterministic stages one after another so each node owns one crisp responsibility.',
      analogy: {
        title: 'CI/CD Build Pipeline',
        body: 'Lint → Test → Build. Each step finishes its job, writes its result on the build artifact, and passes control to the next stage.',
      },
      keyTakeaways: [
        'Use add_edge(A, B) whenever B must always run after A.',
        'Small, single-purpose nodes are far easier to test and inspect than one giant prompt.',
        'State accumulates stage outputs cleanly from START to END.',
      ],
      viewBox: [760, 250],
      nodes: [
        { id: 'start', label: 'START', x: 66, y: 125, tone: 'stone', kind: 'terminal', w: 78, h: 40 },
        { id: 'lint', label: 'lint_code', sublabel: 'stage 1', x: 204, y: 125, tone: 'sky', w: 122 },
        { id: 'test', label: 'run_tests', sublabel: 'stage 2', x: 378, y: 125, tone: 'amber', w: 122 },
        { id: 'build', label: 'build_img', sublabel: 'stage 3', x: 552, y: 125, tone: 'sage', w: 122 },
        { id: 'end', label: 'END', x: 690, y: 125, tone: 'stone', kind: 'terminal', w: 78, h: 40 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'lint' },
        { id: 'e2', from: 'lint', to: 'test' },
        { id: 'e3', from: 'test', to: 'build' },
        { id: 'e4', from: 'build', to: 'end' },
      ],
      steps: [
        {
          title: 'Stage 1: lint_code',
          caption: 'Lint checks style and records lint_ok = true in shared state.',
          activeNodes: ['lint'],
          visitedNodes: ['start'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'commit' },
          state: { commit: 'a1b2c3', lint_ok: true },
          changedKeys: ['commit', 'lint_ok'],
        },
        {
          title: 'Stage 2: run_tests',
          caption: 'Tests run next and attach their summary without touching lint_ok.',
          activeNodes: ['test'],
          visitedNodes: ['start', 'lint'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'lint ok' },
          state: { commit: 'a1b2c3', lint_ok: true, tests: '18 passed' },
          changedKeys: ['tests'],
        },
        {
          title: 'Stage 3: build_img',
          caption: 'Docker image is tagged using the commit SHA already in state.',
          activeNodes: ['build'],
          visitedNodes: ['start', 'lint', 'test'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '18 pass' },
          state: { commit: 'a1b2c3', lint_ok: true, tests: '18 passed', image: 'api:a1b2c3' },
          changedKeys: ['image'],
        },
        {
          title: 'Pipeline finishes at END',
          caption: 'Every stage output lives together in one final state object.',
          activeNodes: ['end'],
          visitedNodes: ['start', 'lint', 'test', 'build'],
          activeEdges: ['e4'],
          packet: { edgeId: 'e4', label: 'api:a1b2c3' },
          badge: 'Complete',
          state: { commit: 'a1b2c3', lint_ok: true, tests: '18 passed', image: 'api:a1b2c3' },
        },
      ],
      code: {
        filename: 'sequential_ci.py',
        snippet: `from pydantic import BaseModel
from langgraph.graph import StateGraph, START, END

class CiState(BaseModel):
    commit: str
    lint_ok: bool = False
    image: str = ""

def lint_code(s: CiState) -> dict: return {"lint_ok": True}
def build_img(s: CiState) -> dict: return {"image": f"api:{s.commit}"}

g = StateGraph(CiState)
g.add_node("lint", lint_code)
g.add_node("build", build_img)
g.add_edge(START, "lint")
g.add_edge("lint", "build")
g.add_edge("build", END)`,
        note: 'Start sequential first. Only add branching or parallelism when a stage genuinely needs it.',
      },
      quiz: {
        question: 'Which method wires a guaranteed step A → B transition in LangGraph?',
        options: ['g.add_edge("A", "B")', 'g.add_node("A", "B")', 'g.connect_state("A", "B")'],
        correctIndex: 0,
        explanation: 'add_edge creates a deterministic, unconditional transition from node A to node B.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/04_sequential_graph.ipynb',
    },
    {
      id: 'm3-l2-conditional',
      moduleId: 'm3-routing',
      order: 2,
      title: 'Conditional Edges & Routers',
      shortTitle: 'Conditional Routing',
      duration: '4 min',
      tagline: 'Two pieces power branching: a router function that inspects state, and add_conditional_edges that maps its return value to the next node.',
      analogy: {
        title: 'API Gateway Route Table',
        body: 'Just like an API gateway reads a URL path and forwards /auth to one service and /docs to another, a router inspects state and returns the next node name.',
      },
      keyTakeaways: [
        'Router functions return a string key (or Literal), never the node output dict.',
        'Keep the mapping dict explicit so LangGraph can validate and draw every possible branch.',
        'All branches can converge back to a single formatter/response node before END.',
      ],
      viewBox: [760, 295],
      nodes: [
        { id: 'start', label: 'START', x: 74, y: 148, tone: 'stone', kind: 'terminal', w: 80, h: 42 },
        { id: 'router', label: 'classify()', sublabel: 'check severity', x: 242, y: 148, tone: 'amber', kind: 'router', w: 132 },
        { id: 'p1', label: 'page_oncall', sublabel: 'P1 alert', x: 458, y: 74, tone: 'coral', w: 130, h: 50 },
        { id: 'p3', label: 'open_ticket', sublabel: 'P3 backlog', x: 458, y: 222, tone: 'sage', w: 130, h: 50 },
        { id: 'reply', label: 'send_summary', sublabel: 'converge', x: 654, y: 148, tone: 'sky', w: 126 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'router' },
        { id: 'e2', from: 'router', to: 'p1', label: 'critical', curve: -12 },
        { id: 'e3', from: 'router', to: 'p3', label: 'normal', curve: 12 },
        { id: 'e4', from: 'p1', to: 'reply', curve: -10 },
        { id: 'e5', from: 'p3', to: 'reply', curve: 10 },
      ],
      steps: [
        {
          title: 'Incident reaches router',
          caption: 'The router inspects state.code and sees HTTP 503 on checkout.',
          activeNodes: ['router'],
          visitedNodes: ['start'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: '503' },
          state: { code: 503, route: '', action: '' },
          changedKeys: ['code'],
        },
        {
          title: 'Router returns "critical"',
          caption: 'add_conditional_edges looks up "critical" in the path map and selects page_oncall.',
          activeNodes: ['p1'],
          visitedNodes: ['start', 'router'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'critical' },
          badge: 'Branch chosen',
          state: { code: 503, route: 'critical', action: 'paged SRE on-call' },
          changedKeys: ['route', 'action'],
        },
        {
          title: 'Branches converge cleanly',
          caption: 'Notice open_ticket never ran. Both branches lead to send_summary for a consistent output.',
          activeNodes: ['reply'],
          visitedNodes: ['start', 'router', 'p1'],
          activeEdges: ['e4'],
          packet: { edgeId: 'e4', label: 'summary' },
          state: { code: 503, route: 'critical', action: 'paged SRE on-call', notified: true },
          changedKeys: ['notified'],
        },
      ],
      code: {
        filename: 'conditional_router.py',
        snippet: `from typing import Literal
from pydantic import BaseModel
from langgraph.graph import StateGraph, START, END

class Alert(BaseModel):
    code: int
    action: str = ""

def route_alert(s: Alert) -> Literal["page", "ticket"]:
    return "page" if s.code >= 500 else "ticket"

g = StateGraph(Alert)
g.add_conditional_edges(START, route_alert, {
    "page": "page_oncall",
    "ticket": "open_ticket",
})`,
        note: 'Type-hinting Literal["page", "ticket"] makes your routing contract clear for both editors and graph visualizers.',
      },
      quiz: {
        question: 'What should a conditional router function return?',
        options: [
          'A partial state dictionary to merge',
          'A route label/node key used to pick the next edge',
          'A list of all nodes already visited',
        ],
        correctIndex: 1,
        explanation: 'Router functions decide WHERE to go next by returning a route key—they do not mutate state directly.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/02_langgraph_stategraph_basics.ipynb',
    },
    {
      id: 'm3-l3-error-paths',
      moduleId: 'm3-routing',
      order: 3,
      title: 'Fallback & Error Paths',
      shortTitle: 'Error Routing',
      duration: '3 min',
      tagline: 'Treat failures as first-class graph states instead of crashing the whole workflow with an unhandled exception.',
      analogy: {
        title: 'Circuit Breaker With a Backup Cache',
        body: 'If the primary database times out, the request does not crash the site—it cleanly diverts to a cached snapshot and flags the warning.',
      },
      keyTakeaways: [
        'Store error: str | None on state so downstream routers can inspect it.',
        'Route failed tool/API calls to a fallback node (cache, retry, or human escalation).',
        'Fallback nodes let you return a graceful partial answer plus structured diagnostics.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'fetch', label: 'fetch_metrics', sublabel: 'primary API', x: 140, y: 145, tone: 'sky', kind: 'tool' },
        { id: 'check', label: 'ok?', sublabel: 'error check', x: 344, y: 145, tone: 'amber', kind: 'router', w: 108 },
        { id: 'cache', label: 'read_cache', sublabel: 'stale snapshot', x: 540, y: 80, tone: 'coral', w: 132, h: 48 },
        { id: 'format', label: 'format_report', sublabel: 'attach note', x: 540, y: 210, tone: 'sage', w: 132, h: 48 },
        { id: 'end', label: 'END', x: 696, y: 145, tone: 'stone', kind: 'terminal', w: 74, h: 40 },
      ],
      edges: [
        { id: 'e1', from: 'fetch', to: 'check' },
        { id: 'e2', from: 'check', to: 'cache', label: 'timeout', curve: -10 },
        { id: 'e3', from: 'check', to: 'format', label: 'ok', curve: 10 },
        { id: 'e4', from: 'cache', to: 'end', curve: -8 },
        { id: 'e5', from: 'format', to: 'end', curve: 8 },
      ],
      steps: [
        {
          title: 'Primary API times out',
          caption: 'The node catches the timeout and writes error="timeout" into state instead of crashing.',
          activeNodes: ['fetch', 'check'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'error' },
          state: { error: 'Prometheus timeout', source: 'none' },
          changedKeys: ['error'],
        },
        {
          title: 'Router diverts to fallback',
          caption: 'Seeing state.error != None, the conditional edge routes straight to read_cache.',
          activeNodes: ['cache'],
          visitedNodes: ['fetch', 'check'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'fallback' },
          badge: 'Graceful degrade',
          state: { error: 'Prometheus timeout', source: 'redis-cache', cpu: '74%' },
          changedKeys: ['source', 'cpu'],
        },
        {
          title: 'Caller still gets a useful answer',
          caption: 'The graph finishes cleanly with source="redis-cache" and the original error intact for debugging.',
          activeNodes: ['end'],
          visitedNodes: ['fetch', 'check', 'cache'],
          activeEdges: ['e4'],
          packet: { edgeId: 'e4', label: '74% (cached)' },
          state: { error: 'Prometheus timeout', source: 'redis-cache', cpu: '74%' },
        },
      ],
      code: {
        filename: 'error_fallback.py',
        snippet: `from pydantic import BaseModel

class MetricState(BaseModel):
    cpu: str = ""
    error: str | None = None
    source: str = "live"

def route_metrics(s: MetricState) -> str:
    return "read_cache" if s.error else "format_report"

def read_cache(s: MetricState) -> dict:
    return {"cpu": "74%", "source": "redis-cache"}`,
        note: 'Explicit error fields turn invisible try/except blocks into visible, testable graph edges.',
      },
      quiz: {
        question: 'Why store error details in State instead of swallowing exceptions silently?',
        options: [
          'So downstream routers can branch to retries or fallbacks explicitly',
          'Because Python cannot catch exceptions inside functions',
          'To skip compiling the graph',
        ],
        correctIndex: 0,
        explanation: 'Putting error state on the graph makes fallback behavior visible, inspectable, and replayable.',
      },
    },
  ],
};
