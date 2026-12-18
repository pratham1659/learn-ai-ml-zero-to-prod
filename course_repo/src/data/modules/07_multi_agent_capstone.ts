import type { Module } from '../../types/course';

export const module07: Module = {
  id: 'm7-capstone',
  order: 7,
  title: 'Production & Capstone',
  shortTitle: 'Capstone',
  description: 'Stream live node events, compose subgraphs into multi-agent systems, and trace a complete DevOps deploy-approval workflow.',
  tone: 'accent',
  lessons: [
    {
      id: 'm7-l1-streaming',
      moduleId: 'm7-capstone',
      order: 1,
      title: 'Streaming Events & Observability',
      shortTitle: 'Streaming',
      duration: '3 min',
      tagline: 'Never leave users staring at a blank spinner—stream state updates node by node as your graph executes.',
      analogy: {
        title: 'Live CI Log Tail',
        body: 'invoke() waits for the entire build and prints once at the end. stream() tails every step live so users see progress immediately.',
      },
      keyTakeaways: [
        'stream_mode="updates" emits only each node’s partial state diff—ideal for progress UIs.',
        'stream_mode="values" emits the full state snapshot after every superstep.',
        'Pair with LangSmith env vars to trace latency, token usage, and exact edge decisions.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'n1', label: 'fetch_diff', sublabel: '0.3s', x: 112, y: 120, tone: 'sky', w: 120 },
        { id: 'n2', label: 'scan_sec', sublabel: '0.6s', x: 300, y: 120, tone: 'amber', w: 120 },
        { id: 'n3', label: 'summarize', sublabel: '0.4s', x: 488, y: 120, tone: 'sage', w: 120 },
        { id: 'ui', label: 'Live UI', sublabel: 'stream chunks', x: 668, y: 120, tone: 'accent', w: 116 },
      ],
      edges: [
        { id: 'e1', from: 'n1', to: 'n2' },
        { id: 'e2', from: 'n2', to: 'n3' },
        { id: 'e3', from: 'n3', to: 'ui' },
        { id: 's1', from: 'n1', to: 'ui', label: 'chunk 1', route: 'loop-bottom', curve: 46, dashed: true },
        { id: 's2', from: 'n2', to: 'ui', label: 'chunk 2', route: 'loop-top', curve: 46, dashed: true },
      ],
      steps: [
        {
          title: 'Chunk 1 arrives at 0.3s',
          caption: 'The UI immediately shows "Fetched diff" instead of waiting 1.3s for the full run.',
          activeNodes: ['n1', 'ui'],
          activeEdges: ['s1'],
          packet: { edgeId: 's1', label: '{fetch_diff}' },
          state: { event: 'fetch_diff', files_changed: 4 },
          changedKeys: ['event', 'files_changed'],
        },
        {
          title: 'Chunk 2 arrives at 0.6s',
          caption: 'Security scan finishes and streams just its incremental update.',
          activeNodes: ['n2', 'ui'],
          visitedNodes: ['n1'],
          activeEdges: ['s2'],
          packet: { edgeId: 's2', label: '{scan_sec}' },
          state: { event: 'scan_sec', vulns: 0 },
          changedKeys: ['event', 'vulns'],
        },
        {
          title: 'Final summary streams at 1.3s',
          caption: 'Same graph, much better UX—users watch each stage turn green live.',
          activeNodes: ['n3', 'ui'],
          visitedNodes: ['n1', 'n2'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'complete' },
          badge: 'Real-time',
          state: { event: 'summarize', status: 'ready' },
          changedKeys: ['event', 'status'],
        },
      ],
      code: {
        filename: 'stream_updates.py',
        snippet: `for chunk in app.stream({"pr": 42}, stream_mode="updates"):
    for node_name, diff in chunk.items():
        print(f"[{node_name}] -> {diff}")`,
        note: 'Swap stream_mode="updates" for "values" whenever you want the complete snapshot on each tick.',
      },
      quiz: {
        question: 'Which stream_mode emits only the dict returned by the node that just ran?',
        options: ['stream_mode="updates"', 'stream_mode="full"', 'stream_mode="silent"'],
        correctIndex: 0,
        explanation: '"updates" emits compact {node_name: partial_diff} dicts; "values" emits the full state.',
      },
      sourceRef: '06_AgenticAI/02_Agents_and_Observability/02_langsmith_observability.ipynb',
    },
    {
      id: 'm7-l2-subgraphs',
      moduleId: 'm7-capstone',
      order: 2,
      title: 'Subgraphs & Multi-Agent Handoffs',
      shortTitle: 'Subgraphs',
      duration: '4 min',
      tagline: 'Compile a specialized graph and add it as a single node inside a parent supervisor graph to keep complex systems modular.',
      analogy: {
        title: 'Engineering Manager & Specialist Squads',
        body: 'The Supervisor does not debug SQL or write unit tests itself—it delegates cleanly to the Diagnostics Squad and Patch Squad, then collects their reports.',
      },
      keyTakeaways: [
        'A compiled StateGraph behaves like a normal node inside a parent graph.',
        'Keep each subgraph focused on one domain with its own testable state and tools.',
        'Supervisor routing chooses which specialist subgraph runs next until done.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'sup', label: 'supervisor', sublabel: 'routes tasks', x: 146, y: 145, tone: 'lavender', kind: 'router', w: 142 },
        { id: 'diag', label: 'diag_graph', sublabel: 'logs + metrics', x: 422, y: 74, tone: 'sky', kind: 'subgraph', w: 158, h: 56 },
        { id: 'patch', label: 'patch_graph', sublabel: 'fix + pytest', x: 422, y: 216, tone: 'mint', kind: 'subgraph', w: 158, h: 56 },
        { id: 'end', label: 'END', sublabel: 'final RCA', x: 668, y: 145, tone: 'sage', kind: 'terminal', w: 90, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'sup', to: 'diag', label: 'diagnose', curve: -14 },
        { id: 'e2', from: 'diag', to: 'sup', label: 'report', curve: -10, dashed: true },
        { id: 'e3', from: 'sup', to: 'patch', label: 'fix bug', curve: 14 },
        { id: 'e4', from: 'patch', to: 'sup', label: 'diff', curve: 10, dashed: true },
        { id: 'e5', from: 'sup', to: 'end', label: 'done' },
      ],
      steps: [
        {
          title: 'Supervisor delegates diagnosis',
          caption: 'No root cause yet, so Supervisor invokes the compiled diag_graph subgraph.',
          activeNodes: ['sup', 'diag'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'incident' },
          state: { stage: 'diagnose', root_cause: '' },
          changedKeys: ['stage'],
        },
        {
          title: 'Diagnostics subgraph returns findings',
          caption: 'Internally it ran 3 nodes; to the Supervisor, it returned one clean summary.',
          activeNodes: ['diag', 'sup'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'null pool' },
          state: { stage: 'diagnosed', root_cause: 'DB pool exhausted' },
          changedKeys: ['stage', 'root_cause'],
        },
        {
          title: 'Supervisor delegates fix',
          caption: 'Next it calls patch_graph to bump pool size and verify unit tests.',
          activeNodes: ['patch'],
          visitedNodes: ['diag'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'patch task' },
          badge: 'Subgraph active',
          state: { stage: 'patched', root_cause: 'DB pool exhausted', pr: '#108' },
          changedKeys: ['stage', 'pr'],
        },
        {
          title: 'Supervisor finishes',
          caption: 'All checks passed—Supervisor exits to END with the complete incident summary.',
          activeNodes: ['sup', 'end'],
          visitedNodes: ['diag', 'patch'],
          activeEdges: ['e5'],
          packet: { edgeId: 'e5', label: 'PR #108' },
          state: { stage: 'done', root_cause: 'DB pool exhausted', pr: '#108' },
          changedKeys: ['stage'],
        },
      ],
      code: {
        filename: 'supervisor_subgraph.py',
        snippet: `from langgraph.graph import StateGraph, START, END

diag_app = build_diag_graph().compile()
patch_app = build_patch_graph().compile()

parent = StateGraph(IncidentState)
parent.add_node("supervisor", route_step)
parent.add_node("diagnose", diag_app)
parent.add_node("patch", patch_app)
parent.add_edge(START, "supervisor")`,
        note: 'Subgraphs let teams build and unit-test specialist agents independently before composing them.',
      },
      quiz: {
        question: 'How do you plug a compiled subgraph into a parent StateGraph?',
        options: [
          'Pass the compiled subgraph directly to parent.add_node(name, sub_app)',
          'Copy-paste every node into one giant file',
          'Wrap it inside a global variable',
        ],
        correctIndex: 0,
        explanation: 'Compiled StateGraphs implement the Runnable interface and act just like regular nodes.',
      },
      sourceRef: '06_AgenticAI/projects/02_multi_agent_research',
    },
    {
      id: 'm7-l3-deploy-capstone',
      moduleId: 'm7-capstone',
      order: 3,
      title: 'Capstone: SRE Deploy-Approval Graph',
      shortTitle: 'Deploy Capstone',
      duration: '5 min',
      tagline: 'Every concept together in one real-world workflow: validated state, parallel checks, conditional risk routing, HITL pause, and safe deploy.',
      analogy: {
        title: 'Automated Release Manager',
        body: 'Runs tests and security scans in parallel, pauses at a Slack approval button for risky prod changes, and rolls back automatically if health checks fail.',
      },
      keyTakeaways: [
        'Typed BaseModel state validates release metadata from step zero.',
        'Parallel fan-out cuts CI wait time while custom reducers merge every check cleanly.',
        'interrupt() + MemorySaver guarantee zero unapproved production deploys.',
      ],
      viewBox: [760, 320],
      nodes: [
        { id: 'start', label: 'START', sublabel: 'PR merged', x: 64, y: 160, tone: 'stone', kind: 'terminal', w: 78, h: 42 },
        { id: 'sec', label: 'sec_scan', sublabel: 'parallel', x: 214, y: 82, tone: 'amber', w: 118, h: 48 },
        { id: 'perf', label: 'load_test', sublabel: 'parallel', x: 214, y: 238, tone: 'sky', w: 118, h: 48 },
        { id: 'risk', label: 'score_risk', sublabel: 'reducer merge', x: 374, y: 160, tone: 'lavender', kind: 'router', w: 124 },
        { id: 'hitl', label: 'sre_approve', sublabel: 'interrupt()', x: 534, y: 92, tone: 'coral', kind: 'human', w: 124, h: 52 },
        { id: 'deploy', label: 'deploy_prod', sublabel: 'rollout', x: 534, y: 236, tone: 'sage', w: 124, h: 48 },
        { id: 'end', label: 'END', x: 694, y: 160, tone: 'stone', kind: 'terminal', w: 76, h: 42 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'sec', curve: -12 },
        { id: 'e2', from: 'start', to: 'perf', curve: 12 },
        { id: 'e3', from: 'sec', to: 'risk' },
        { id: 'e4', from: 'perf', to: 'risk' },
        { id: 'e5', from: 'risk', to: 'hitl', label: 'high risk' },
        { id: 'e6', from: 'risk', to: 'deploy', label: 'low risk' },
        { id: 'e7', from: 'hitl', to: 'deploy', label: 'resume=yes', dashed: true },
        { id: 'e8', from: 'deploy', to: 'end' },
        { id: 'e9', from: 'hitl', to: 'end', label: 'abort', curve: -14 },
      ],
      steps: [
        {
          title: '1. Fan-out parallel checks',
          caption: 'A release for payments-api triggers sec_scan and load_test concurrently.',
          activeNodes: ['start', 'sec', 'perf'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: 'scan' },
            { edgeId: 'e2', label: 'load' },
          ],
          state: { service: 'payments-api', checks: [] },
          changedKeys: ['service'],
        },
        {
          title: '2. Reducer merges check results',
          caption: 'Both checks return into checks[] via operator.add. score_risk flags payments-api as high risk.',
          activeNodes: ['risk'],
          visitedNodes: ['start', 'sec', 'perf'],
          activeEdges: ['e3', 'e4'],
          packets: [
            { edgeId: 'e3', label: '0 vulns', tone: 'amber' },
            { edgeId: 'e4', label: 'p95 ok', tone: 'sky' },
          ],
          state: { service: 'payments-api', checks: ['sec:ok', 'load:ok'], risk: 'high' },
          changedKeys: ['checks', 'risk'],
        },
        {
          title: '3. Conditional edge hits HITL gate',
          caption: 'High risk routes to sre_approve and freezes cleanly on interrupt() saved in MemorySaver.',
          activeNodes: ['hitl'],
          visitedNodes: ['start', 'sec', 'perf', 'risk'],
          activeEdges: ['e5'],
          pausedNode: 'hitl',
          badge: 'PAUSED — Awaiting SRE',
          state: { service: 'payments-api', risk: 'high', __interrupt__: 'Approve prod rollout?' },
          changedKeys: ['__interrupt__'],
        },
        {
          title: '4. Resumed with Command(resume="yes")',
          caption: 'On-call SRE approves; execution wakes up and proceeds directly to deploy_prod.',
          activeNodes: ['deploy'],
          visitedNodes: ['start', 'sec', 'perf', 'risk', 'hitl'],
          activeEdges: ['e7'],
          packet: { edgeId: 'e7', label: 'approved' },
          state: { service: 'payments-api', approved: true, deployed: true },
          changedKeys: ['approved', 'deployed'],
        },
        {
          title: '5. Release completes safely',
          caption: 'Every decision, check, and human approval is captured in one auditable checkpoint history.',
          activeNodes: ['end'],
          visitedNodes: ['start', 'sec', 'perf', 'risk', 'hitl', 'deploy'],
          activeEdges: ['e8'],
          packet: { edgeId: 'e8', label: 'live ✓' },
          badge: 'Course Complete',
          state: { service: 'payments-api', approved: true, deployed: true, status: 'healthy' },
          changedKeys: ['status'],
        },
      ],
      code: {
        filename: 'deploy_capstone.py',
        snippet: `from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import StateGraph, START, END
from langgraph.types import Command, interrupt

g = StateGraph(ReleaseState)
g.add_edge(START, "sec_scan")
g.add_edge(START, "load_test")
g.add_edge(["sec_scan", "load_test"], "score_risk")
g.add_conditional_edges("score_risk", route_risk)
g.add_edge("deploy_prod", END)

app = g.compile(checkpointer=MemorySaver())`,
        note: 'Passing a list ["sec_scan", "load_test"] into add_edge() creates a clean fan-in barrier.',
      },
      quiz: {
        question: 'In the capstone graph, which LangGraph features combine to stop an unapproved high-risk deploy?',
        options: [
          'Conditional routing + interrupt() + a checkpointer',
          'TypedDict alone',
          'stream_mode="updates" alone',
        ],
        correctIndex: 0,
        explanation: 'Conditional routing isolates high-risk releases, interrupt() pauses before deploy_prod, and the checkpointer persists state until Command(resume=...).',
      },
      lab: {
        title: 'Interactive Deploy-Approval Lab',
        description:
          'Run each section step by step like a notebook. Works offline in Preview Mode, or connect the local uv runner to execute real Python and LangGraph on your machine.',
        filename: 'deploy_capstone.py',
        uvPackages: ['langgraph', 'pydantic', 'python-dotenv'],
        envVars: [
          {
            key: 'GROQ_API_KEY',
            placeholder: 'gsk_... (optional)',
            hint: 'Optional: only needed if you extend nodes with live LLM calls.',
          },
          {
            key: 'LANGSMITH_API_KEY',
            placeholder: 'lsv2_... (optional)',
            hint: 'Optional: enables LangSmith trace logging when running locally.',
          },
          {
            key: 'DEPLOY_TARGET_SERVICE',
            placeholder: 'payments-api',
            hint: 'Service name tested by the capstone graph (default: payments-api).',
          },
        ],
        cells: [
          {
            id: 'cell-1-state',
            title: '1. Define Typed State & Reducer',
            explanation:
              'Start with a Pydantic BaseModel schema. checks uses Annotated[list[str], operator.add] so parallel security and load-test nodes append safely instead of colliding.',
            code: `import operator
import os
from typing import Annotated, Literal
from pydantic import BaseModel
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import StateGraph, START, END
from langgraph.types import Command, interrupt

class ReleaseState(BaseModel):
    service: str
    checks: Annotated[list[str], operator.add] = []
    risk: Literal["low", "high"] = "low"
    approved: bool = False
    deployed: bool = False
    status: str = "pending"

service_name = os.getenv("DEPLOY_TARGET_SERVICE") or "payments-api"
print("Schema ready for:", service_name)`,
            simulatedOutput: 'Schema ready for: payments-api',
          },
          {
            id: 'cell-2-parallel',
            title: '2. Parallel Check Nodes (Fan-Out)',
            explanation:
              'Each check returns a partial patch with its own list item. Because both run in the same superstep, the operator.add reducer merges them into checks[] automatically.',
            code: `def sec_scan(state: ReleaseState) -> dict:
    print(f"[sec_scan] scanning {state.service}...")
    return {"checks": ["sec:0-vulns"]}

def load_test(state: ReleaseState) -> dict:
    print(f"[load_test] testing {state.service}...")
    return {"checks": ["load:p95-42ms"]}

def score_risk(state: ReleaseState) -> dict:
    high_risk = any(k in state.service for k in ("pay", "auth", "billing"))
    risk = "high" if high_risk else "low"
    print(f"[score_risk] checks={state.checks} -> risk={risk}")
    return {"risk": risk}`,
            simulatedOutput: 'Defined nodes: sec_scan, load_test, score_risk',
          },
          {
            id: 'cell-3-hitl',
            title: '3. HITL Gate, Deploy & Router',
            explanation:
              'sre_approve freezes execution with interrupt() before any production mutation runs. route_risk sends high-risk services through the gate and low-risk ones straight to deploy_prod.',
            code: `def sre_approve(state: ReleaseState) -> dict:
    decision = interrupt(f"Approve prod rollout for {state.service}?")
    return {"approved": str(decision).lower() in ("yes", "y", "approve")}

def deploy_prod(state: ReleaseState) -> dict:
    if state.risk == "high" and not state.approved:
        print("[abort] release rejected by SRE")
        return {"deployed": False, "status": "aborted"}
    print(f"[deploy_prod] rolling out {state.service}")
    return {"deployed": True, "status": "healthy"}

def route_risk(state: ReleaseState) -> str:
    return "sre_approve" if state.risk == "high" else "deploy_prod"`,
            simulatedOutput: 'Defined HITL gate & conditional router',
          },
          {
            id: 'cell-4-compile',
            title: '4. Wire StateGraph & Pause at interrupt()',
            explanation:
              'Compile the graph with MemorySaver() so checkpoints persist per thread_id. Running invoke() fans out both checks, merges results, and pauses right at sre_approve.',
            code: `builder = StateGraph(ReleaseState)
builder.add_node("sec_scan", sec_scan)
builder.add_node("load_test", load_test)
builder.add_node("score_risk", score_risk)
builder.add_node("sre_approve", sre_approve)
builder.add_node("deploy_prod", deploy_prod)

builder.add_edge(START, "sec_scan")
builder.add_edge(START, "load_test")
builder.add_edge(["sec_scan", "load_test"], "score_risk")
builder.add_conditional_edges("score_risk", route_risk)
builder.add_edge("sre_approve", "deploy_prod")
builder.add_edge("deploy_prod", END)

app = builder.compile(checkpointer=MemorySaver())
cfg = {"configurable": {"thread_id": "release-42"}}
paused = app.invoke({"service": service_name}, config=cfg)
print("Paused interrupt:", paused.get("__interrupt__"))`,
            simulatedOutput: `[sec_scan] scanning payments-api...
[load_test] testing payments-api...
[score_risk] checks=['sec:0-vulns', 'load:p95-42ms'] -> risk=high
Paused interrupt: [Interrupt(value='Approve prod rollout for payments-api?')]`,
          },
          {
            id: 'cell-5-resume',
            title: '5. Resume with Command(resume=decision)',
            explanation:
              'Choose Approve or Reject below to send Command(resume=...) back into the exact same thread_id. Notice how no check re-runs—LangGraph resumes straight from the checkpoint.',
            isHitl: true,
            hitlPrompt: 'Approve prod rollout for payments-api?',
            code: `decision = os.getenv("HITL_DECISION", "yes")
final_state = app.invoke(Command(resume=decision), config=cfg)
print("Final state:", final_state)`,
            simulatedOutput: `[deploy_prod] rolling out payments-api
Final state: {'service': 'payments-api', 'checks': ['sec:0-vulns', 'load:p95-42ms'], 'risk': 'high', 'approved': True, 'deployed': True, 'status': 'healthy'}`,
          },
        ],
      },
    },
  ],
};
