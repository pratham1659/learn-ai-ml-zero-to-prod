import type { Module } from '../../../types/course';

export const genaiModule05: Module = {
  id: 'genai-m5-runnables-tools',
  order: 5,
  title: 'Runnables & Tool Calling',
  shortTitle: 'Runnables & Tools',
  description: 'Compose prompts, models, and parsers via Runnables and give LLMs structured access to external Python tools.',
  tone: 'mint',
  lessons: [
    {
      id: 'genai-m5-l1-runnables',
      moduleId: 'genai-m5-runnables-tools',
      order: 1,
      title: 'RunnableSequence & RunnableParallel',
      shortTitle: 'Runnables',
      duration: '3 min',
      tagline: 'Every LangChain building block shares one interface: .invoke(), .batch(), and .stream()—so you can snap steps together cleanly.',
      analogy: {
        title: 'Unix Pipes (|)',
        body: 'Just like cat logs.txt | grep ERROR | wc -l chains tiny CLI tools, LangChain pipes prompt | llm | parser with identical invoke/stream semantics.',
      },
      keyTakeaways: [
        'RunnableSequence runs steps sequentially: A | B | C.',
        'RunnableParallel fans one input out to multiple branches and returns a dict.',
        'RunnablePassthrough forwards the original input untouched alongside new fields.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'in', label: 'Input Dict', sublabel: '{"diff": "..."}', x: 96, y: 135, tone: 'stone', w: 126 },
        { id: 'sum', label: 'summary_chain', sublabel: 'branch A', x: 356, y: 74, tone: 'sky', w: 146, h: 48 },
        { id: 'risk', label: 'risk_chain', sublabel: 'branch B', x: 356, y: 196, tone: 'amber', w: 146, h: 48 },
        { id: 'out', label: 'Merged Dict', sublabel: '{summary, risk}', x: 632, y: 135, tone: 'sage', w: 144 },
      ],
      edges: [
        { id: 'e1', from: 'in', to: 'sum', curve: -12 },
        { id: 'e2', from: 'in', to: 'risk', curve: 12 },
        { id: 'e3', from: 'sum', to: 'out', curve: -12 },
        { id: 'e4', from: 'risk', to: 'out', curve: 12 },
      ],
      steps: [
        {
          title: 'Single input enters RunnableParallel',
          caption: 'Both chains receive the exact same PR diff simultaneously.',
          activeNodes: ['in'],
          activeEdges: ['e1', 'e2'],
          packets: [
            { edgeId: 'e1', label: 'diff' },
            { edgeId: 'e2', label: 'diff' },
          ],
          state: { input: 'PR #91 diff' },
          changedKeys: ['input'],
        },
        {
          title: 'Combined dict returned',
          caption: 'RunnableParallel gathers both outputs into one dictionary automatically.',
          activeNodes: ['sum', 'risk', 'out'],
          visitedNodes: ['in'],
          activeEdges: ['e3', 'e4'],
          packets: [
            { edgeId: 'e3', label: 'summary' },
            { edgeId: 'e4', label: 'risk: low' },
          ],
          badge: 'Parallel invoke',
          state: { summary: 'Adds retry backoff', risk: 'low' },
          changedKeys: ['summary', 'risk'],
        },
      ],
      code: {
        filename: 'runnable_parallel.py',
        snippet: `from langchain_core.runnables import RunnableLambda, RunnableParallel

summarize = RunnableLambda(lambda d: "Adds retry backoff")
score_risk = RunnableLambda(lambda d: "low")

pipeline = RunnableParallel(summary=summarize, risk=score_risk)
print(pipeline.invoke({"diff": "retry=3"}))

# Expected Output:
# {'summary': 'Adds retry backoff', 'risk': 'low'}`,
        note: 'Every Runnable also supports .batch(items) and .stream(input) out of the box.',
      },
      quiz: {
        question: 'What does RunnableParallel return when given named branches summary and risk?',
        options: [
          'A dictionary like {"summary": ..., "risk": ...}',
          'Only whichever branch finished first',
          'A compiled StateGraph',
        ],
        correctIndex: 0,
        explanation: 'RunnableParallel runs branches concurrently and collects their outputs into a keyed dict.',
      },
      sourceRef: '05_GenerativeAI/05_Runnables_and_Tools/01_runnables/runnables.ipynb',
    },
    {
      id: 'genai-m5-l2-tool-calling',
      moduleId: 'genai-m5-runnables-tools',
      order: 2,
      title: 'Structured Tool Binding & Calling',
      shortTitle: 'Tool Calling',
      duration: '3 min',
      tagline: 'Decorate a Python function with @tool, bind it to the model, and let the LLM return validated JSON arguments.',
      analogy: {
        title: 'API Spec Handed to a Developer',
        body: 'Docstrings + type hints act like an OpenAPI schema. The LLM never executes the code—it fills out the request body so your app can run it safely.',
      },
      keyTakeaways: [
        '@tool converts a typed Python function + docstring into a JSON schema for the LLM.',
        'llm.bind_tools([fn]) lets the model choose when to emit tool_calls.',
        'Always validate and execute tool calls in your own Python runtime—never blindly eval text.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'u', label: 'User Prompt', sublabel: '"status of auth?"', x: 102, y: 130, tone: 'stone', w: 132 },
        { id: 'llm', label: 'LLM + Schema', sublabel: 'bind_tools()', x: 306, y: 130, tone: 'lavender', w: 140 },
        { id: 'call', label: 'tool_calls[]', sublabel: 'args: {"svc":"auth"}', x: 510, y: 130, tone: 'amber', w: 146 },
        { id: 'fn', label: 'Python @tool', sublabel: 'runs & returns', x: 678, y: 130, tone: 'sage', kind: 'tool', w: 120 },
      ],
      edges: [
        { id: 'e1', from: 'u', to: 'llm' },
        { id: 'e2', from: 'llm', to: 'call', label: 'JSON args' },
        { id: 'e3', from: 'call', to: 'fn', label: 'execute' },
      ],
      steps: [
        {
          title: 'Model reads schema & emits arguments',
          caption: 'The LLM matches the question to check_service and generates clean typed arguments.',
          activeNodes: ['u', 'llm', 'call'],
          activeEdges: ['e1', 'e2'],
          packet: { edgeId: 'e2', label: '{svc:"auth"}' },
          state: { tool_name: 'check_service', args: { svc: 'auth' } },
          changedKeys: ['tool_name', 'args'],
        },
        {
          title: 'Your runtime executes the function',
          caption: 'Python runs check_service(svc="auth") safely and returns real live data.',
          activeNodes: ['fn'],
          visitedNodes: ['u', 'llm', 'call'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '200 OK' },
          badge: 'Safe execution',
          state: { result: 'auth service healthy (99.98%)' },
          changedKeys: ['result'],
        },
      ],
      code: {
        filename: 'tool_binding.py',
        snippet: `from langchain_core.tools import tool

@tool
def check_service(service: str) -> str:
    """Return current health status for a backend service."""
    return f"{service}: healthy (99.98%)"

# llm_with_tools = llm.bind_tools([check_service])
print(check_service.invoke({"service": "auth"}))`,
        note: 'Clear docstrings matter—the LLM uses them to decide WHEN and HOW to call your tool.',
      },
      quiz: {
        question: 'Who actually executes the Python code of a @tool function during tool calling?',
        options: [
          'Your application’s Python runtime after reading tool_calls',
          'The remote LLM server directly inside its neural weights',
          'The web browser CSS engine',
        ],
        correctIndex: 0,
        explanation: 'The LLM only emits structured call arguments; your app safely invokes the Python function.',
      },
      sourceRef: '05_GenerativeAI/05_Runnables_and_Tools/02_tools/tools_and_calling.ipynb',
    },
  ],
};
