import type { Module } from '../../../types/course';

export const genaiModule06: Module = {
  id: 'genai-m6-langchain-lcel',
  order: 6,
  title: 'LangChain & LCEL',
  shortTitle: 'LangChain & LCEL',
  description: 'Build composable Prompt → Model → OutputParser chains and serve them cleanly as REST endpoints with LangServe.',
  tone: 'coral',
  lessons: [
    {
      id: 'genai-m6-l1-lcel-chain',
      moduleId: 'genai-m6-langchain-lcel',
      order: 1,
      title: 'Prompt → Model → Pydantic Parser',
      shortTitle: 'LCEL Chains',
      duration: '3 min',
      tagline: 'LCEL lets you compose reusable chains with the pipe operator | and return typed Pydantic objects instead of raw strings.',
      analogy: {
        title: 'Assembly Line With Strict QA',
        body: 'Template formats the input, the LLM drafts the answer, and PydanticOutputParser stamps the output into a guaranteed schema before your app uses it.',
      },
      keyTakeaways: [
        'chain = prompt | llm | parser reads left-to-right like data flow.',
        'PydanticOutputParser turns unstructured LLM prose into validated Python objects.',
        'Use LCEL for straight-line tasks; graduate to LangGraph (Agentic AI course) when you need loops or HITL.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'in', label: 'Vars Dict', sublabel: '{"topic": "Redis"}', x: 96, y: 130, tone: 'stone', w: 134 },
        { id: 'p', label: 'PromptTemplate', sublabel: 'inject vars', x: 288, y: 130, tone: 'sky', w: 140 },
        { id: 'm', label: 'ChatModel', sublabel: 'generate JSON', x: 476, y: 130, tone: 'lavender', w: 132 },
        { id: 'out', label: 'Pydantic Parser', sublabel: 'typed object', x: 664, y: 130, tone: 'sage', w: 136 },
      ],
      edges: [
        { id: 'e1', from: 'in', to: 'p', label: '|' },
        { id: 'e2', from: 'p', to: 'm', label: '|' },
        { id: 'e3', from: 'm', to: 'out', label: '|' },
      ],
      steps: [
        {
          title: 'Variables populate prompt',
          caption: 'ChatPromptTemplate formats the template safely with format instructions.',
          activeNodes: ['in', 'p'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'Redis' },
          state: { topic: 'Redis' },
          changedKeys: ['topic'],
        },
        {
          title: 'Model emits structured text',
          caption: 'ChatModel returns a JSON payload matching the schema.',
          activeNodes: ['m'],
          visitedNodes: ['in', 'p'],
          activeEdges: ['e2'],
          packet: { edgeId: 'e2', label: 'prompt' },
          state: { raw_json: '{"term":"Redis","use":"in-memory cache"}' },
          changedKeys: ['raw_json'],
        },
        {
          title: 'Parser validates into BaseModel',
          caption: 'Downstream code receives a strongly typed Python object—zero brittle regex parsing.',
          activeNodes: ['out'],
          visitedNodes: ['in', 'p', 'm'],
          activeEdges: ['e3'],
          packet: { edgeId: 'e3', label: 'TermCard' },
          badge: 'Validated',
          state: { parsed: { term: 'Redis', use: 'in-memory cache' } },
          changedKeys: ['parsed'],
        },
      ],
      code: {
        filename: 'lcel_parser.py',
        snippet: `from pydantic import BaseModel
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import ChatPromptTemplate

class TermCard(BaseModel):
    term: str
    summary: str

parser = PydanticOutputParser(pydantic_object=TermCard)
prompt = ChatPromptTemplate.from_template("Explain {topic}.\\n{fmt}")
# chain = prompt | llm | parser

# Sample Output:
# TermCard(term='LCEL', summary='Declarative pipe syntax for composing LangChain Runnables.')`,
        note: 'Add .partial(fmt=parser.get_format_instructions()) so callers only pass {"topic": ...}.',
      },
      quiz: {
        question: 'What does piping through PydanticOutputParser give your app?',
        options: [
          'A validated typed Python object instead of an unverified string',
          'Automatic vector indexing in ChromaDB',
          'Built-in human approval pauses',
        ],
        correctIndex: 0,
        explanation: 'Output parsers convert raw LLM strings into typed, validated schemas ready for production code.',
      },
      sourceRef: '05_GenerativeAI/06_LangChain_and_LCEL/03_lcel_and_langserve/01_lcel_basics.ipynb',
    },
    {
      id: 'genai-m6-l2-langserve',
      moduleId: 'genai-m6-langchain-lcel',
      order: 2,
      title: 'Serving Chains with FastAPI & LangServe',
      shortTitle: 'LangServe API',
      duration: '3 min',
      tagline: 'Wrap any LCEL chain in add_routes() to expose /invoke, /batch, and /stream HTTP endpoints in minutes.',
      analogy: {
        title: 'Putting a Local Script Behind an API Gateway',
        body: 'Once your chain works in a notebook, LangServe mounts it onto FastAPI with auto-generated Swagger docs and streaming endpoints.',
      },
      keyTakeaways: [
        'add_routes(app, chain, path="/explain") registers /invoke, /batch, /stream automatically.',
        'Separating chain logic from FastAPI keeps unit tests fast and clean.',
        'Next stop: open the Agentic AI course to orchestrate chains with loops, reducers, and HITL.',
      ],
      viewBox: [760, 260],
      nodes: [
        { id: 'client', label: 'Client App', sublabel: 'POST /invoke', x: 102, y: 130, tone: 'stone', w: 132 },
        { id: 'api', label: 'FastAPI', sublabel: 'add_routes()', x: 328, y: 130, tone: 'sky', w: 138 },
        { id: 'chain', label: 'LCEL Chain', sublabel: 'prompt|llm|out', x: 546, y: 130, tone: 'lavender', w: 142 },
        { id: 'resp', label: 'JSON / SSE', sublabel: '200 OK', x: 696, y: 130, tone: 'sage', w: 94 },
      ],
      edges: [
        { id: 'e1', from: 'client', to: 'api', label: 'HTTP' },
        { id: 'e2', from: 'api', to: 'chain', label: 'invoke' },
        { id: 'e3', from: 'chain', to: 'resp', label: 'stream' },
      ],
      steps: [
        {
          title: 'HTTP request hits FastAPI route',
          caption: 'A frontend or microservice calls POST /explain/invoke with JSON input.',
          activeNodes: ['client', 'api'],
          activeEdges: ['e1'],
          packet: { edgeId: 'e1', label: 'POST' },
          state: { endpoint: '/explain/invoke', method: 'POST' },
          changedKeys: ['endpoint', 'method'],
        },
        {
          title: 'LangServe runs chain & streams reply',
          caption: 'FastAPI validates the body, executes your Runnable, and returns structured JSON or SSE tokens.',
          activeNodes: ['chain', 'resp'],
          visitedNodes: ['client', 'api'],
          activeEdges: ['e2', 'e3'],
          packet: { edgeId: 'e3', label: '200 OK' },
          badge: 'Ready for prod',
          state: { status: 200, mode: 'stream' },
          changedKeys: ['status', 'mode'],
        },
      ],
      code: {
        filename: 'serve_chain.py',
        snippet: `from fastapi import FastAPI
from langserve import add_routes

app = FastAPI(title="GenAI Service")
add_routes(app, explain_chain, path="/explain")

# Exposes: /explain/invoke, /explain/batch, /explain/stream`,
        note: 'Start with uvicorn serve_chain:app --reload to test interactively at /docs.',
      },
      quiz: {
        question: 'Which endpoints does add_routes(app, chain, path="/explain") automatically expose?',
        options: [
          '/invoke, /batch, and /stream variants',
          'Only a static HTML page',
          'A Postgres database console',
        ],
        correctIndex: 0,
        explanation: 'LangServe wraps the standard Runnable interface directly into typed REST and streaming endpoints.',
      },
      sourceRef: '05_GenerativeAI/06_LangChain_and_LCEL/03_lcel_and_langserve/04_langserve.py',
    },
  ],
};
