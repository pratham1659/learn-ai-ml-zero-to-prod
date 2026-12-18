import type { Module } from '../../types/course';

export const module06: Module = {
  id: 'm6-memory-hitl',
  order: 6,
  title: 'Persistence & Human-in-the-Loop',
  shortTitle: 'Memory & HITL',
  description: 'Save state checkpoints per thread_id, pause execution mid-graph with interrupt(), and resume with Command(resume=...).',
  tone: 'coral',
  lessons: [
    {
      id: 'm6-l1-checkpointers',
      moduleId: 'm6-memory-hitl',
      order: 1,
      title: 'Checkpointers & thread_id Memory',
      shortTitle: 'Checkpointers',
      duration: '4 min',
      tagline: 'Pass a checkpointer to .compile() and every graph step is snapshotted under a thread_id—enabling multi-turn memory and time travel.',
      analogy: {
        title: 'Video Game Save Slots',
        body: 'Each thread_id is its own save slot. You can turn off the console, come back later with the same ID, and pick up right where you saved.',
      },
      keyTakeaways: [
        'Use MemorySaver() for local learning/testing; swap in PostgresSaver for production.',
        'Two users with different thread_ids never leak state into each other.',
        'Checkpointers are mandatory before you can use interrupt() or pause/resume.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 't1', label: 'Invoke #1', sublabel: 'thread: "ops-1"', x: 112, y: 120, tone: 'sky', w: 136 },
        { id: 'graph', label: 'StateGraph', sublabel: 'runs superstep', x: 380, y: 120, tone: 'lavender', w: 150 },
        { id: 't2', label: 'Invoke #2', sublabel: 'thread: "ops-1"', x: 646, y: 120, tone: 'sage', w: 136 },
        { id: 'db', label: 'MemorySaver', sublabel: 'checkpoint store', x: 380, y: 232, tone: 'amber', kind: 'store', w: 170, h: 48 },
      ],
      edges: [
        { id: 'e1', from: 't1', to: 'graph', label: 'config' },
        { id: 'e2', from: 'graph', to: 'db', label: 'save' },
        { id: 'e3', from: 'db', to: 'graph', label: 'load', dashed: true, curve: 26 },
        { id: 'e4', from: 'graph', to: 't2', label: 'continues' },
      ],
      steps: [
        {
          title: 'Turn 1 executes with thread_id',
          caption: 'Passing {"configurable": {"thread_id": "ops-1"}} ties this run to save slot ops-1.',
          activeNodes: ['t1', 'graph'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'ops-1' },
          state: { thread_id: 'ops-1', service: 'checkout', step: 1 },
          changedKeys: ['thread_id', 'service', 'step'],
        },
        {
          title: 'Snapshot written to MemorySaver',
          caption: 'After the superstep finishes, LangGraph saves a checkpoint automatically.',
          activeNodes: ['db'],
          visitedNodes: ['t1', 'graph'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'ckpt #1' },
          badge: 'Saved',
          state: { thread_id: 'ops-1', checkpoint_id: 'ckpt-001', service: 'checkout' },
          changedKeys: ['checkpoint_id'],
        },
        {
          title: 'Turn 2 resumes from same slot',
          caption: 'A later request with thread_id="ops-1" reloads checkpoint #1 seamlessly.',
          activeNodes: ['graph', 't2'],
          visitedNodes: ['t1', 'db'],
          activeEdges: ['e3', 'e4'],
          packet: { edgeId: 'e4', label: 'reloaded' },
          state: { thread_id: 'ops-1', checkpoint_id: 'ckpt-002', service: 'checkout', step: 2 },
          changedKeys: ['checkpoint_id', 'step'],
        },
      ],
      code: {
        filename: 'checkpointer_memory.py',
        snippet: `from langgraph.checkpoint.memory import MemorySaver

checkpointer = MemorySaver()
app = graph.compile(checkpointer=checkpointer)

cfg = {"configurable": {"thread_id": "ops-1"}}
app.invoke({"messages": [("user", "Check api logs")]}, config=cfg)
app.invoke({"messages": [("user", "Now restart it")]}, config=cfg)`,
        note: 'Switch thread_id to "ops-2" for a completely isolated conversation and checkpoint history.',
      },
      quiz: {
        question: 'What keeps two concurrent users’ saved graph states completely separate?',
        options: [
          'Unique thread_id values in config["configurable"]',
          'Compiling two separate StateGraph classes',
          'Adding a sleep() call between turns',
        ],
        correctIndex: 0,
        explanation: 'Checkpointers namespace snapshots by thread_id so concurrent workflows never collide.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/07_human_in_the_loop.ipynb',
    },
    {
      id: 'm6-l2-interrupt',
      moduleId: 'm6-memory-hitl',
      order: 2,
      title: 'Pause Execution with interrupt()',
      shortTitle: 'interrupt() Gate',
      duration: '4 min',
      tagline: 'Drop interrupt(payload) inside any node to freeze the graph, save state to the checkpointer, and wait for a human decision.',
      analogy: {
        title: 'Bank OTP Before Transfer',
        body: 'The app prepares the transfer, then freezes right before debiting your account. Zero money moves until you type the approval code.',
      },
      keyTakeaways: [
        'interrupt() pauses execution cleanly without blocking a Python thread or while-loop.',
        'The payload you pass to interrupt() is surfaced right to your UI under __interrupt__.',
        'Requires a checkpointer so the paused state survives restarts or multi-hour waits.',
      ],
      viewBox: [760, 280],
      nodes: [
        { id: 'plan', label: 'plan_deploy', sublabel: 'prepares diff', x: 132, y: 140, tone: 'sky', w: 136 },
        { id: 'gate', label: 'approval_gate', sublabel: 'interrupt()', x: 380, y: 140, tone: 'coral', kind: 'human', w: 150, h: 58 },
        { id: 'deploy', label: 'apply_prod', sublabel: 'runs after OK', x: 632, y: 140, tone: 'sage', w: 136 },
      ],
      edges: [
        { id: 'e1', from: 'plan', to: 'gate', label: 'release v2.4' },
        { id: 'e2', from: 'gate', to: 'deploy', label: 'waits...', dashed: true },
      ],
      steps: [
        {
          title: 'Plan node prepares risky action',
          caption: 'The graph builds the production release plan—nothing is mutated yet.',
          activeNodes: ['plan'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'v2.4 diff' },
          state: { version: 'v2.4', env: 'prod', approved: null },
          changedKeys: ['version', 'env'],
        },
        {
          title: 'interrupt() freezes the graph',
          caption: 'State checkpoints immediately. Execution returns cleanly with __interrupt__ metadata.',
          activeNodes: ['gate'],
          visitedNodes: ['plan'],
          pausedNode: 'gate',
          badge: 'PAUSED — Waiting',
          state: { version: 'v2.4', env: 'prod', __interrupt__: 'Approve deploy v2.4 to prod?' },
          changedKeys: ['__interrupt__'],
        },
        {
          title: 'No side effects happen yet',
          caption: 'apply_prod is completely untouched until an authorized human resumes this thread_id.',
          activeNodes: ['gate'],
          visitedNodes: ['plan'],
          pausedNode: 'gate',
          state: { version: 'v2.4', env: 'prod', approved: null, deployed: false },
        },
      ],
      code: {
        filename: 'hitl_interrupt.py',
        snippet: `from langgraph.types import interrupt

def approval_gate(state: dict) -> dict:
    decision = interrupt({
        "prompt": f"Approve deploy {state['version']} to prod?"
    })
    return {"approved": decision == "yes"}`,
        note: 'Put risky side effects (deploys, deletes, emails) in the node AFTER interrupt(), never before it.',
      },
      quiz: {
        question: 'What prerequisite MUST be attached to compile() before using interrupt()?',
        options: ['A checkpointer (e.g., MemorySaver or PostgresSaver)', 'A ToolNode', 'Three parallel branches'],
        correctIndex: 0,
        explanation: 'LangGraph must persist the paused graph snapshot so it can resume seamlessly later.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/07_human_in_the_loop.ipynb',
    },
    {
      id: 'm6-l3-command-resume',
      moduleId: 'm6-memory-hitl',
      order: 3,
      title: 'Resume & Route with Command',
      shortTitle: 'Command(resume=...)',
      duration: '4 min',
      tagline: 'Send the human’s decision right back into the paused interrupt() using Command(resume=value)—and continue on the right branch.',
      analogy: {
        title: 'Pull Request "Approve" Button',
        body: 'Clicking Approve wakes up the paused deployment job, hands it your decision, and routes it straight to either Merge or Request Changes.',
      },
      keyTakeaways: [
        'Invoke with Command(resume=value) and the exact same thread_id used when paused.',
        'The resumed value becomes the return value of interrupt(...) inside the node.',
        'Command(goto="node_name") can also combine state updates and dynamic routing in one step.',
      ],
      viewBox: [760, 290],
      nodes: [
        { id: 'human', label: 'Human UI', sublabel: 'clicks Approve', x: 108, y: 145, tone: 'accent', w: 132 },
        { id: 'gate', label: 'approval_gate', sublabel: 'receives value', x: 344, y: 145, tone: 'amber', kind: 'human', w: 148, h: 56 },
        { id: 'prod', label: 'deploy_prod', sublabel: 'approved path', x: 610, y: 78, tone: 'sage', w: 138, h: 48 },
        { id: 'cancel', label: 'abort_release', sublabel: 'rejected path', x: 610, y: 212, tone: 'coral', w: 138, h: 48 },
      ],
      edges: [
        { id: 'e1', from: 'human', to: 'gate', label: 'resume="yes"' },
        { id: 'e2', from: 'gate', to: 'prod', label: 'yes', curve: -10 },
        { id: 'e3', from: 'gate', to: 'cancel', label: 'no', curve: 10 },
      ],
      steps: [
        {
          title: 'Engineer submits decision',
          caption: 'Your API calls app.invoke(Command(resume="yes"), config=cfg) with the matching thread_id.',
          activeNodes: ['human', 'gate'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'resume="yes"' },
          state: { version: 'v2.4', decision: 'yes' },
          changedKeys: ['decision'],
        },
        {
          title: 'interrupt() returns "yes"',
          caption: 'The paused node wakes up and continues cleanly—no manual replay glue code.',
          activeNodes: ['gate'],
          visitedNodes: ['human'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'approved' },
          badge: 'Resumed',
          state: { version: 'v2.4', approved: true },
          changedKeys: ['approved'],
        },
        {
          title: 'Production deploy proceeds',
          caption: 'Had the human sent "no", the graph would have branched straight to abort_release.',
          activeNodes: ['prod'],
          visitedNodes: ['human', 'gate'],
          state: { version: 'v2.4', approved: true, deployed: true },
          changedKeys: ['deployed'],
        },
      ],
      code: {
        filename: 'command_resume.py',
        snippet: `from langgraph.types import Command

cfg = {"configurable": {"thread_id": "release-42"}}

# Step 1: pauses at interrupt()
app.invoke({"version": "v2.4"}, config=cfg)

# Step 2: later, wake up with human answer
result = app.invoke(Command(resume="yes"), config=cfg)
print(result)`,
        note: 'Command(resume=...) works identically across CLI prompts, Slack buttons, or React approval dashboards.',
      },
      quiz: {
        question: 'When calling Command(resume="yes"), what else must match the paused run?',
        options: [
          'The exact same thread_id in config["configurable"]',
          'A brand-new random thread_id',
          'A fresh MemorySaver instance',
        ],
        correctIndex: 0,
        explanation: 'LangGraph locates the frozen checkpoint using the thread_id and resumes from that exact node.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/07_human_in_the_loop.ipynb',
    },
  ],
};
