# Learn AI/ML Course Webapp (`course_repo/`) Guidelines

## Code Block & Terminal Color Standard (Mandatory)

All code blocks (Python **and** SQL) and terminal displays in this webapp **MUST** use the **WSQ warm charcoal** surface tokens (`src/styles/tokens.css`) paired with lossless zero-dependency tokenizers (`src/utils/highlightPython.ts` and `src/utils/highlightSql.ts`). Never render raw unhighlighted code blocks or use `dangerouslySetInnerHTML`.

| Token / Element | Light Theme | Dark Theme | CSS Variable / Class |
| --- | --- | --- | --- |
| Code background | `#24221f` | `#0f0e0d` | `--code-bg` (`.code-wrap`, `.code-pre`) |
| Header bar background | `#1d1b18` | `#161513` | `--code-header-bg` (`.code-header`) |
| Border / divider | `#2f2c28` | `#1b1a18` | `--code-line` |
| Active SQL line highlight | `#4a2a24` | `#3a1f1a` | `--code-hl` (`.sql-line.is-active`) |
| Default text / identifiers / brackets | `#ebe5d9` | `#ebe5d9` | `--code-ink` (`.tok-variable`, `.tok-bracket`) |
| Keywords (`CREATE`, `TABLE`, `PRIMARY KEY`, `SELECT`, `FROM`, `WHERE`, `def`, `class`, `import`) | `#f39a7d` | `#f39a7d` | `.tok-keyword-ctrl`, `.tok-keyword-def` |
| Types (`INT`, `TEXT`, `NUMERIC`, `BaseModel`, `str`, `int`) | `#7eb6e6` | `#7eb6e6` | `.tok-type` |
| Functions & decorators (`COUNT`, `SUM`, `@tool`) | `#f0c26a` | `#f0c26a` | `.tok-function`, `.tok-decorator` |
| Strings (`'...'`, `"..."`) | `#9bd4a8` | `#9bd4a8` | `.tok-string` |
| Numbers | `#f0c26a` | `#f0c26a` | `.tok-number` |
| Comments (italic) | `#8d877b` | `#8d877b` | `.tok-comment` |
| Punctuation | `#cbc5b9` | `#cbc5b9` | `.tok-punct` |

- **Code font stack**: `'JetBrains Mono', 'Menlo', 'SF Mono', ui-monospace, SFMono-Regular, Monaco, monospace` at `13px`, `line-height: 1.58`, `font-weight: 400`, ligatures disabled (`liga 0`, `calt 0`).
- **Heading / UI font stack**: `Newsreader` editorial serif headings + `Inter` UI + `JetBrains Mono` data/SQL/badges.

## Course & UI Rules

- Keep the warm parchment palette (`#f3f0e9` light / `#141311` dark) with semantic **Role A** (coral `#e8714f`), **Role B** (teal `#2e9387`), and **Role C** (amber `#e0a030`) colors for SQL tables & animations.
- Keep tactile **ink-bordered offset-shadow buttons** (`1.5px solid var(--ink)` + `var(--pop-shadow-sm)`) consistent everywhere, including the SQL stage dock, collapsed pill, and timeline controls. Use **Inter sans** for SQL lesson headings and **Course Overview** (`CourseOverview`) page headings.
- Keep SQL snippets cleanly **multi-line and column-aligned** (`CREATE TABLE` types, `AS` aliases, `AND` clauses, tuples) inside a compact scrollable code view (`.wsq-sql-side .code-pre`, `max-height: 174px`, `overflow: auto`), and highlight executing lines + `Runs as` clause chips live via `analyzeSqlExecution`.
- Keep `course_repo/` 100% backend-free and copy-only (no in-browser code execution or local runners); users copy code/filenames into local files. Progress uses `localStorage` + `BackupDialog` timestamped `.zip` export/import.
- Do not reintroduce `01_` / folder-name prefixes in the UI; use `Track <n>` and clickable breadcrumbs.
- Keep track `15` (`Forward Deployed Engineer`) marked with the gold achievement `Final` badge.
- Maintain all `.gitignore` rules in the **repository root `.gitignore`** only — do not create a nested `course_repo/.gitignore`.
- Verify changes with `npm run build` (`tsc --noEmit && vite build`).

## Installed UI & Animation Skills

Global skills installed in `~/.gemini/config/skills/` for interactive React lessons:

- **`animation-patterns`** (`vibeeval/vibecosystem`) — Use for Framer Motion / `motion` transitions, `AnimatePresence`, staggered reveals, gesture interactions, and smooth step-by-step lesson animations. Respect `prefers-reduced-motion`.
- **`frontend-design`** (`composio-community/awesome-claude-plugins`) — Use for spatial polish, visual hierarchy, and avoiding generic UI patterns. **Theme override:** Always keep this repo's locked warm parchment palette (`#f3f0e9` / `#141311`), `Newsreader` + `Inter` + `JetBrains Mono` font stack, WSQ charcoal code blocks, and tactile ink-bordered offset-shadow buttons — do not introduce unrelated fonts or purple/generic color schemes.

