# Session Handoff Context (2026-12-22)

Snapshot for resuming work cleanly in a new session or on another machine.

## Current Git State
- **Branch:** `main` (at merge commit `a6cae2c`, **PR #11 merged**)
- **Last merged PR:** [PR #11](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/11) — Visual blog reader, **190** visual pages, **20** interactive widgets, Tracks `5, 10, 12, 14` live, live planned subtopics cleared.
- **Uncommitted local changes (build verified: `npm run build` passed in 1.55s — commit/PR before switching devices):**
  - **Track 1 (`Python & DSA`) → Live:** `src/data/courses/python_dsa/` (`phase1.ts`, `phase2.ts`, `phase3.ts`, `index.ts`) — 8 topic modules, 20 visual pages, **164 unique / 170 total clickable LeetCode links**, official Python & Git docs pills.
  - **6 New Interactive DSA Widgets:** `SlidingWindowWidget`, `TwoPointersWidget`, `PrefixSumWidget`, `BinarySearchWidget`, `MonotonicStackWidget`, `BfsDfsWidget` (total **26** interactive widgets in `src/components/blog/widgets/`).
  - **New `practiceLinks` grid:** added to `src/types/blog.ts`, `src/components/blog/BlogLessonView.tsx`, and `src/styles/global.css`.
  - **Track 3 (`FastAPI`) → Live:** `src/data/courses/fastapi/index.ts` (4 visual pages + official docs).
  - **Track 4 (`Cloud & Containers`) → Live:** `src/data/courses/cloud_containers/index.ts` (4 visual pages + official docs).
  - **Track 15 (`Forward Deployed Engineer`, `Final` gold badge) → Live:** `src/data/courses/fde/index.ts` (7 pages covering all 6 weeks + **all 27/27 clickable URLs** from `AI Engineer Roadmap - 6 Weeks 2026`).
  - **Cleared `src/data/courses/plannedSyllabus.ts`:** empty (`{}`) — zero stale roadmap boxes anywhere.
  - **Updated docs:** `course_repo/docs/07_content_backlog_and_roadmap.md`, `course_repo/docs/README.md`, `course_repo/AGENTS.md`.

## All 15 Tracks Status
| Track | Title | Status |
| --- | --- | --- |
| 1 | Python & DSA | **Live** *(uncommitted)* |
| 2 | SQL & Databases | **Live** *(37 WSQ lessons)* |
| 3 | FastAPI | **Live** *(uncommitted)* |
| 4 | Cloud & Containers | **Live** *(uncommitted)* |
| 5 | System Design | **Live** *(Production GenAI + Interview Rounds + Scale & Arch)* |
| 6 | Math for AI/ML | Coming Soon |
| 7 | Data Science | Coming Soon *(notebooks in `02_DataScience/`)* |
| 8 | Machine Learning | Coming Soon *(notebooks in `03_MachineLearning/`)* |
| 9 | Deep Learning | Coming Soon |
| 10 | Prompt Engineering | **Live** |
| 11 | Generative AI | **Live** *(blog notes + TransformerStage + Tiktokenizer + RAG Playground)* |
| 12 | Fine-Tuning & Serving | **Live** |
| 13 | Agentic AI | **Live** *(blog notes + LangGraph interactive track)* |
| 14 | MLOps & LLMOps | **Live** *(Evals + Guardrails + Rollouts + Safety)* |
| 15 | Forward Deployed Engineer (`Final`) | **Live** *(uncommitted — 6-Week Capstone Roadmap)* |

## Verified Source PDFs (`temp/`, gitignored)
- `GenAI_Interview_Handbook_COMPLETE_110.pdf` — **111/111** pages (`Q001–Q110` + Playbook) · **3/3** arXiv URLs
- `AI Guardrails.pdf` — **5/5** pages + interactive 4-layer pipeline simulator
- `AI Engineer Interview Starter Pack - 20 Real Questions (FREE) - ai.learnvora.pdf` — **20/20** Qs + **8/8** design rounds + Groundedness, OOM & INT8 widgets
- `DSA Pattern Recognistion sheet2.pdf` — **17/17** patterns · **164/164** unique LeetCode URLs (**170/170** slots)
- `AI Engineer Roadmap - 6 Weeks 2026 - Decoding Parinda.pdf` — **6/6** weeks + overview · **27/27** clickable URLs

## Locked UX & Pedagogical Rules
- **Visual-first blog style:** clickable SVG flow diagrams + interactive widgets/graphs + tables + checklists; code is optional (`code?`) and shown only for formulas/schemas/coding interview exercises.
- **No chapter-number prefixes** in UI/sidebar titles — group naturally under topic names.
- **Blog spacing:** `.lesson-main.is-blog-wide` has `padding-left: calc(28px + 1cm)` (sidebar open) and `calc(48px + 2cm)` (sidebar collapsed); `.blog-layout` has `gap: calc(36px + 1cm)` for `"On this page"` TOC spacing; `.module-card__lessons` is capped at `max-height: 168px` with thin scrollbar.
- **Theme & code blocks:** warm parchment palette (`#f3f0e9` light / `#141311` dark), `Newsreader` + `Inter` + `JetBrains Mono`, WSQ charcoal code blocks with `highlightPython.ts` / `highlightSql.ts`.
- **Root `AGENTS.md`:** everyday analogy first, strictly technical/DevOps scenarios (no medical examples), short Pydantic v2 `BaseModel` patterns.

## Next Session Pickup Checklist
1. **Commit / PR & merge** the uncommitted Tracks 1, 3, 4, 15 + 6 DSA widgets + `practiceLinks` + updated docs (`cd course_repo && npm run build` already green).
2. **Optional next builds:**
   - **Track 6** (`Math for AI/ML`), **Track 7** (`Data Science` from `02_DataScience/`), **Track 8** (`Machine Learning` from `03_MachineLearning/`), **Track 9** (`Deep Learning`).
   - Add **Mon–Sun daily schedules** inside Track 15 (`fde/index.ts`) if desired.
   - Implement **Cloudflare Live Presence** ([05_live_presence_plan.md](./05_live_presence_plan.md)) when ready.
