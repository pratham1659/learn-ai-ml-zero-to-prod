import type { BlogLessonData } from '../../../types/blog';
import type { Lesson, Module } from '../../../types/course';
import { fdeCampusEvidenceModule } from './campus_evidence_labs';
import { fdeCampusSearchModule } from './campus_search_labs';

const EMPTY_CODE = { filename: 'roadmap.md', snippet: '' };

function makeFdeLesson(
  id: string,
  order: number,
  title: string,
  shortTitle: string,
  tagline: string,
  blogDoc: BlogLessonData
): Lesson {
  return {
    id,
    moduleId: 'fde-6week-roadmap',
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

export const FDE_MODULES: Module[] = (
  [
    {
      id: 'fde-6week-roadmap',
      order: 1,
      title: '6-Week AI Engineer Capstone Roadmap',
      shortTitle: '6-Week Roadmap',
      description: 'Project-first 6-week path (~62–71 hrs) connecting Foundations, LLM Internals, RAG, Advanced RAG, Agents/LangGraph, MCP, Context Engineering, and your final portfolio capstone.',
      tone: 'coral',
    lessons: [
      makeFdeLesson('fde-overview', 1, '6-Week AI Engineer Roadmap at a Glance', 'Roadmap Overview', 'Learn the concept → Code it → Build the weekly project → Push to GitHub → Explain it out loud.', {
        sectionLabel: 'Final Track · 6-Week Plan',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: ['A focused GenAI and AI engineer path for developers who already know basic programming. Do the ★ MUST topics first—they match every weekly interview checkpoint.'],
        table: {
          headers: ['Week', 'Focus', 'Weekly Project', 'Time'],
          rows: [
            ['Week 1', 'Foundations to Transformers', 'Mini Neural Network + Transformer Explainer', '10–11 h'],
            ['Week 2', 'LLM Internals & GPT', 'Mini GPT Study Project (nanoGPT)', '10–12 h'],
            ['Week 3', 'LLM Apps & RAG', 'Cited Knowledge Assistant', '10–12 h'],
            ['Week 4', 'Advanced RAG & Evaluation', 'Evaluated Agentic RAG', '10–12 h'],
            ['Week 5', 'Agents, LangGraph & Multi-Agent', 'Stateful Research Agent', '10–12 h'],
            ['Week 6', 'MCP, Context Eng. & Capstone', 'Enterprise Knowledge Agent', '12–14 h'],
          ],
        },
        docLinks: [
          { source: 'Blog', label: 'Jay Alammar — The Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/' },
          { source: 'Reference', label: 'Hugging Face Agents Course', url: 'https://huggingface.co/learn/agents-course/unit0/introduction' },
          { source: 'GitHub', label: 'Andrej Karpathy — nanoGPT', url: 'https://github.com/karpathy/nanoGPT' },
          { source: 'Reference', label: 'Model Context Protocol Docs', url: 'https://modelcontextprotocol.io/' },
        ],
      }),
      makeFdeLesson('fde-week-1', 2, 'Week 1: Foundations to Transformers', 'Week 1 · Foundations', 'Neural nets, backprop, gradient descent, Q/K/V attention, FFN, residuals, and LayerNorm (10–11 h).', {
        sectionLabel: 'Week 1 · 10–11 hrs',
        difficulty: 'Beginner',
        readTime: '3 min read',
        leadParagraphs: ['By Sunday: explain how a neural network learns and how a Transformer turns tokens into contextual representations.'],
        checklist: [
          { label: '★ Must topics', body: 'Nonlinear activations · Backpropagation · Self-attention (Q, K, V) · Residual connections.' },
          { label: 'Weekly project', body: 'Mini Neural Network + Transformer Explainer (NumPy classifier, forward/backward pass, 3-token Q/K/V trace, README).' },
          { label: 'Interview checkpoint', body: 'Why nonlinear activations? What does backprop compute? Why Q, K, V? Why residual connections?' },
        ],
        docLinks: [
          { source: 'Reference', label: 'CampusX — 100 Days of Deep Learning', url: 'https://www.youtube.com/playlist?list=PLKnIA16_RmvYuZauWaPlRTC54KxSNLtNn' },
          { source: 'Reference', label: 'CampusX DL Notes & Index', url: 'https://learnwith.campusx.in/courses/100-Days-of-Deep-Learning-YouTube-6818549cc1a70a79d992169f' },
          { source: 'Reference', label: 'Dave Ebbelaar — Python for AI', url: 'https://www.youtube.com/watch?v=ygXn5nV5qFc' },
          { source: 'GitHub', label: 'CampusX DL Practice Notebooks', url: 'https://github.com/dhrupad17/100-Days-of-Deep-Learning' },
          { source: 'GitHub', label: 'Harvard NLP — Annotated Transformer', url: 'https://github.com/harvardnlp/annotated-transformer' },
        ],
        crossLink: {
          label: 'Illustrated Transformer Lab',
          description: 'Walk through the interactive Q/K/V and multi-head animations inside Track 11.',
          lessonId: 'genai-m1-l2-enc-dec',
        },
      }),
      makeFdeLesson('fde-week-2', 3, 'Week 2: LLM Internals & GPT', 'Week 2 · LLM Internals', 'BPE tokenization, causal masking, next-token prediction, temperature/top-p, context windows, and KV cache (10–12 h).', {
        sectionLabel: 'Week 2 · 10–12 hrs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: ['By Sunday: explain the architecture, training, and inference flow of a decoder-only LLM.'],
        checklist: [
          { label: '★ Must topics', body: 'Causal masking · Next-token prediction · Pretraining vs inference · Temperature.' },
          { label: 'Weekly project', body: 'Mini GPT Study Project: trace nanoGPT model, attention block, loss & generation loop; tweak one setting and log the effect.' },
          { label: 'Interview checkpoint', body: 'Why causal masking? Why next-token prediction? Training vs inference? What does temperature change?' },
        ],
        docLinks: [
          { source: 'Reference', label: 'Vizuara — Building LLMs from Scratch', url: 'https://www.youtube.com/playlist?list=PLPTV0NXA_ZSgsLAr8YCgCwhPIJNNtexWu' },
          { source: 'Hugging Face', label: 'Transformers Docs', url: 'https://huggingface.co/docs/transformers/index' },
          { source: 'GitHub', label: 'nanoGPT', url: 'https://github.com/karpathy/nanoGPT' },
          { source: 'GitHub', label: 'Hugging Face Agents Course Repo', url: 'https://github.com/huggingface/agents-course' },
        ],
      }),
      makeFdeLesson('fde-week-3', 4, 'Week 3: LLM Applications & RAG', 'Week 3 · RAG Apps', 'Structured JSON, tool calling, ingestion, chunking, embeddings, vector stores, metadata filters, and citations (10–12 h).', {
        sectionLabel: 'Week 3 · 10–12 hrs',
        difficulty: 'Intermediate',
        readTime: '3 min read',
        leadParagraphs: ['By Sunday: build a working document or website RAG assistant with citations and an “I don’t know” path.'],
        checklist: [
          { label: '★ Must topics', body: 'Chunking size/overlap · Embeddings · Top-K retrieval · Vector stores · Semantic search · Metadata filtering · Why RAG still hallucinates.' },
          { label: 'Weekly project', body: 'Cited Knowledge Assistant over one focused corpus with source/page metadata, retrieval logs, and abstention fallback.' },
          { label: 'Interview checkpoint', body: 'Embeddings vs vector DB vs retriever? Chunking trade-offs? When metadata filters help? Why RAG still hallucinates?' },
        ],
        docLinks: [
          { source: 'Reference', label: 'CampusX — GenAI using LangChain', url: 'https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0' },
          { source: 'LangChain', label: 'LangChain Docs', url: 'https://docs.langchain.com/oss/python/langchain/overview' },
          { source: 'GitHub', label: 'RAG Research Agent Template', url: 'https://github.com/langchain-ai/rag-research-agent-template' },
          { source: 'GitHub', label: 'LangGraph Repository', url: 'https://github.com/langchain-ai/langgraph' },
        ],
        crossLink: {
          label: 'Interactive RAG Playground',
          description: 'Test splitting, embeddings, semantic search, and grounded generation live.',
          lessonId: 'genai-m4-l1-rag-flow',
        },
      }),
      makeFdeLesson('fde-week-4', 5, 'Week 4: Advanced RAG & Evaluation', 'Week 4 · Adv RAG & Evals', 'Query rewriting, hybrid search, reranking, parent-child, CRAG/Self-RAG, golden datasets, precision/recall & judges (10–12 h).', {
        sectionLabel: 'Week 4 · 10–12 hrs',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: ['By Sunday: turn basic RAG into an evaluated, self-correcting retrieval system with a baseline vs improved report.'],
        checklist: [
          { label: '★ Must topics', body: 'Query rewriting · Reranking · Golden dataset · Retrieval precision & recall · LLM-as-judge limits.' },
          { label: 'Weekly project', body: 'Evaluated Agentic RAG: add rewriting, reranking, and relevance grading; benchmark 30–50 questions and log regressions.' },
        ],
        docLinks: [
          { source: 'Reference', label: 'HF Agents Course — Agentic RAG', url: 'https://huggingface.co/learn/agents-course/unit3/agentic-rag/agentic-rag' },
          { source: 'Reference', label: 'Ragas Evaluation Docs', url: 'https://docs.ragas.io/' },
          { source: 'LangGraph', label: 'LangGraph Docs', url: 'https://docs.langchain.com/oss/python/langgraph/overview' },
        ],
      }),
      makeFdeLesson('fde-week-5', 6, 'Week 5: Agents, LangGraph & Multi-Agent', 'Week 5 · Agents & LangGraph', 'Agent loops, retries, StateGraph routing, cycles, checkpoints, HITL, supervisor patterns, and cost trade-offs (10–12 h).', {
        sectionLabel: 'Week 5 · 10–12 hrs',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: ['By Sunday: build a stateful Research Agent workflow with tools, routing, retries, persistence, and human approval.'],
        checklist: [
          { label: '★ Must topics', body: 'Agents vs chains · Tool calling · Retries/failure handling · State, nodes & edges · Conditional routing · When multi-agent hurts.' },
          { label: 'Weekly project', body: 'Research Agent: planner → web/doc search → critic → writer with durable state and approval before destructive actions.' },
        ],
        docLinks: [
          { source: 'Reference', label: 'HF Agents Course — Unit 1', url: 'https://huggingface.co/learn/agents-course/unit1/introduction' },
          { source: 'Reference', label: 'HF Agents Course — LangGraph', url: 'https://huggingface.co/learn/agents-course/unit2/langgraph/introduction' },
          { source: 'Reference', label: 'CampusX — Agentic AI (28 videos)', url: 'https://www.youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL' },
          { source: 'GitHub', label: 'new-langgraph-project Template', url: 'https://github.com/langchain-ai/new-langgraph-project' },
        ],
        crossLink: {
          label: 'Interactive LangGraph Track',
          description: 'Walk through StateGraph, conditional routing, reducers, loops, and HITL interrupts.',
          lessonId: 'm1-l3-stategraph-anatomy',
        },
      }),
      makeFdeLesson('fde-week-6', 7, 'Week 6: MCP, Context Engineering & Final Capstone', 'Week 6 · Capstone', 'Combine RAG, LangGraph, MCP, context compression, guardrails, observability, Docker, and evals into one portfolio system (12–14 h).', {
        sectionLabel: 'Final Capstone · 12–14 hrs',
        difficulty: 'Advanced',
        readTime: '3 min read',
        leadParagraphs: ['User → API/UI → LangGraph router → (RAG / Web / SQL / MCP tool) → Critic & Guardrails → Final cited answer → Trace & Eval store.'],
        diagram: {
          caption: 'Pick ONE strong capstone idea and ship it with Architecture, Setup, Trade-offs, Evals, Failure Cases, and Demo.',
          steps: [
            { id: 'ui', label: 'API / UI', sublabel: 'FastAPI + Docker', detail: 'Authenticated entry point with streaming & rate limits.', tone: 'stone' },
            { id: 'rt', label: 'LangGraph Router', sublabel: 'RAG / SQL / MCP', detail: 'Dispatches across docs, tools, or external MCP servers.', tone: 'sky' },
            { id: 'gd', label: 'Critic & Guardrails', sublabel: 'ACL + HITL', detail: 'Checks grounding, blocks injections, gates destructive calls.', tone: 'amber' },
            { id: 'ob', label: 'Traces & Evals', sublabel: 'regression suite', detail: 'Logs latency, tokens, citations, and golden-set pass rates.', tone: 'sage' },
          ],
        },
        table: {
          headers: ['Capstone Idea', 'Core Stack'],
          rows: [
            ['Company Policy Copilot', 'RAG over HR/eng docs + citations + escalation + feedback'],
            ['Interview Research Agent', 'Company + role → web research → skill gap plan'],
            ['Engineering Incident Agent', 'Runbooks + log snippets → diagnosis tools → RCA summary'],
            ['Developer Documentation Agent', 'Code/docs RAG + MCP repo/search/test tools'],
            ['Customer Support Agent', 'KB RAG + ticket lookup + draft reply + HITL approval'],
          ],
        },
        docLinks: [
          { source: 'Hugging Face', label: 'Context Course', url: 'https://huggingface.co/learn/context-course' },
          { source: 'Reference', label: 'HF Agents Course — Final Project', url: 'https://huggingface.co/learn/agents-course/unit4/introduction' },
          { source: 'Reference', label: 'Model Context Protocol Docs', url: 'https://modelcontextprotocol.io/' },
          { source: 'GitHub', label: 'Official MCP Servers', url: 'https://github.com/modelcontextprotocol/servers' },
          { source: 'Reference', label: 'Krish Naik — 10-Hour Agentic AI Course', url: 'https://www.youtube.com/watch?v=rV3HJ4LEZ7k' },
        ],
      }),
    ],
  },
  fdeCampusSearchModule,
  fdeCampusEvidenceModule,
] as Module[]).map((mod, idx) => ({ ...mod, order: idx + 1 }));
