import type { Module } from '../../types/course';

export const module02: Module = {
  id: 'm2-state-schemas',
  order: 2,
  title: 'State Schemas',
  shortTitle: 'State Schemas',
  description: 'Choose the right container for your graph state: TypedDict, Pydantic BaseModel, dataclass, or MessagesState.',
  tone: 'lavender',
  lessons: [
    {
      id: 'm2-l1-typeddict',
      moduleId: 'm2-state-schemas',
      order: 1,
      title: 'TypedDict: The Lightweight Clipboard',
      shortTitle: 'TypedDict State',
      duration: '3 min',
      tagline: 'The fastest and most common LangGraph schema—zero runtime validation overhead, clean IDE autocomplete.',
      analogy: {
        title: 'Labeled Paper Clipboard',
        body: 'TypedDict gives every row on the clipboard a name and expected type for your editor, without stopping anyone at the door to stamp it.',
      },
      keyTakeaways: [
        'TypedDict is a Python dict at runtime—super lightweight and JSON-friendly.',
        'Type checkers catch misspelled keys before you run the graph.',
        'Use total=False or default values if initial input omits optional fields.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'in', label: 'Raw Dict Input', sublabel: '{"service": "auth"}', x: 112, y: 135, tone: 'stone', w: 146 },
        { id: 'node', label: 'check_health', sublabel: 'reads state["service"]', x: 380, y: 135, tone: 'sky', w: 158 },
        { id: 'out', label: 'Merged Dict', sublabel: 'updated keys', x: 642, y: 135, tone: 'sage', w: 142 },
      ],
      edges: [
        { id: 'e1', from: 'in', to: 'node', label: 'dict' },
        { id: 'e2', from: 'node', to: 'out', label: 'patch' },
      ],
      steps: [
        {
          title: 'Plain dict enters',
          caption: 'No class instantiation needed—just pass a standard Python dictionary matching the schema keys.',
          activeNodes: ['in'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'auth' },
          state: { service: 'auth' },
          changedKeys: ['service'],
        },
        {
          title: 'Node reads via key lookup',
          caption: 'Inside the node, access fields with state["service"] and return only changed keys.',
          activeNodes: ['node'],
          visitedNodes: ['in'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'status: ok' },
          state: { service: 'auth', status: 'ok' },
          changedKeys: ['status'],
        },
        {
          title: 'Fast merge completes',
          caption: 'LangGraph shallow-merges the patch into the state dict with zero validation latency.',
          activeNodes: ['out'],
          visitedNodes: ['in', 'node'],
          state: { service: 'auth', status: 'ok' },
          badge: 'Zero overhead',
        },
      ],
      code: {
        filename: 'typeddict_state.py',
        snippet: `from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class ServiceState(TypedDict, total=False):
    service: str
    status: str

def check_health(state: ServiceState) -> dict:
    return {"status": "ok"}

g = StateGraph(ServiceState)
g.add_node("check", check_health)
g.add_edge(START, "check")
g.add_edge("check", END)
print(g.compile().invoke({"service": "auth"}))`,
        note: 'Remember: TypedDict does NOT raise an error if a bad type slips in at runtime.',
      },
      quiz: {
        question: 'What happens at runtime if a wrong value type (e.g., an int instead of str) is passed into a TypedDict state?',
        options: [
          'LangGraph automatically casts it or rejects it with ValidationError',
          'Python accepts it silently because TypedDict only hints types statically',
          'The graph refuses to compile',
        ],
        correctIndex: 1,
        explanation: 'TypedDict is purely for static type checking and IDE hints; use Pydantic BaseModel for runtime validation.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/03_states.ipynb',
    },
    {
      id: 'm2-l2-pydantic',
      moduleId: 'm2-state-schemas',
      order: 2,
      title: 'Pydantic BaseModel: The Passport Gate',
      shortTitle: 'Pydantic BaseModel',
      duration: '4 min',
      tagline: 'Enforce strict runtime validation, defaults, and constraints right at the boundary of your graph.',
      analogy: {
        title: 'Airport Passport Control',
        body: 'Before any data steps inside your workflow, Pydantic checks its types, ranges, and required stamps—turning away malformed payloads immediately.',
      },
      keyTakeaways: [
        'Use BaseModel when accepting untrusted inputs from APIs, webhooks, or LLM outputs.',
        'Access fields cleanly with dot syntax (state.retries) instead of string keys.',
        'Field(ge=0, le=5) prevents silent bad values like negative retry limits.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'raw', label: 'API Payload', sublabel: 'retries: "99"', x: 112, y: 135, tone: 'coral', w: 136 },
        { id: 'gate', label: 'BaseModel Gate', sublabel: 'validate(le=5)', x: 378, y: 135, tone: 'amber', kind: 'router', w: 152 },
        { id: 'err', label: 'ValidationError', sublabel: 'blocked early', x: 638, y: 78, tone: 'coral', w: 142, h: 48 },
        { id: 'ok', label: 'Valid State', sublabel: 'typed object', x: 638, y: 192, tone: 'sage', w: 142, h: 48 },
      ],
      edges: [
        { id: 'e1', from: 'raw', to: 'gate', label: 'untrusted' },
        { id: 'e2', from: 'gate', to: 'err', label: 'invalid', curve: -12 },
        { id: 'e3', from: 'gate', to: 'ok', label: 'valid', curve: 12 },
      ],
      steps: [
        {
          title: 'Untrusted payload arrives',
          caption: 'A webhook sends retries=99—exceeding the safe cap of 5.',
          activeNodes: ['raw'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'retries: 99' },
          state: { service: 'billing', retries: 99 },
          changedKeys: ['service', 'retries'],
        },
        {
          title: 'Pydantic rejects it immediately',
          caption: 'Instead of looping 99 times and burning tokens, BaseModel raises a clear ValidationError.',
          activeNodes: ['gate', 'err'],
          visitedNodes: ['raw'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'rejected' },
          badge: 'Fail fast',
          state: { error: 'retries <= 5 violated' },
          changedKeys: ['error'],
        },
        {
          title: 'Clean payload passes stamped',
          caption: 'Sending retries=2 passes validation and enters nodes as a typed object.',
          activeNodes: ['gate', 'ok'],
          visitedNodes: ['raw'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'retries: 2' },
          state: { service: 'billing', retries: 2, status: 'ready' },
          changedKeys: ['retries', 'status'],
        },
      ],
      code: {
        filename: 'pydantic_state.py',
        snippet: `from pydantic import BaseModel, Field
from langgraph.graph import StateGraph, START, END

class DeployState(BaseModel):
    service: str
    retries: int = Field(default=0, ge=0, le=5)
    status: str = "pending"

def validate_deploy(state: DeployState) -> dict:
    return {"status": "ready"}

g = StateGraph(DeployState)
g.add_node("validate", validate_deploy)
g.add_edge(START, "validate")
g.add_edge("validate", END)
print(g.compile().invoke({"service": "billing", "retries": 2}))`,
        note: 'Matches our repo standard: always validate data with Pydantic before passing it into functions.',
      },
      comparison: {
        headers: ['Feature', 'TypedDict', 'Pydantic BaseModel', '@dataclass'],
        rows: [
          ['Runtime checks', 'None', 'Full validation & coercion', 'None by default'],
          ['Field access', 'state["key"]', 'state.key', 'state.key'],
          ['Defaults / rules', 'Manual / total=False', 'Field(ge=0, le=5)', 'default_factory'],
          ['Best for', 'Fast internal graphs', 'API boundaries & strict agents', 'Clean OOP defaults'],
        ],
      },
      quiz: {
        question: 'Which state schema gives you runtime validation like Field(ge=0, le=5)?',
        options: ['TypedDict', 'Pydantic BaseModel', 'Plain Python dict'],
        correctIndex: 1,
        explanation: 'Pydantic BaseModel validates types and constraints at runtime and fails fast on invalid inputs.',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/03_states.ipynb',
    },
    {
      id: 'm2-l3-dataclass-messages',
      moduleId: 'm2-state-schemas',
      order: 3,
      title: 'Dataclass & MessagesState',
      shortTitle: 'MessagesState',
      duration: '3 min',
      tagline: 'Most chat and tool-calling agents store a growing list of messages. MessagesState wires the add_messages reducer for you automatically.',
      analogy: {
        title: 'Slack Thread vs. Single Sticky Note',
        body: 'Normal fields overwrite like replacing a sticky note. MessagesState appends like a Slack thread so every user prompt, tool call, and reply stays in order.',
      },
      keyTakeaways: [
        'Use @dataclass when you want dot-syntax and clean defaults without Pydantic overhead.',
        'Inherit from MessagesState (or use Annotated[list, add_messages]) for any chat/tool graph.',
        'Returning {"messages": [reply]} appends instead of wiping prior conversation history.',
      ],
      viewBox: [760, 270],
      nodes: [
        { id: 'user', label: 'User Message', sublabel: 'HumanMessage', x: 112, y: 135, tone: 'stone', w: 138 },
        { id: 'agent', label: 'Chat Node', sublabel: 'reads history', x: 372, y: 135, tone: 'lavender', w: 142 },
        { id: 'log', label: 'messages[]', sublabel: 'add_messages', x: 638, y: 135, tone: 'mint', kind: 'store', w: 146 },
      ],
      edges: [
        { id: 'e1', from: 'user', to: 'agent', label: 'turn 1' },
        { id: 'e2', from: 'agent', to: 'log', label: 'append' },
        { id: 'e3', from: 'log', to: 'agent', label: 'full thread', route: 'loop-bottom', curve: 46, dashed: true },
      ],
      steps: [
        {
          title: 'First message added',
          caption: 'The user asks a question. MessagesState stores it as message #1.',
          activeNodes: ['user', 'log'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'HumanMsg' },
          state: { messages: ['Human: Why is pod restarting?'] },
          changedKeys: ['messages'],
        },
        {
          title: 'Assistant appends instead of overwriting',
          caption: 'Returning {"messages": [ai_msg]} triggers add_messages, keeping history intact.',
          activeNodes: ['agent', 'log'],
          visitedNodes: ['user'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'AIMsg' },
          state: { messages: ['Human: Why is pod restarting?', 'AI: Checking OOM logs.'] },
          changedKeys: ['messages'],
        },
        {
          title: 'Next turn receives full thread',
          caption: 'Because the reducer preserves order and IDs, the next node sees every message so far.',
          activeNodes: ['agent'],
          visitedNodes: ['user', 'log'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: '2 msgs' },
          badge: 'Append-safe',
          state: { messages: ['Human: Why is pod restarting?', 'AI: Checking OOM logs.'] },
        },
      ],
      code: {
        filename: 'messages_state.py',
        snippet: `from langchain_core.messages import AIMessage, HumanMessage
from langgraph.graph import MessagesState, StateGraph, START, END

class SupportState(MessagesState):
    ticket_id: str

def reply(state: SupportState) -> dict:
    return {"messages": [AIMessage(content="Checking OOM logs.")]}

g = StateGraph(SupportState)
g.add_node("reply", reply)
g.add_edge(START, "reply")
g.add_edge("reply", END)
out = g.compile().invoke({"ticket_id": "INC-7", "messages": [HumanMessage(content="Pod crashing")]})
print(len(out["messages"]))`,
        note: 'MessagesState is just a TypedDict with one built-in field: messages: Annotated[list[AnyMessage], add_messages].',
      },
      quiz: {
        question: 'Why does MessagesState use the add_messages reducer?',
        options: [
          'To overwrite old messages on every node call',
          'To append new messages (and dedupe by ID) instead of erasing prior history',
          'To encrypt API keys inside messages',
        ],
        correctIndex: 1,
        explanation: 'Without a reducer, returning {"messages": [reply]} would replace the entire message list!',
      },
      sourceRef: '06_AgenticAI/03_LangGraph/03_states.ipynb',
    },
  ],
};
