import type { Module } from '../../types/course';

export const module04: Module = {
  id: 'm4-parallel-reducers',
  order: 4,
  title: 'Parallelism & Reducers',
  shortTitle: 'Reducers',
  description: 'Fan out work across parallel branches and merge concurrent updates safely with state reducers.',
  tone: 'amber',
  lessons: [
    {
      id: 'm4-l1-fanout',
      moduleId: 'm4-parallel-reducers',
      order: 1,
      title: 'Parallel Fan-Out & Fan-In',
      shortTitle: 'Fan-Out & Fan-In',
      duration: '3 min',
      tagline: 'Connect one node to many to run them concurrently in the same superstep, then fan them back into a synthesizer.',
      analogy: {
        title: '3 Code Reviewers in Parallel',
        body: 'Instead of asking Security, Performance, and Style reviewers to wait in line, you ping all three at once and merge their feedback afterward.',
      },
      keyTakeaways: [
        'Multiple outgoing add_edge(START, X) edges automatically trigger parallel execution.',
        'All parallel branches run in one superstep before the fan-in node starts.',
        'Use distinct output keys—or a reducer—so branches do not clobber each other.',
      ],
      viewBox: [760, 300],
      nodes: [
        { id: 'start', label: 'START', sublabel: 'PR diff', x: 84, y: 150, tone: 'stone', kind: 'terminal', w: 84, h: 44 },
        { id: 'sec', label: 'security_check', sublabel: 'branch A', x: 342, y: 60, tone: 'coral', w: 146, h: 48 },
        { id: 'perf', label: 'perf_check', sublabel: 'branch B', x: 342, y: 150, tone: 'amber', w: 146, h: 48 },
        { id: 'style', label: 'style_check', sublabel: 'branch C', x: 342, y: 240, tone: 'sky', w: 146, h: 48 },
        { id: 'merge', label: 'summarize', sublabel: 'fan-in node', x: 616, y: 150, tone: 'sage', w: 138, h: 52 },
      ],
      edges: [
        { id: 'e1', from: 'start', to: 'sec', curve: -16 },
        { id: 'e2', from: 'start', to: 'perf' },
        { id: 'e3', from: 'start', to: 'style', curve: 16 },
        { id: 'e4', from: 'sec', to: 'merge', curve: -14 },
        { id: 'e5', from: 'perf', to: 'merge' },
        { id: 'e6', from: 'style', to: 'merge', curve: 14 },
      ],
      steps: [
        {
          title: 'PR diff arrives at START',
          caption: 'Three edges leave START, so LangGraph schedules all three checks concurrently.',
          activeNodes: ['start'],
          activeEdges: ['e1', 'e2', 'e3'],
          packets: [
            { edgeId: 'e1', label: 'diff' },
            { edgeId: 'e2', label: 'diff' },
            { edgeId: 'e3', label: 'diff' },
          ],
          state: { pr: '#42', checks: [] },
          changedKeys: ['pr'],
        },
        {
          title: 'All three branches run together',
          caption: 'Total wait time equals the slowest single check—not the sum of all three.',
          activeNodes: ['sec', 'perf', 'style'],
          visitedNodes: ['start'],
          activeEdges: ['e4', 'e5', 'e6'],
          packets: [
            { edgeId: 'e4', label: 'sec: ok', tone: 'coral' },
            { edgeId: 'e5', label: 'perf: warn', tone: 'amber' },
            { edgeId: 'e6', label: 'style: ok', tone: 'sky' },
          ],
          badge: 'Same superstep',
          state: { pr: '#42', checks: ['sec:ok', 'perf:warn', 'style:ok'] },
          changedKeys: ['checks'],
        },
        {
          title: 'Fan-in waits for all branches',
          caption: 'summarize runs only after Security, Performance, and Style have all completed.',
          activeNodes: ['merge'],
          visitedNodes: ['start', 'sec', 'perf', 'style'],
          state: { pr: '#42', checks: ['sec:ok', 'perf:warn', 'style:ok'], verdict: 'review_perf' },
          changedKeys: ['verdict'],
        },
      ],
      code: {
        filename: 'parallel_review.py',
        snippet: `from typing import Annotated, TypedDict
import operator
from langgraph.graph import StateGraph, START, END

class ReviewState(TypedDict):
    checks: Annotated[list[str], operator.add]

g = StateGraph(ReviewState)
g.add_node("security", lambda s: {"checks": ["sec:ok"]})
g.add_node("perf", lambda s: {"checks": ["perf:warn"]})
g.add_edge(START, "security")
g.add_edge(START, "perf")
g.add_edge("security", END)
g.add_edge("perf", END)`,
        note: 'LangGraph automatically executes nodes sharing the same source step in parallel.',
      },
      quiz: {
        question: 'When does a fan-in node after 3 parallel branches execute?',
        options: [
          'As soon as the fastest branch finishes',
          'After all 3 parallel branches finish and their updates merge',
          'Three separate times, once per branch',
        ],
        correctIndex: 1,
        explanation: 'Fan-in acts as a synchronization barrier within the superstep model so the node sees every merged result.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/05_parallel_reducers.ipynb',
    },
    {
      id: 'm4-l2-collisions',
      moduleId: 'm4-parallel-reducers',
      order: 2,
      title: 'Why Parallel Writes Collide',
      shortTitle: 'Write Collisions',
      duration: '3 min',
      tagline: 'By default, LangGraph overwrites each state field. If two parallel branches return the same key without a reducer, LangGraph refuses.',
      analogy: {
        title: 'Two Devs Editing One Line',
        body: 'Without a merge strategy, two commits editing the exact same line trigger a Git merge conflict. LangGraph throws InvalidUpdateError for the same reason.',
      },
      keyTakeaways: [
        'Plain fields use "last write wins"—fine sequentially, dangerous in parallel.',
        'Parallel writes to the same non-reduced key raise InvalidUpdateError.',
        'Fix it by either splitting into separate keys or attaching a reducer function.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'b1', label: 'lint_node', sublabel: '{"issues": ["a"]}', x: 168, y: 74, tone: 'sky', w: 158 },
        { id: 'b2', label: 'sec_node', sublabel: '{"issues": ["b"]}', x: 168, y: 196, tone: 'coral', w: 158 },
        { id: 'slot', label: 'state["issues"]', sublabel: 'no reducer!', x: 432, y: 135, tone: 'amber', kind: 'store', w: 150 },
        { id: 'err', label: 'Conflict!', sublabel: 'InvalidUpdateError', x: 654, y: 135, tone: 'coral', w: 142 },
      ],
      edges: [
        { id: 'e1', from: 'b1', to: 'slot', label: 'write' },
        { id: 'e2', from: 'b2', to: 'slot', label: 'write' },
        { id: 'e3', from: 'slot', to: 'err', dashed: true, label: 'clash' },
      ],
      steps: [
        {
          title: 'Two branches finish simultaneously',
          caption: 'Both lint_node and sec_node return the exact same key: "issues".',
          activeNodes: ['b1', 'b2'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: '["a"]', tone: 'sky' },
            { edgeId: 'e2', label: '["b"]', tone: 'coral' },
          ],
          state: { issues: '??? (conflict)' },
          changedKeys: ['issues'],
        },
        {
          title: 'LangGraph refuses to guess',
          caption: 'Because no merge rule exists for "issues", overwriting would silently lose one branch.',
          activeNodes: ['slot', 'err'],
          visitedNodes: ['b1', 'b2'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'ERROR' },
          badge: 'InvalidUpdateError',
          state: { error: 'Can receive only one value per step' },
          changedKeys: ['error'],
        },
      ],
      code: {
        filename: 'collision_vs_fix.py',
        snippet: `from typing import Annotated, TypedDict
import operator

# ❌ Crashes when two parallel nodes return "issues":
class BrokenState(TypedDict):
    issues: list[str]

# ✅ Safe: reducer merges both lists into one:
class SafeState(TypedDict):
    issues: Annotated[list[str], operator.add]`,
        note: 'Seeing InvalidUpdateError? Immediately check whether parallel nodes share a plain field without Annotated[..., reducer].',
      },
      quiz: {
        question: 'Why does LangGraph raise InvalidUpdateError on parallel writes to the same plain key?',
        options: [
          'To prevent silently dropping one branch’s output without a merge rule',
          'Because Python lists cannot hold more than one item',
          'Because parallel branches are not supported in StateGraph',
        ],
        correctIndex: 0,
        explanation: 'Explicit reducers force you to declare how concurrent updates combine (append, sum, max, merge dict).',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/05_parallel_reducers.ipynb',
    },
    {
      id: 'm4-l3-reducers',
      moduleId: 'm4-parallel-reducers',
      order: 3,
      title: 'Built-In & Custom Reducers',
      shortTitle: 'Custom Reducers',
      duration: '4 min',
      tagline: 'A reducer is just a tiny function (existing, incoming) -> merged attached via typing.Annotated.',
      analogy: {
        title: 'Automatic Git Merge Driver',
        body: 'You hand LangGraph a rule—"always concatenate lists", "always sum counts", or "keep the highest severity"—and it merges every parallel update cleanly.',
      },
      keyTakeaways: [
        'Use operator.add to append lists cleanly across parallel branches.',
        'Write custom reducers (left, right) -> merged for deduplication, dicts, or max-score logic.',
        'Use add_messages for LLM conversation arrays to support updates by message ID.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'n1', label: 'toxicity_check', sublabel: 'score: 0.1', x: 148, y: 74, tone: 'mint', w: 146, h: 48 },
        { id: 'n2', label: 'secret_scan', sublabel: 'score: 0.8', x: 148, y: 216, tone: 'coral', w: 146, h: 48 },
        { id: 'red', label: 'merge_scores()', sublabel: 'left | right', x: 422, y: 145, tone: 'lavender', kind: 'router', w: 152 },
        { id: 'out', label: 'Unified State', sublabel: 'no lost keys', x: 650, y: 145, tone: 'sage', kind: 'store', w: 140 },
      ],
      edges: [
        { id: 'e1', from: 'n1', to: 'red', label: 'dict A' },
        { id: 'e2', from: 'n2', to: 'red', label: 'dict B' },
        { id: 'e3', from: 'red', to: 'out', label: 'merged' },
      ],
      steps: [
        {
          title: 'Two analyzers return score dicts',
          caption: 'Each branch outputs only its own metric inside safety_scores.',
          activeNodes: ['n1', 'n2'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: '{tox: 0.1}', tone: 'mint' },
            { edgeId: 'e2', label: '{sec: 0.8}', tone: 'coral' },
          ],
          state: { safety_scores: {} },
        },
        {
          title: 'Custom reducer merges both',
          caption: 'merge_scores(left, right) returns {**left, **right}, keeping every score safely.',
          activeNodes: ['red'],
          visitedNodes: ['n1', 'n2'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '2 keys' },
          badge: 'Reducer ran',
          state: { safety_scores: { toxicity: 0.1, secret_risk: 0.8 } },
          changedKeys: ['safety_scores'],
        },
        {
          title: 'Downstream node reads full picture',
          caption: 'One clean dictionary—ready to block the PR because secret_risk is 0.8.',
          activeNodes: ['out'],
          visitedNodes: ['n1', 'n2', 'red'],
          state: { safety_scores: { toxicity: 0.1, secret_risk: 0.8 }, blocked: true },
          changedKeys: ['blocked'],
        },
      ],
      code: {
        filename: 'custom_reducer.py',
        snippet: `from typing import Annotated, TypedDict

def merge_scores(left: dict, right: dict) -> dict:
    return {**(left or {}), **(right or {})}

class AnalyzerState(TypedDict):
    safety_scores: Annotated[dict[str, float], merge_scores]

# Branch A returns: {"safety_scores": {"toxicity": 0.1}}
# Branch B returns: {"safety_scores": {"secret_risk": 0.8}}
# Final state: {"safety_scores": {"toxicity": 0.1, "secret_risk": 0.8}}`,
        note: 'Custom reducers take exactly two args: (current_value, new_value) -> merged_value.',
      },
      comparison: {
        headers: ['Reducer', 'Behavior', 'Typical Use'],
        rows: [
          ['Default (none)', 'Overwrites previous value', 'Single-writer scalar fields'],
          ['operator.add', 'Concatenates lists / adds ints', 'Logs, findings, counters'],
          ['add_messages', 'Appends & updates by msg ID', 'Chat & tool-calling histories'],
          ['Custom (l, r)', 'Any deterministic merge rule', 'Score dicts, dedupe sets, max()'],
        ],
      },
      quiz: {
        question: 'What exact signature must a custom LangGraph reducer function have?',
        options: [
          '(state) -> str',
          '(existing_value, incoming_value) -> merged_value',
          '(node_a, node_b) -> Edge',
        ],
        correctIndex: 1,
        explanation: 'A reducer combines the current stored value with each incoming update to produce the next state value.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/05_parallel_reducers.ipynb',
    },
  ],
};
