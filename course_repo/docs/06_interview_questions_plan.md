# AI Engineer Interview Questions & Design Rounds — Future Release Plan

Status: **Planned (ready to implement per track)**  
Source analyzed: `temp/AI Engineer Interview Starter Pack - 20 Real Questions (FREE) - ai.learnvora.pdf` (8 interview sections, 20 questions, 8 design round scenarios — *Enterprise RAG* answered in full).

> **Note:** Rewrite all prompts and model answers in our own concise technical style (following root `AGENTS.md`: everyday analogy first, DevOps/software examples, short Pydantic v2 snippets).

---

## 1. Where Interview Questions Should Live in the UI

| Option | Location | Pros | Cons |
| --- | --- | --- | --- |
| **A. Inside `Key Takeaways`** | Bottom sub-list in existing `Key Takeaways` tab | Zero new tabs | Clutters quick-revision bullets on long lessons |
| **B. New `Interview Qs` Tab** *(Recommended)* | Dedicated tab in `LessonPanel.tsx` (next to `Quick Check`) | Scannable, supports revealable 90-sec answer framework + follow-ups + red flags | Adds 1 small optional `interviewQuestions?: InterviewPrompt[]` field to `Lesson` |

### Proposed TypeScript Shape (`src/types/course.ts`)
```ts
export interface InterviewPrompt {
  id: string;
  question: string;
  category: 'Concept' | 'Debugging' | 'System Design' | 'Coding';
  difficulty: 'Core' | 'Senior';
  answerOutline: string[];     // 2-minute spoken answer bullets
  followUps?: string[];        // interviewer curveballs
  redFlags?: string[];         // common mistakes to avoid
}
```

---

## 2. Full Mapping: PDF Topics & Questions → Course Tracks

### 1. LLM Basics → **Track 11: Generative AI (M1: Illustrated Transformer)**
- **KV cache:** What it stores, why it speeds up autoregressive decoding, memory tradeoff.
- **Q, K, V in BERT vs GPT:** Bidirectional encoder attention vs causal masking in decoder-only models.
- **Positional encoding:** Why sine/cosine waves are used instead of raw binary/integer positions.

### 2. Prompting & Structured Output → **Track 10: Prompt Engineering & Track 11: Generative AI**
- **System instructions & prompt injection:** Role separation, behavior control, injection risks.
- **Multi-step JSON pipeline reliability:** Schema validation + bounded retries minimizing token waste and latency under strict timeouts.

### 3. Embeddings & RAG → **Track 11: Generative AI (M3/M4) & Track 5: System Design**
- **RAG vs fine-tuning:** Tradeoff matrix and when to pick each.
- **Detecting stale RAG docs:** Freshness tracking, doc-hash incremental re-indexing, deletion sync.
- **Private-data / enterprise RAG design (Design Round 01):**
  - Requirements first: sources, scale, freshness, latency, access control.
  - Ingestion: structure-aware parsing (keep tables intact), heading-aware chunking, metadata (`source`, `access_group`, `updated_at`).
  - Retrieval: hybrid search (BM25 + vector), **permission filtering inside retrieval query** (never only in system prompt), rerank top-30 → top-5.
  - Generation: grounded answers, inline citations, explicit `"I don't know"` fallback, caching & streaming.
  - Evals & triage: golden set (~100 Qs) tracking retrieval recall + faithfulness; debug retrieval first, then generation.
  - **Red flags:** Jumping to fine-tuning for private docs, skipping evals, prompt-only access control, ignoring scale/freshness.
- **Claims extraction backend (Design Round 03):** Email/PDF ingestion, retrieval-assisted field extraction, token cost control, structured approve/deny decision.

### 4. Agents & Tool Calling → **Track 13: Agentic AI**
- **Preventing hallucinated tool success:** Verify explicit tool status/error returns, schema-typed tool results, never assume success on failure.
- **Single agent vs multi-agent:** When cooperating agents help vs when one agent with clean tools wins.
- **Long-running reliable workflows:** Checkpointing, retries, idempotency, timeout handling.
- **Multi-source support agent (Design Round 04):** Combining tickets, records, docs, and call transcripts + success metrics.

