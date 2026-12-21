# Content Backlog & 15-Track Roadmap

Living tracker for all live lessons, planned subtopics (synced with `src/data/courses/plannedSyllabus.ts`), and incoming source material.

**Current Totals:** `7` live tracks (0 pending roadmap items) · `8` coming-soon tracks · `3` remaining planned groups (`7` subtopics) · `190` visual blog pages live (`20` interactive widgets)

---

## Track Overview

| Track | Course | Status | Interactive Stage / Notes | Planned Subtopics |
| --- | --- | --- | --- | --- |
| 1 | Python & DSA | Planned | Node-and-edge / code patterns | 2 |
| 2 | SQL & Databases | **Live** | WSQ `SqlStage` (9 chapters, 37 lessons) | 1 |
| 3 | FastAPI | Planned | Request/response flow + Pydantic patterns | 2 |
| 4 | Cloud & Containers | Planned | Pipeline / container architecture diagrams | 3 |
| 5 | System Design | Planned | Scale diagrams + Enterprise RAG design round | 13 |
| 6 | Math for AI/ML | Planned | Interactive vector/matrix/gradient visuals | — |
| 7 | Data Science | Planned | Stats, NumPy, Viz, Pandas | — |
| 8 | Machine Learning | Planned | EDA, regression, classification, sklearn | — |
| 9 | Deep Learning | Planned | MLP, backprop, CNNs, sequences | — |
| 10 | Prompt Engineering | Planned | Replaces CV/Multimodal; 3 prompt groups | 11 |
| 11 | Generative AI | **Live** | M1 `TransformerStage` (7 scenes), M2 Tiktokenizer, M4 RAG Playground | 47 |
| 12 | Fine-Tuning & Serving | Planned | LoRA/QLoRA, DPO, vLLM, INT8 quantization | 25 |
| 13 | Agentic AI | **Live** | LangGraph `StateGraph`, routing, reducers, HITL | 26 |
| 14 | MLOps & LLMOps | Planned | AI Evals, LLMOps, AI Safety, drift debugging | 42 |
| 15 | Forward Deployed Engineer | Planned (`Final`) | Gold achievement badge · end-to-end capstones | — |

---

## Source Intake Log

Track every external blog, PDF, paper, or note incorporated into the roadmap so provenance stays clear.

