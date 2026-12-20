# RAG Playground Course — Implementation Plan (`course_repo/`)

> **Goal:** Add an interactive **RAG Playground** module inside the **Generative AI** course (`course_repo/src/data/courses/genai/`), inspired by [ragplay.vercel.app](https://ragplay.vercel.app/experiment?step=text-splitting) (open-source MIT reference: [Kain-90/RAG-Play](https://github.com/Kain-90/RAG-Play)).
>
> For RAG Playground lessons, the pan/zoom SVG diagram canvas (`InteractiveDiagramPane`) is **replaced** with a live interactive playground — just like `sqlLab` replaces the diagram canvas with `SqlStage` for SQL & Databases lessons.

---

## 1. Full Exploration of `ragplay.vercel.app`

Every route, tab, control, default, algorithm, and UX detail found in the live site and MIT source:

### Navigation & Pipeline Flow
- URL pattern: `/experiment?step=<step>` where `<step>` is one of **4 sequential tabs** where **each step feeds the next**:
  1. `text-splitting` — **Text Splitting**
  2. `embedding` — **Vector Embedding**
  3. `semantic-search` — **Semantic Search**
  4. `generation` — **Context Generation**
- Note: The original site blocks mobile viewports via middleware (`/device-not-supported`). **In our course, we will build it fully mobile-responsive** matching our existing `course_repo/` standards.

### Step 1: Text Splitting (`text-splitting`)
| Feature / Control | Exact Details & Defaults (from `ragplay.vercel.app`) |
| --- | --- |
| **Strategies (3)** | **Fixed Character** (`character`), **Recursive Character** (`recursive-character`, default), **Parent-Child** (`parent-child`) |
| **Chunk Size** | Default `500` chars |
| **Chunk Overlap** | Default `50` chars |
| **Parent Chunk Size** | Used only in `parent-child`; default `1024` chars (fallback `chunkSize * 2`) |
| **Default Recursive Separators** | `["\n\n", "\n", " "]` displayed visually as `¶¶`, `¶`, `␣` (color-coded chips). Needs at least 1 separator; supports removing any except last & resetting to defaults. |
| **Fixed Character Separator Presets** | Single-choice picker including `""` (**Every char** — cuts every N chars, even mid-word) and custom input. |
| **Custom Separator Input** | Parses escapes `\n`, `\t`, `\\` into real chars; renders whitespace visibly as `¶` (newline), `⇥` (tab), `␣` (space). Supports IME-safe Enter submit. |
| **Split Output** | Computes `startIndex`, `endIndex`, `overlapText?`, and for Parent-Child: `parentId`, `parentText` (child chunks split from non-overlapping parent chunks). |
| **Visualizations** | Two-column view: **Source Document** (editable textarea) ↔ **Generated Chunks** (color-coded cycling 6 pastel hues, parent-group containers for Parent-Child, hover cross-highlighting between source & chunks). |
| **Sample Document** | Long multi-section RAG explainer text preloaded out of the box (for our repo, we will use a **developer/software-engineering domain** runbook/API-gateway/architecture sample — see Question #5 below). |
| **LangChain Note** | Explains that chunks may exceed `chunkSize` when text cannot be split cleanly at a separator. |

### Step 2: Vector Embedding (`embedding`)
| Feature / Control | Exact Details & Defaults (from `ragplay.vercel.app`) |
| --- | --- |
| **Model Selector** | `Snowflake/snowflake-arctic-embed-xs` (runs client-side via `@huggingface/transformers` inside a **Web Worker**, zero backend!) |
| **Progress Panel** | Expandable download/loading panel showing per-file initiate/loading/progress/done bars + embedding progress `%` |
| **Stale Vector Detection** | Stores `blocksEmbeddingTexts` alongside vectors so if chunk texts change after splitting, stale vectors are never shown or plotted |
| **Chunk Vector Display** | Scrollable chunk list showing vector previews + click-to-highlight sync with the 2D scatter plot |
| **2D Scatter Visualization** | **UMAP** projection (`umap-js`) when `>= 3` points exist: `nComponents: 2`, `nNeighbors: min(15, max(2, floor(n/2)))`, `minDist: 0.1`, `spread: 1.0`. Points labeled `Chunk 1`, `Chunk 2`, … |

### Step 3: Semantic Search (`semantic-search`)
| Feature / Control | Exact Details & Defaults (from `ragplay.vercel.app`) |
| --- | --- |
| **Query Input** | Default `"What is RAG?"`, debounced (`500ms`) embedding computation in worker |
| **Similarity Metric** | **Cosine similarity** (`cos_sim`) between query vector and every chunk vector, sorted descending |
| **Top Matches Panel** | Ranked list of up to **Top 10** matching chunks (`SIMILARITY_TOP_N = 10`) with score display |
| **2D Plot Links** | Plots query point + all chunk points in 2D via UMAP; draws **dashed lines** from the query point to the **Top 5** closest chunks (`CHART_LINK_TOP_N = 5`) |
| **Interactive Cross-Highlight** | Clicking a point on the 2D plot jumps/highlights the matching card in **Top Matches** (shows notice if outside Top 10) |

### Step 4: Context Generation (`generation`)
| Feature / Control | Exact Details & Defaults (from `ragplay.vercel.app`) |
| --- | --- |
| **Context Selection** | Takes **Top 3** retrieved chunks; for `parent-child`, **deduplicates and injects their full `parentText`** instead of small child chunks (badge: *"Using parent chunks for fuller context."*) |
| **System Prompt Template** | Editable template instructing the LLM to answer **only** from retrieved context and say it doesn't know if missing |
| **User Prompt Template** | Editable template seeded with the active query |
| **Model Config Controls** | `temperature` (default `0.3`), `maxTokens` (default `1000`) |
| **Pipeline Checklist** | 3 live status steps: *Got N matching chunk(s)* → *Built the prompt* → *Ready / Writing / Answer ready* |
| **LLM Execution (original site)** | Uses Next.js `/api/chat` backend calling Groq (`openai/gpt-oss-20b`) with Mistral (`ministral-14b-latest`) fallback. **Our `course_repo/` is strictly backend-free**, so see **Question #2** below for how we should handle generation! |

---

## 2. Official Study Material & Verified Source Links

Every link below was verified live (`HTTP 200`):

### LangChain Docs (Python)
| Subtopic | Official Link |
| --- | --- |
| Text Splitters Overview | https://docs.langchain.com/oss/python/integrations/splitters |
| `RecursiveCharacterTextSplitter` | https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter |
| `CharacterTextSplitter` | https://docs.langchain.com/oss/python/integrations/splitters/character_text_splitter |
| Embedding Models Overview | https://docs.langchain.com/oss/python/integrations/embeddings |
| Vector Stores Overview | https://docs.langchain.com/oss/python/integrations/vectorstores |
| Chroma Vector Store | https://docs.langchain.com/oss/python/integrations/vectorstores/chroma |
| Semantic Search & Knowledge Base | https://docs.langchain.com/oss/python/langchain/knowledge-base |
| Retrieval Guide | https://docs.langchain.com/oss/python/deepagents/retrieval |
| RAG Guide | https://docs.langchain.com/oss/python/deepagents/rag |

### LangGraph Docs & Examples
| Subtopic | Official Link |
| --- | --- |
| Agentic RAG Tutorial | https://docs.langchain.com/oss/python/langgraph/agentic-rag |
| Official LangGraph RAG Notebooks (CRAG, Adaptive RAG, Self-RAG) | https://github.com/langchain-ai/langgraph/tree/main/examples/rag |

### Browser Embeddings & Reference
| Resource | Official Link |
| --- | --- |
| Transformers.js (in-browser embeddings) | https://huggingface.co/docs/transformers.js/index |
| Original RAG-Play Reference (MIT) | https://github.com/Kain-90/RAG-Play |

---

## 3. Proposed Course Structure Inside `Generative AI` (Merged into Module 4)

Extend existing **`genaiModule04`** (`course_repo/src/data/courses/genai/04_rag_pipeline.ts`) by preserving its 2 existing concept lessons (4.1 & 4.2) and adding the **4 interactive RAG Playground subtopic lessons** (4.3–4.6) directly inside Module 4:

- **Module 4 — RAG Implementation** (`id: 'genai-m4-rag'`, existing module)
  - *Existing* **Lesson 4.1 — Indexing vs. Retrieval Flow** (`genai-m4-l1-rag-flow`, keeps diagram)
  - *Existing* **Lesson 4.2 — Retriever Strategies (Similarity vs. MMR)** (`genai-m4-l2-retrievers`, keeps diagram)
  - *New* **Lesson 4.3 — Text Splitting Playground** (`genai-m4-l3-text-splitting`, **replaces pan diagram**)
    - Subtopics covered: Fixed Character, Recursive Character, Parent-Child, Chunk Size & Overlap, Custom Separators (`¶¶`, `¶`, `␣`, `Every char`, `\n`, `\t`)
    - Official doc links: Text Splitters, `CharacterTextSplitter`, `RecursiveCharacterTextSplitter`
    - Copy-only Python snippet: `langchain_text_splitters` + `ParentDocumentRetriever`
  - *New* **Lesson 4.4 — Vector Embedding Playground** (`genai-m4-l4-embeddings`, **replaces pan diagram**)
    - Subtopics covered: Dense Embeddings, Hybrid Engine (instant local TF-IDF + optional `Snowflake/snowflake-arctic-embed-xs` Web Worker), Stale Vector Detection, UMAP 2D projection (`umap-js`)
    - Official doc links: Embeddings overview, Transformers.js, Vector Stores
    - Copy-only Python snippet: `OpenAIEmbeddings` / `HuggingFaceEmbeddings` + Chroma upsert
  - *New* **Lesson 4.5 — Semantic Search Playground** (`genai-m4-l5-semantic-search`, **replaces pan diagram**)
    - Subtopics covered: Query Embedding, Cosine Similarity, Top-K Retrieval (`Top 10` matches, `Top 5` dashed plot links), Interactive Chunk Spotlight
    - Official doc links: Knowledge Base & Semantic Search, Chroma, Retrieval Guide
    - Copy-only Python snippet: `similarity_search_with_score` + MMR retriever
  - *New* **Lesson 4.6 — Context Generation Playground** (`genai-m4-l6-context-generation`, **replaces pan diagram**)
    - Subtopics covered: Top-3 Context Packing, Parent-Child Deduplication, System/User Grounding Prompt Templates, `temperature` & `max_tokens`, Hallucination Guardrails, Copy Prompt & Python LCEL export, Bridge to Agentic RAG (LangGraph)
    - Official doc links: RAG Guide, LangGraph Agentic RAG, LangGraph RAG Notebooks
    - Copy-only Python snippet: Complete LCEL RAG chain + LangGraph Agentic RAG snippet

> **Design Note:** Each lesson 4.3–4.6 opens the shared **`RagPlaygroundStage`** directly on its corresponding tab (`text-splitting`, `embedding`, `semantic-search`, `generation`) — AND users can also switch freely between the 4 tabs inside the playground with **shared live state** (split chunks flow into embeddings → semantic search → context generation!).

---

## 4. Technical Architecture (Fits `course_repo/AGENTS.md`)

1. **Data Types (`src/types/rag.ts` + optional field on `Lesson` in `src/types/course.ts`)**
   - Add `ragPlayground?: RagPlaygroundStageData` and `docLinks?: { label: string; url: string; source: 'LangChain' | 'LangGraph' | 'Transformers.js' | 'Reference' }[]` on `Lesson`.
   - When `lesson.ragPlayground` is set, `App.tsx` renders `<RagPlaygroundStage />` instead of `<InteractiveDiagramPane />` (no pan/zoom SVG illustration!).
2. **Shared State Hook (`src/hooks/useRagPlayground.ts`)**
   - React state + context (no extra Zustand dependency needed) holding:
     - `sourceText`, `strategy`, `chunkSize`, `overlap`, `parentChunkSize`
     - `fixedSeparator`, `recursiveSeparators`
     - `chunks` (with `startIndex`, `endIndex`, `overlapText`, `parentId`, `parentText`)
     - `embeddingVectors`, `embeddingTexts` (for stale-vector detection), `embeddingStatus`
     - `query`, `similarities`, `topK`
     - `systemPrompt`, `userPrompt`, `temperature`, `maxTokens`
3. **Pure Client-Side Algorithms (`src/utils/rag/`)**
   - `separators.ts`: escape parsing (`\n`, `\t`, `\\`), visible tokens (`¶`, `⇥`, `␣`, `Every char`).
   - `splitText.ts`: lossless TypeScript implementation of **Fixed Character**, **Recursive Character**, and **Parent-Child** splitting with exact `startIndex`/`endIndex`/overlap tracking — zero backend, zero heavy bundle bloat.
   - `similarity.ts`: `cosineSimilarity()` + ranked Top-K sorting + parent-chunk deduplication.
   - `projection2d.ts`: lightweight 2D projection (PCA or `umap-js` — see Question #3 below!).
   - `embedder.ts`: embedding adapter supporting instant lightweight local vectors AND/OR real in-browser `@huggingface/transformers` Web Worker (see Question #1 below!).
4. **UI Components (`src/components/rag/`)**
   - `RagPlaygroundStage.tsx` (replaces `InteractiveDiagramPane`, has the 4 step tabs + shared live state + mobile-first responsive layout)
   - `TextSplittingView.tsx` (strategy selector, size/overlap/parent-size sliders & inputs, separator manager, editable source ↔ color-coded chunks with hover sync, parent-group containers)
   - `EmbeddingView.tsx` (model selector, progress panel, stale-vector warning, chunk vector cards, 2D SVG scatter plot)
   - `SemanticSearchView.tsx` (query input with debounce, Top-10 ranked match cards, 2D scatter plot with Top-5 dashed similarity links, click cross-highlighting)
   - `ContextGenerationView.tsx` (Top-3 context chips with parent-child dedup badge, editable system/user prompts, temperature & max_tokens controls, 3-step checklist, copy-ready prompt & Python LCEL snippet)
   - `DocLinksBar.tsx` (clean pill strip of verified **LangChain / LangGraph / Transformers.js** docs links rendered inside `LessonPanel` or directly beneath the stage!)
5. **Visual Theme Alignment (`course_repo/AGENTS.md`)**
   - Warm parchment surface (`#f3f0e9` light / `#141311` dark), tactile `1.5px solid var(--ink)` + `var(--pop-shadow-sm)` buttons.
   - WSQ warm charcoal code blocks (`--code-bg`, `--code-header-bg`, `--code-line`, `--tok-*`, `JetBrains Mono` 13px) for all Python snippets, vector previews, and assembled prompts.
   - Role A coral (`#e8714f`), Role B teal (`#2e9387`), Role C amber (`#e0a030`) semantic highlights for chunks, query points, and links.
   - No `dangerouslySetInnerHTML`. Full mobile responsiveness (`minmax(0, 1fr)`, `min-width: 0`, compact touch controls).

---

## 5. Phased Implementation Plan

| Phase | Scope | Key Files | Verification |
| --- | --- | --- | --- |
| **Phase 0: Plan & Confirm** | Review this `plan.md`, answer open questions below, lock scope & dependencies. | `course_repo/plan.md` | User approval |
| **Phase 1: Types, Data & Study Material** | Install `umap-js` & `@huggingface/transformers`, add `ragPlayground` & `docLinks` types, extend `04_rag_pipeline.ts` with Lessons 4.3–4.6 (analogies, takeaways, Python code, comparison tables, quizzes, verified LangChain/LangGraph doc links), add `DocLinksBar` in `LessonPanel`. | `package.json`, `src/types/rag.ts`, `src/types/course.ts`, `src/data/courses/genai/04_rag_pipeline.ts`, `src/components/DocLinksBar.tsx`, `src/components/LessonPanel.tsx` | `npm run build` + verify sidebar, overview, quizzes & doc links render |
| **Phase 2: Interactive Text Splitting Playground** | Implement `separators.ts`, `splitText.ts`, `useRagPlayground.ts`, `RagPlaygroundStage.tsx`, and `TextSplittingView.tsx` (all 3 strategies, custom separators, live chunk stats, color-coded source ↔ chunk cross-highlighting, parent-child groups). Wire `App.tsx` to replace `InteractiveDiagramPane` when `lesson.ragPlayground` is set. | `src/utils/rag/separators.ts`, `src/utils/rag/splitText.ts`, `src/hooks/useRagPlayground.ts`, `src/components/rag/RagPlaygroundStage.tsx`, `src/components/rag/TextSplittingView.tsx`, `src/App.tsx`, `src/styles/global.css` | `npm run build` + verify all 3 splitting strategies, overlap & custom separators on desktop & mobile |
| **Phase 3: Embeddings & 2D Visualization** | Implement embedding engine (`embedder.ts` + worker if chosen), `projection2d.ts`, `EmbeddingView.tsx`, and interactive zero-dependency SVG 2D scatter plot with zoom-free responsive bounds & click highlighting. | `src/utils/rag/embedder.ts`, `src/utils/rag/projection2d.ts`, `src/components/rag/Scatter2D.tsx`, `src/components/rag/EmbeddingView.tsx` | `npm run build` + verify stale-vector detection, progress UI, vector preview & plot click sync |
| **Phase 4: Semantic Search & Context Generation** | Implement `similarity.ts`, `SemanticSearchView.tsx` (debounced query, cosine scores, Top-10 cards, Top-5 dashed SVG links on 2D plot), and `ContextGenerationView.tsx` (Top-3 / parent-dedup context, editable system/user prompts, temperature/max_tokens, 3-step checklist, copy-only prompt & LCEL Python export). | `src/utils/rag/similarity.ts`, `src/components/rag/SemanticSearchView.tsx`, `src/components/rag/ContextGenerationView.tsx` | `npm run build` + test full end-to-end flow: Split → Embed → Search → Generate |
| **Phase 5: Polish, Mobile Audit & PR** | Mobile layout check (`<= 820px`, `<= 640px`, `<= 400px`), dark-mode contrast check, accessibility (`aria-label`, keyboard navigation on chips/points), update `course_repo/AGENTS.md` / `README.md` if needed, PR to `main`. | `src/styles/global.css`, docs | `npm run build` + final review |

---

## 6. Locked-In Decisions

1. **Embedding Engine:** Hybrid — instant local TF-IDF vectors by default + optional lazy-loaded `Snowflake/snowflake-arctic-embed-xs` Web Worker (`@huggingface/transformers`).
2. **Context Generation:** Strictly 100% backend-free — live prompt builder, Top-3 / parent-child context inspector, `temperature` & `max_tokens` sliders, **Copy Prompt**, and **Copy Python LCEL Script**.
3. **2D Vector Projection:** Install `umap-js` (matching `ragplay.vercel.app`'s exact UMAP parameters).
4. **Course Placement:** Merged into existing **Module 4 (`RAG Implementation`)** as Lessons 4.3–4.6 (preserving Lessons 4.1 & 4.2).
5. **Sample Documents:** Sample picker with **3 presets**: *DevOps SRE Runbook*, *API Auth Docs*, and *RAG Overview*.
6. **Scope:** Phases 1–4 focus strictly on the **4 `ragplay.vercel.app` tabs** first; advanced topics (`MarkdownHeaderTextSplitter`, Hybrid Search/Rerank, LangGraph CRAG/Self-RAG) come in Phase 5+.
