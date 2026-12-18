import type { Module } from '../../types/course';

export const module05: Module = {
  id: 'm5-loops-tools',
  order: 5,
  title: 'Loops & Tool Calling',
  shortTitle: 'Tools & Loops',
  description: 'Build safe cyclic workflows, wire ToolNode and tools_condition, and run Writer–Reviewer refinement loops.',
  tone: 'mint',
  lessons: [
    {
      id: 'm5-l1-cyclic-guards',
      moduleId: 'm5-loops-tools',
      order: 1,
      title: 'Cyclic Graphs & Retry Guards',
      shortTitle: 'Safe Retry Loops',
      duration: '3 min',
      tagline: 'Loops let an agent recover from mistakes—retry guards guarantee it stops before burning your budget.',
      analogy: {
        title: 'Exponential Backoff Cap',
        body: 'Just like an HTTP client retries a flaky request up to 3 times and then escalates, every LangGraph loop needs an explicit max-iterations exit.',
      },
      keyTakeaways: [
        'Track iteration count directly inside your graph State.',
        'Always give the router a hard ceiling (e.g., tries >= 3) alongside the success check.',
        'LangGraph also enforces recursion_limit at runtime as a final safety net.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'gen', label: 'fix_bug', sublabel: 'tries += 1', x: 146, y: 145, tone: 'sky', w: 132 },
        { id: 'check', label: 'run_check', sublabel: 'verify output', x: 344, y: 145, tone: 'amber', w: 132 },
        { id: 'guard', label: 'exit?', sublabel: 'ok or tries>=3', x: 528, y: 145, tone: 'lavender', kind: 'router', w: 128 },
        { id: 'end', label: 'END', sublabel: 'done / escalate', x: 688, y: 145, tone: 'sage', kind: 'terminal', w: 88, h: 44 },
      ],
      edges: [
        { id: 'e1', from: 'gen', to: 'check' },
        { id: 'e2', from: 'check', to: 'guard' },
        { id: 'e3', from: 'guard', to: 'end', label: 'exit' },
        { id: 'e4', from: 'guard', to: 'gen', label: 'retry (<3)', route: 'loop-top', curve: 54, dashed: true },
      ],
      steps: [
        {
          title: 'Attempt 1 runs',
          caption: 'fix_bug increments tries to 1 and generates a candidate fix.',
          activeNodes: ['gen', 'check'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'try 1' },
          state: { tries: 1, passed: false },
          changedKeys: ['tries'],
        },
        {
          title: 'Check fails — guard allows retry',
          caption: 'tries (1) < 3, so the router loops state back to fix_bug.',
          activeNodes: ['guard', 'gen'],
          visitedNodes: ['check'],
          activeEdges: ['e2', 'e4'],
          packet: { edgeId: 'e4', label: 'retry' },
          state: { tries: 2, passed: false },
          changedKeys: ['tries'],
        },
        {
          title: 'Hard cap triggers safe exit',
          caption: 'If tries hits 3 without passing, the guard forces exit to END so you can escalate.',
          activeNodes: ['guard', 'end'],
          visitedNodes: ['gen', 'check'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'tries=3' },
          badge: 'Loop bounded',
          state: { tries: 3, passed: false, escalated: true },
          changedKeys: ['tries', 'escalated'],
        },
      ],
      code: {
        filename: 'retry_guard.py',
        snippet: `from pydantic import BaseModel

class FixState(BaseModel):
    tries: int = 0
    passed: bool = False

def should_continue(state: FixState) -> str:
    if state.passed or state.tries >= 3:
        return "end"
    return "fix_bug"

# Safety net at invoke time:
# app.invoke({"tries": 0}, config={"recursion_limit": 10})`,
        note: 'Defense in depth: combine an explicit state counter with config={"recursion_limit": N}.',
      },
      quiz: {
        question: 'What happens if a cyclic graph has no exit condition or max-retry guard?',
        options: [
          'LangGraph runs it forever without warning',
          'It keeps looping until hitting recursion_limit and raises GraphRecursionError',
          'It converts automatically into a parallel graph',
        ],
        correctIndex: 1,
        explanation: 'recursion_limit protects your app from infinite loops, but an explicit state counter lets you exit gracefully first.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/06_iterative_tools.ipynb',
    },
    {
      id: 'm5-l2-toolnode',
      moduleId: 'm5-loops-tools',
      order: 2,
      title: 'ToolNode & tools_condition',
      shortTitle: 'Tool Calling',
      duration: '4 min',
      tagline: 'Two built-in helpers turn any tool-bound LLM into a working agent loop: ToolNode executes calls, and tools_condition routes them.',
      analogy: {
        title: 'Chef Calling the Pantry Runner',
        body: 'The LLM writes an order slip (tool_calls). tools_condition checks if a slip exists—if yes, ToolNode fetches the ingredient and hands it right back to the chef.',
      },
      keyTakeaways: [
        'The LLM does not execute Python directly—it emits structured tool_calls metadata.',
        'ToolNode runs the matching Python function and appends a ToolMessage back into messages.',
        'tools_condition routes to "tools" if tool_calls exist, otherwise routes to END.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'start', label: 'START', x: 74, y: 145, tone: 'stone', kind: 'terminal', w: 78, h: 42 },
        { id: 'llm', label: 'assistant', sublabel: 'llm.bind_tools()', x: 246, y: 145, tone: 'lavender', w: 140 },
        { id: 'cond', label: 'tools_condition', sublabel: 'has tool_calls?', x: 458, y: 145, tone: 'amber', kind: 'router', w: 140 },
        { id: 'tools', label: 'ToolNode', sublabel: 'executes Python', x: 352, y: 246, tone: 'sky', kind: 'tool', w: 148, h: 48 },
        { id: 'end', label: 'END', sublabel: 'final answer', x: 668, y: 145, tone: 'sage', kind: 'terminal', w: 94, h: 46 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'llm' },
        { id: 'e2', from: 'llm', to: 'cond' },
        { id: 'e3', from: 'cond', to: 'tools', label: 'tool_calls', curve: 14 },
        { id: 'e4', from: 'tools', to: 'llm', label: 'ToolMessage', curve: 14, dashed: true },
        { id: 'e5', from: 'cond', to: 'end', label: 'no calls' },
      ],
      steps: [
        {
          title: 'User asks for live status',
          caption: 'The model cannot guess current latency, so it emits tool_calls: [get_latency("api")].',
          activeNodes: ['llm', 'cond'],
          visitedNodes: ['start'],
          activeEdges: ['e1', 'e2'],
          packet: { edgeId: 'e2', label: 'tool_calls' },
          state: { messages: ['Human: api latency?', 'AI: call get_latency("api")'] },
          changedKeys: ['messages'],
        },
        {
          title: 'ToolNode runs the Python function',
          caption: 'tools_condition sees tool_calls and routes straight to ToolNode, which appends the result.',
          activeNodes: ['tools'],
          visitedNodes: ['start', 'llm', 'cond'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'run tool' },
          badge: 'Tool executing',
          state: { messages: ['Human: api latency?', 'AI: call get_latency', 'Tool: 42ms p95'] },
          changedKeys: ['messages'],
        },
        {
          title: 'Result loops back to assistant',
          caption: 'Now the LLM has real data, produces a plain-text answer with zero tool_calls.',
          activeNodes: ['llm'],
          visitedNodes: ['tools'],
          activeEdges: ['e4'],
          packet: { edgeId: 'e4', label: '42ms p95' },
          state: { messages: ['...', 'Tool: 42ms p95', 'AI: API p95 is 42ms.'] },
          changedKeys: ['messages'],
        },
        {
          title: 'tools_condition exits to END',
          caption: 'No more tool calls in the latest AIMessage—the graph finishes cleanly.',
          activeNodes: ['cond', 'end'],
          visitedNodes: ['start', 'llm', 'tools'],
          activeEdges: ['e5'],
          packet: { edgeId: 'e5', label: 'done' },
          state: { messages: ['...', 'AI: API p95 is 42ms.'] },
        },
      ],
      code: {
        filename: 'tool_loop.py',
        snippet: `from langgraph.graph import MessagesState, StateGraph, START
from langgraph.prebuilt import ToolNode, tools_condition

g = StateGraph(MessagesState)
g.add_node("agent", call_model)
g.add_node("tools", ToolNode(my_tools))

g.add_edge(START, "agent")
g.add_conditional_edges("agent", tools_condition)
g.add_edge("tools", "agent")
app = g.compile()`,
        note: 'That 7-line pattern is the exact backbone of a ReAct tool-calling agent in LangGraph.',
      },
      quiz: {
        question: 'What does tools_condition inspect to decide between "tools" and END?',
        options: [
          'Whether the last AIMessage contains any tool_calls',
          'Whether the user typed the word "tool"',
          'The number of nodes in the graph',
        ],
        correctIndex: 0,
        explanation: 'tools_condition checks last_message.tool_calls; if non-empty it routes to "tools", otherwise END.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/06_iterative_tools.ipynb',
    },
    {
      id: 'm5-l3-writer-reviewer',
      moduleId: 'm5-loops-tools',
      order: 3,
      title: 'Writer–Reviewer Refinement Loop',
      shortTitle: 'Reviewer Loop',
      duration: '4 min',
      tagline: 'Separate creation from critique: one node drafts a postmortem, another scores it and sends actionable feedback back until quality passes.',
      analogy: {
        title: 'Tech Writer & Strict Staff Editor',
        body: 'The writer drafts fast. The editor checks clarity and missing root causes—returning crisp notes until the doc earns approval.',
      },
      keyTakeaways: [
        'Two specialized prompts (Writer + Reviewer) outperform one overloaded "write and check yourself" prompt.',
        'Store structured review feedback in state so the next draft actually improves.',
        'Combine score >= threshold with revision < max_revisions as the exit rule.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'write', label: 'writer_node', sublabel: 'draft / revise', x: 152, y: 145, tone: 'sky', w: 138 },
        { id: 'review', label: 'reviewer_node', sublabel: 'score 1–10', x: 374, y: 145, tone: 'amber', w: 142 },
        { id: 'route', label: 'approved?', sublabel: 'score>=8 or max', x: 564, y: 145, tone: 'lavender', kind: 'router', w: 122 },
        { id: 'end', label: 'END', sublabel: 'publish RCA', x: 700, y: 145, tone: 'sage', kind: 'terminal', w: 78, h: 42 },
      ],
      edges: [
        { id: 'e1', from: 'write', to: 'review', label: 'draft' },
        { id: 'e2', from: 'review', to: 'route' },
        { id: 'e3', from: 'route', to: 'end', label: 'pass' },
        { id: 'e4', from: 'route', to: 'write', label: 'feedback', route: 'loop-bottom', curve: 54, dashed: true },
      ],
      steps: [
        {
          title: 'Draft v1 created',
          caption: 'Writer summarizes the incident quickly without timeline timestamps.',
          activeNodes: ['write'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'draft v1' },
          state: { draft: 'v1', score: 0, feedback: '', rev: 1 },
          changedKeys: ['draft', 'rev'],
        },
        {
          title: 'Reviewer scores 5/10',
          caption: 'Strict reviewer spots the missing timeline and writes exact instructions.',
          activeNodes: ['review', 'route'],
          visitedNodes: ['write'],
          activeEdges: ['e2', 'e4'],
          packet: { edgeId: 'e4', label: 'add timeline' },
          badge: 'Needs revision',
          state: { draft: 'v1', score: 5, feedback: 'Add UTC timeline', rev: 1 },
          changedKeys: ['score', 'feedback'],
        },
        {
          title: 'Draft v2 incorporates feedback',
          caption: 'Writer reads state.feedback, updates the RCA, and hits 9/10.',
          activeNodes: ['write', 'review'],
          visitedNodes: ['route'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'draft v2' },
          state: { draft: 'v2 + timeline', score: 9, feedback: 'looks solid', rev: 2 },
          changedKeys: ['draft', 'score', 'feedback', 'rev'],
        },
        {
          title: 'Approved & published',
          caption: 'score >= 8 passes the gate and exits cleanly to END.',
          activeNodes: ['route', 'end'],
          visitedNodes: ['write', 'review'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '9/10 OK' },
          state: { draft: 'v2 + timeline', score: 9, rev: 2, published: true },
          changedKeys: ['published'],
        },
      ],
      code: {
        filename: 'reviewer_loop.py',
        snippet: `from pydantic import BaseModel

class DraftState(BaseModel):
    draft: str = ""
    feedback: str = ""
    score: int = 0
    rev: int = 0

def route_review(s: DraftState) -> str:
    if s.score >= 8 or s.rev >= 3:
        return "end"
    return "writer"`,
        note: 'Using separate nodes lets you run a fast model for drafting and a stricter model for reviewing.',
      },
      quiz: {
        question: 'Why pass reviewer feedback back through State on a refinement loop?',
        options: [
          'So the writer knows specifically what to fix instead of blindly rewriting',
          'Because LangGraph deletes the draft after every node',
          'To avoid needing conditional edges',
        ],
        correctIndex: 0,
        explanation: 'Targeted critique stored in State turns each iteration into a measurable improvement.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/06_iterative_tools.ipynb',
    },
  ],
};