| Date | Source | Type | Mapped To | Status |
| --- | --- | --- | --- | --- |
| 2026-12-20 | [The Illustrated Transformer — Jay Alammar](https://jalammar.github.io/illustrated-transformer/) | Blog | Track 11 M1 (`TransformerStage` + `03_Transformers_In_Depth.md`) | Live (PR #10) |
| 2026-12-20 | [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | Paper | Track 11 M1 `docLinks` + `03_Transformers_In_Depth.md` | Live (PR #10) |
| 2026-12-21 | `demo.md` (repo root) | Outline | 10 tracks via `plannedSyllabus.ts` & `SyllabusModal.tsx` | Planned (uncommitted) |
| 2026-12-21 | `temp/AI Engineer Interview Starter Pack - 20 Real Questions (FREE) - ai.learnvora.pdf` | PDF (gitignored) | `06_interview_questions_plan.md` + 12 gap subtopics + Track 5 `Interview Rounds` (8 pages + 3 widgets) | **Live** |
| 2026-12-21 | `temp/AI Guardrails.pdf` *(companion to Shubham Kakkar Medium URL, HTTP 403)* | PDF (gitignored) | `08_ai_guardrails_notes.md` → Track 14 (`AI Guardrails`, 5 pages + interactive simulator) | **Live** |
| 2026-12-21 | `temp/GenAI_Interview_Handbook_COMPLETE_110.pdf` (110 topics + Playbook) | PDF (gitignored) | Visual-first blog lessons across Tracks 5, 10, 11, 12, 13, 14 + 52 syllabus topics + 16 interactive widgets | **Live (111 pages)** |
| 2026-12-22 | `temp/DSA Pattern Recognistion sheet2.pdf` (17 patterns × 10 LC Qs) | PDF (gitignored) | Track 1 `Python & DSA` (8 topic modules, 20 pages, 170 LeetCode links, 6 DSA widgets + official Python/Git docs) | **Live** |
| 2026-12-22 | `temp/AI Engineer Roadmap - 6 Weeks 2026 - Decoding Parinda.pdf` (95 topics, 27 links) | PDF (gitignored) | Track 15 `Forward Deployed Engineer` (`6-Week Roadmap`, 7 pages, all 27 clickable links) + Tracks 3 `FastAPI` & 4 `Cloud & Containers` | **Live** |
| 2026-12-22 | `temp/Time Complexity- Part1.pdf` + `Time Complexity Part 2 - Constraints.pdf` | PDF (gitignored) | Track 1 `Python & DSA` → `01. Time Complexity` (14 pages, Python snippets, `BigOGrowth`, `RecursionTree` & `ConstraintPicker` widgets) | **Live** |
| _YYYY-MM-DD_ | _Add next blog / PDF / repo doc here_ | _Blog/PDF/Note_ | _Track #_ | _Intake_ |

---

## Subtopic Checklist (Synced with `plannedSyllabus.ts`)

Check off `[x]` when a subtopic ships as a live interactive lesson.

### Track 1 — Python & DSA (`2`)
- [ ] Python Async
- [ ] Git

### Track 2 — SQL & Databases (`1`)
- [ ] SQL *(core 37 lessons already live in `SqlStage`)*

### Track 3 — FastAPI (`2`)
- [ ] FastAPI
- [ ] REST APIs

### Track 4 — Cloud & Containers (`3`)
- [ ] Docker
- [ ] Redis / Celery Queues
- [ ] AWS / GCP Basics

### Track 5 — System Design (`13`)
- [ ] RAG at Scale
- [ ] Agent Architecture
- [ ] Caching Layers
- [ ] Queues
- [ ] Async Processing
- [ ] Rate Limiting
- [ ] Vector DB Scaling
- [ ] Multi-Tenancy
- [ ] Cost vs Latency Tradeoffs
- [ ] Fallbacks
- [ ] Graceful Degradation
- [ ] Build vs Buy
- [ ] Enterprise RAG System Design

### Track 10 — Prompt Engineering (`11`)
- **Prompting Patterns:**
  - [ ] Zero-Shot vs Few-Shot
  - [ ] Chain-of-Thought
  - [ ] Prompt Chaining
  - [ ] System vs User Prompts
- **Format & Control:**
  - [ ] Output Format Control
  - [ ] Temperature / Top-P
- **Security, Caching & Testing:**
  - [ ] Prompt Injection
  - [ ] Versioning
  - [ ] Caching
  - [ ] Prompt Regression Tests
  - [ ] Prompt Optimization

### Track 11 — Generative AI (`47`)
- **LLM Fundamentals (`11`):**
  - [x] Tokenization *(live in M2 Tiktokenizer)*
  - [x] Transformers *(live in M1 Illustrated Transformer)*
  - [x] Attention *(live in M1 Illustrated Transformer)*
  - [ ] Embeddings vs Logits
  - [ ] Pretraining vs Post-Training
  - [ ] Sampling (Top-K / Top-P)
  - [ ] KV Cache
  - [ ] MoE (Mixture of Experts)
  - [ ] Hallucination
  - [ ] Quantization
  - [ ] Scaling Laws
- **Context Engineering (`12`):**
  - [ ] Context Window Limits
  - [ ] Context Rot
  - [ ] Long-Context Failures
  - [ ] Summarization
  - [ ] Sliding Windows
  - [ ] Scratchpads / Notes
  - [ ] Memory Management
  - [ ] Context Compression
  - [ ] Tool Result Trimming
  - [ ] Sub-Agent Context Isolation
  - [ ] Retrieval vs Stuffing
  - [ ] KV Cache
- **Structured Outputs (`8`):**
  - [ ] JSON Schema
  - [ ] Pydantic
  - [ ] Function Calling
  - [ ] Tool Schemas
  - [ ] Constrained Decoding
  - [ ] Parallel Tool Calls
  - [ ] Validation & Retries
  - [ ] Error Handling
- **RAG (`16`):**
  - [ ] Document Parsing (PDFs & Tables)
  - [x] Chunking & Overlap *(live in M2 + M4 RAG Playground)*
  - [x] Embeddings *(live in M3 + M4 RAG Playground)*
  - [ ] Vector DB
  - [ ] HNSW / ANN Search
  - [ ] Hybrid Search (BM25 + Vector)
  - [ ] Reranking
  - [ ] Query Rewriting
  - [ ] Metadata Filtering
  - [ ] GraphRAG
  - [ ] Agentic RAG
  - [ ] Citations
  - [ ] Index Freshness
  - [ ] Permission-Aware Retrieval
  - [ ] Incremental Re-Indexing (Doc Hash)
  - [ ] RAG Evals

### Track 12 — Fine-Tuning & Serving (`25`)
- **Fine-Tuning (`14`):**
  - [ ] SFT
  - [ ] LoRA / QLoRA
  - [ ] PEFT
  - [ ] DPO / RLHF
  - [ ] Reward Models
  - [ ] Preference Data
  - [ ] Dataset Curation
  - [ ] Synthetic Data
  - [ ] Distillation
  - [ ] Catastrophic Forgetting
  - [ ] Fine-Tune vs RAG
  - [ ] When NOT to Fine-Tune
  - [ ] Evals After Tuning
  - [ ] OOM Debugging (Memory & Checkpointing)
- **Open-Source LLMs (`11`):**
  - [ ] Llama
  - [ ] Qwen
  - [ ] Mistral
  - [ ] vLLM
  - [ ] Ollama
  - [ ] Quantization (GGUF, AWQ)
  - [ ] Symmetric / Asymmetric INT8 Quantization
  - [ ] GPU Memory
  - [ ] Prefill vs Decode Bottlenecks
  - [ ] MoE Models
  - [ ] Self-Hosting vs API

### Track 13 — Agentic AI (`26`)
- **AI Agents (`18`):**
  - [x] Tool Calling *(covered in LangGraph modules)*
  - [ ] ReAct
  - [ ] Planning
  - [ ] Planner vs Executor
  - [ ] Workflow vs Agent
  - [ ] Memory (Short & Long Term)
  - [x] State Management *(covered in LangGraph StateGraph modules)*
  - [ ] Multi-Agent Orchestration
  - [ ] MCP
  - [ ] A2A
  - [ ] Guardrails
  - [ ] Retries
  - [x] Human-in-the-Loop *(covered in M6 HITL)*
  - [ ] Cost Control
  - [ ] Agent Evals
  - [ ] Single vs Multi-Agent Tradeoffs
  - [ ] Long-Running Workflow Reliability
  - [ ] Tool Failure & Hallucination Prevention
- **Agent Frameworks (`8`):**
  - [x] LangGraph *(live Track 13)*
  - [ ] CrewAI
  - [ ] OpenAI Agents SDK
  - [ ] Workflow vs Agent
  - [ ] State Machines
  - [x] Checkpointing *(covered in M6)*
  - [ ] A2A Protocol
  - [ ] MCP Servers

### Track 14 — MLOps & LLMOps (`42`)
- **AI Evals (`15`):**
  - [ ] Golden Datasets
  - [ ] Synthetic Test Data
  - [ ] LLM-as-a-Judge
  - [ ] Judge Bias & Calibration
  - [ ] Pairwise Comparison
  - [ ] Faithfulness
  - [ ] Groundedness Scorer
  - [ ] Relevance
  - [ ] Regression Tests
  - [ ] Error Analysis
  - [ ] Agent Trajectory Evals
  - [ ] Benchmarks (SWE-bench, MMLU)
  - [ ] Offline vs Online Evals
  - [ ] Human Annotation
  - [ ] Tracing
- **LLMOps (`13`):**
  - [ ] Latency
  - [ ] Cost per Token
  - [ ] Token Budgets
  - [ ] Batching
  - [ ] Streaming
  - [ ] Model Routing
  - [ ] Model Versioning
  - [ ] A/B Rollouts
  - [ ] Observability
  - [ ] Drift Monitoring
  - [ ] Offline vs Production Drift Debugging
  - [ ] Feedback Loops
  - [ ] CI/CD for Prompts
- **AI Safety (`14`):**
  - [ ] Input Guardrails *(Prompt Injection Check)*
  - [ ] Output Guardrails *(PII Redaction & Safety)*
  - [ ] Tool Guardrails *(Policy & Limit Checks)*
  - [ ] Prompt Injection
  - [ ] Jailbreak Testing
  - [ ] PII Redaction
  - [ ] Data Privacy
  - [ ] Output Validation
  - [ ] Guardrail Frameworks
  - [ ] Red Teaming
  - [ ] Sandboxing
  - [ ] Tool Permission Scoping
  - [ ] Coding Agent Code-Leakage Prevention
  - [ ] Audit Logs

---

## Reusable Authoring Templates

### New Subtopic Intake Snippet
```markdown
- **Track / Group:** Track <n> → <Group Name>
- **Subtopic:** <Short Name>
- **Analogy:** <1-line everyday analogy>
- **Scenario:** <DevOps / API / cloud example — no medical examples>
- **Visual Idea:** <diagram / pan-zoom stage / heatmap / timeline>
- **Interview Question (optional):** <2-min prompt + 3 bullet outline + red flag>
- **Source Ref:** <blog / paper / PDF>
```

### New Interview Question Entry (for `06_interview_questions_plan.md`)
```markdown
- **Q:** <Concise paraphrased question>
- **Type:** Concept | Debugging | System Design | Coding
- **Track:** Track <n> → <Module>
- **2-Min Outline:**
  - <Point 1>
  - <Point 2>
  - <Point 3>
- **Follow-up:** <Curveball>
- **Red Flag:** <Common wrong instinct>
```
