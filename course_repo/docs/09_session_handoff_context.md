# Session Handoff Context (2026-12-22)

Snapshot for resuming work cleanly in a new session or on another machine.

## Current Git State
- **Branch:** `main` (at merge commit `7ea72c1`, **PR #12 merged**)
- **Last merged PRs:**
  - [PR #11](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/11) (`a6cae2c`) — Visual blog reader, 190 pages, 20 widgets, Tracks `5, 10, 12, 14` live, live planned syllabus cleared.
  - [PR #12](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/12) (`7ea72c1`) — Tracks `1 (Python & DSA), 3 (FastAPI), 4 (Cloud & Containers), 15 (FDE 6-Week Roadmap)` live, 6 DSA widgets (`26` total), 170 LeetCode links, `practiceLinks` card grid, `plannedSyllabus.ts` empty (`{}`).
- **Uncommitted local changes (build verified: `npm run build` passed in 1.58s — commit/PR next):**
  - **Track 1 (`Python & DSA`) → `01. Time Complexity`:** `src/data/courses/python_dsa/time_complexity.ts` (14 visual blog pages covering ALL of `Time Complexity- Part1.pdf` + `Time Complexity Part 2 - Constraints.pdf`, Python snippets; existing modules shifted `02`–`09` with IDs intact).
  - **3 New Interactive Complexity Widgets:** `BigOGrowthWidget.tsx`, `RecursionTreeWidget.tsx`, `ConstraintPickerWidget.tsx` (now **29** interactive widgets total in `src/components/blog/widgets/`).
  - **Updated docs:** `docs/07_content_backlog_and_roadmap.md`, `docs/09_session_handoff_context.md`, `course_repo/AGENTS.md`.

## All 15 Tracks Status
| Track | Title | Status |
| --- | --- | --- |
| 1 | Python & DSA | **Live** *(Time Complexity + 17 DSA patterns, 170 LeetCode links, Async & Git)* |
| 2 | SQL & Databases | **Live** *(37 WSQ lessons)* |
| 3 | FastAPI | **Live** *(4 pages + official docs)* |
| 4 | Cloud & Containers | **Live** *(4 pages + official docs)* |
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
| 15 | Forward Deployed Engineer (`Final`) | **Live** *(6-Week Capstone Roadmap + 27 clickable links)* |

## Verified Source PDFs (`temp/`, gitignored)
- `GenAI_Interview_Handbook_COMPLETE_110.pdf` — **111/111** pages (`Q001–Q110` + Playbook) · **3/3** arXiv URLs
- `AI Guardrails.pdf` — **5/5** pages + interactive 4-layer pipeline simulator
- `AI Engineer Interview Starter Pack - 20 Real Questions (FREE) - ai.learnvora.pdf` — **20/20** Qs + **8/8** design rounds + Groundedness, OOM & INT8 widgets
- `DSA Pattern Recognistion sheet2.pdf` — **17/17** patterns · **164/164** unique LeetCode URLs (**170/170** slots)
- `AI Engineer Roadmap - 6 Weeks 2026 - Decoding Parinda.pdf` — **6/6** weeks + overview · **27/27** clickable URLs
- `Time Complexity- Part1.pdf` — **16/16** pages (**46/46** sections) + `BigOGrowth` & `RecursionTree` widgets *(uncommitted)*
- `Time Complexity Part 2 - Constraints.pdf` — **19/19** pages (**13/13** sections) + `ConstraintPicker` widget *(uncommitted)*

## Locked UX & Pedagogical Rules
- **Visual-first blog style:** clickable SVG flow diagrams + interactive widgets/graphs + tables + checklists; code is optional (`code?`) and shown only for formulas/schemas/coding examples.
- **No chapter-number prefixes** in UI/sidebar titles — group naturally under topic names.
- **Blog spacing:** `.lesson-main.is-blog-wide` has `padding-left: calc(28px + 1cm)` (sidebar open) and `calc(48px + 2cm)` (sidebar collapsed); `.blog-layout` has `gap: calc(36px + 1cm)` for `"On this page"` TOC spacing; `.module-card__lessons` is capped at `max-height: 168px` with thin scrollbar.
- **Theme & code blocks:** warm parchment palette (`#f3f0e9` light / `#141311` dark), `Newsreader` + `Inter` + `JetBrains Mono`, WSQ charcoal code blocks with `highlightPython.ts` / `highlightSql.ts`.
- **Always keep this file & `course_repo/AGENTS.md` updated** after every feature batch or PR.
- **Root `AGENTS.md`:** everyday analogy first, strictly technical/DevOps scenarios (no medical examples), short Pydantic v2 `BaseModel` patterns.

## Next Session Pickup Checklist
1. **Commit / PR & merge** uncommitted Track 1 `01. Time Complexity` (14 pages: Part 1 + Part 2 + 3 widgets + updated docs).
2. **Build remaining 4 Coming-Soon Tracks:** Track 6 (`Math for AI/ML`), Track 7 (`Data Science` from `02_DataScience/`), Track 8 (`Machine Learning` from `03_MachineLearning/`), Track 9 (`Deep Learning`).
3. **Optional:** add Mon–Sun daily schedules inside Track 15 (`fde/index.ts`), or implement Cloudflare Live Presence ([05_live_presence_plan.md](./05_live_presence_plan.md)).