### 5. Evals & Hallucination → **Track 14: MLOps & LLMOps (`AI Evals`)**
- **Hallucination mitigation:** Grounding, constrained outputs, verification, refusal thresholds.
- **LLM-as-a-judge:** Setup, calibration, and when to use vs deterministic checks.
- **Groundedness scorer (Coding):** Split answer into sentences → score vs best supporting context → threshold → per-sentence + overall score + `evaluate_dataset`.
- **Production eval & improvement loop (Design Round 02):** Continuous regression loop across prompt/model/retrieval changes.
- **Agent evaluation (Design Round 05):** Trajectory evals, task completion, tool accuracy.

### 6. Fine-Tuning → **Track 12: Fine-Tuning & Serving**
- **Prompting vs fine-tuning vs LoRA adapters:** Decision framework by data, latency, cost, and task behavior.
- **7B fine-tune OOM debugging (80GB A100, batch size 4):** Check optimizer states/activations, gradient checkpointing, micro-batch + grad accumulation, bf16, LoRA/QLoRA, sequence length.
- **Domain adaptation (Design Round 08):** End-to-end strategy mixing prompting, RAG, and PEFT/SFT.

### 7. Inference, Speed & Cost → **Track 12: Fine-Tuning & Serving & Track 14: MLOps & LLMOps**
- **Inference bottlenecks:** Prefill vs decode, memory bandwidth, KV cache growth, latency vs throughput optimization.
- **INT8 quantization (Coding):** Symmetric per-tensor scale, asymmetric scale + zero-point + dequantization, deriving from min/max range, clipping & outlier effects.
- **High-latency debugging (Design Round 06):** Full-stack profiling + batching and caching strategies.

### 8. Safety & Production → **Track 14: MLOps & LLMOps (`AI Safety / LLMOps`)**
- **Agent metric drop diagnosis:** Trace data sources, segment regressions, prioritize high-leverage fixes.
- **Offline vs production mismatch:** Data drift, distribution shift, prompt/context differences, logging parity.
- **Preventing private code leakage in coding agents (Design Round 07):** Secret scanning, tool scoping, sandboxing, egress controls, audit logs.

---

## 3. Gaps Added to `plannedSyllabus.ts`
- **Track 5 (`system-design`):** `Enterprise RAG System Design`
- **Track 11 (`generative-ai` → `RAG`):** `Permission-Aware Retrieval`, `Incremental Re-Indexing (Doc Hash)`
- **Track 12 (`fine-tuning-serving` → `Fine-Tuning` / `Open-Source LLMs`):** `OOM Debugging (Memory & Checkpointing)`, `Symmetric / Asymmetric INT8 Quantization`, `Prefill vs Decode Bottlenecks`
- **Track 13 (`agentic-ai` → `AI Agents`):** `Single vs Multi-Agent Tradeoffs`, `Long-Running Workflow Reliability`, `Tool Failure & Hallucination Prevention`
- **Track 14 (`mlops-llmops` → `AI Evals` / `LLMOps` / `AI Safety`):** `Groundedness Scorer`, `Offline vs Production Drift Debugging`, `Coding Agent Code-Leakage Prevention`

---

## 4. Rollout Checklist (When Ready)
1. Add `InterviewPrompt` type to `course_repo/src/types/course.ts`.
2. Add optional **Interview Qs** tab (expandable answer outline + follow-ups + red flags) in `LessonPanel.tsx`.
3. Author concise interview sets as each track goes live (start with **GenAI M1 Transformers**, **M4 RAG**, and **Agentic AI**).
4. Add a standalone **System Design Rounds** mini-track or capstone view inside Track 5 / Track 14 for the 8 end-to-end design scenarios.