## Planning Docs Index
Start at [`course_repo/docs/README.md`](./docs/README.md) for architecture specs, live presence (`05_`), interview questions (`06_`), and the living 15-track backlog & authoring templates (`07_`).

## Current Project State & Handoff Context (2026-12-21)

Quick snapshot for continuing work after compacting or switching devices.

### Merged on `main` (through PR #10, commit `89dd91d`)
- **Track 2 — SQL & Databases (Live):** Full WSQ blueprint pan/zoom `SqlStage` with 37 lessons across 9 chapters.
- **Track 11 — Generative AI (Live):**
  - **M1 — Illustrated Transformer:** Custom SQL-style pan/zoom `TransformerStage` (`src/components/transformer/TransformerStage.tsx` + `TransformerScenes.tsx`) with 7 animated sub-topics modeled after Jay Alammar's *The Illustrated Transformer* (`https://jalammar.github.io/illustrated-transformer/`) and `Blog`/`Paper` `docLinks` (`src/types/rag.ts`). Markdown notes synced in `../05_GenerativeAI/01_Generative_Intro/03_Transformers_In_Depth.md`.
  - **M2 — Preprocessing + Tiktokenizer Playground:** Client-side BPE playground (`Live Tokenizer`, `Chat Template`, `Compare Encodings`).
  - **M4 — RAG Playground:** Interactive client-side splitting, embedding, search, and context views.
- **Track 13 — Agentic AI (Live):** Interactive LangGraph course (`StateGraph`, routing, reducers, loops, HITL).
- **Planned Live Viewer Presence Note:** `course_repo/docs/05_live_presence_plan.md` documents the deferred **Cloudflare Workers + Durable Objects (WebSocket Hibernation)** architecture (SQLite-backed Free tier: 100k req/day, 13k GB-s/day, zero idle cost) for showing live viewer counts per lesson/site-wide.

### Uncommitted Local Work (Commit/PR Before Switching Devices)
- **Syllabus Roadmap from `../demo.md` (172 subtopics across 19 groups, incl. interview & guardrails topics):**
  - Added `PlannedSectionGroup` / `plannedSyllabus` in `src/types/course.ts` and `src/data/courses/plannedSyllabus.ts`.
  - Replaced Track 10 (`cv-multimodal` / *Computer Vision & Multimodal*) with **Prompt Engineering** (`id: 'prompt-engineering'`, 11 subtopics moved out of `generative-ai` into 3 groups: `Prompting Patterns`, `Format & Control`, `Security, Caching & Testing`).
  - Added `src/components/SyllabusModal.tsx` (using `.modal-backdrop` for fixed centered overlay, search filter, `Esc` to close), wired on `LandingHero.tsx` (`View syllabus` on Coming-Soon cards + roadmap count pill on Live cards) and `CourseOverview.tsx` (below live modules).
  - Styled `.syllabus-*` and `.overview-roadmap*` in `src/styles/global.css`.
  - Added **Interview Questions & Design Rounds Plan** at `course_repo/docs/06_interview_questions_plan.md` mapping all 8 sections (20 real questions + 8 design rounds) from `temp/AI Engineer Interview Starter Pack - 20 Real Questions (FREE) - ai.learnvora.pdf`, proposing an optional `Interview Qs` tab in `LessonPanel.tsx` (`InterviewPrompt` type), and adding 12 missing interview-specific subtopics into `plannedSyllabus.ts`.
  - Verified `npm run build` (`tsc --noEmit && vite build`) passes cleanly.

### Pending Next Steps (Pick Up Here)
1. **Commit / PR** the uncommitted syllabus roadmap changes, `06_interview_questions_plan.md`, `demo.md`, and updated `AGENTS.md` before switching devices.
2. **Add `Interview Qs` tab** (or `Key Takeaways` sub-section) to `LessonPanel.tsx` using `course_repo/docs/06_interview_questions_plan.md`.
3. **Build full interactive lessons track by track** from `plannedSyllabus.ts` (next candidate tracks: **Track 10 — Prompt Engineering**, **Track 11 — Context Engineering / Structured Outputs / Advanced RAG**, **Track 12 — Fine-Tuning & Open-Source LLMs**, **Track 14 — AI Evals / LLMOps / AI Safety**).
4. **Implement Cloudflare Live Presence** later when requested, following `course_repo/docs/05_live_presence_plan.md`.

### Key Gotchas
- Modals **must** use `.modal-backdrop` (not `.backup-backdrop`, which does not exist in `global.css`).
- Keep `DocLinkSource` in `src/types/rag.ts` aligned whenever adding new reference pill categories (`'Blog' | 'Paper' | 'Reference'`, etc.).
- Follow `AGENTS.md` (root) pedagogical rules: everyday analogy first, strictly technical/DevOps scenarios (no medical examples), short Pydantic v2 `BaseModel` + function Python patterns, clean code cells.
