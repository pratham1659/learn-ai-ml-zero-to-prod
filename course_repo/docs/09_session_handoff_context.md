# Session Handoff Context (2026-12-22)

Snapshot for resuming work cleanly in a new session or on another machine.

## Current Git State
- **Branch:** `main` (repo renamed to **`pratham1659/learn-ai-ml-zero-to-prod`**, protected with `CI / Build & Typecheck`)
- **Uncommitted local changes:** Added Option A GitHub notebook links (`notebookPath` / `notebookPaths` + `src/utils/notebookLinks.ts`) across **51 lessons** rendering **Open in Colab**, **View Notebook**, and **Download `.ipynb`** buttons cleanly without duplicating files into Vercel or displaying raw paths.
- **Merged PRs:**
  - [PR #11](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/11) (`a6cae2c`) — Visual blog reader, 190 pages, 20 widgets, Tracks `5, 10, 12, 14` live.
  - [PR #12](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/12) (`7ea72c1`) — Tracks `1, 3, 4, 15` live, 6 DSA widgets (`26` total), 170 LeetCode links, `plannedSyllabus.ts` empty.
  - [PR #13](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/13) (`7a54f22`) — Track 1 `Time Complexity` (Part 1 + Part 2, 14 pages, 3 widgets → **29 total widgets**).
  - [PR #14](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/14) (`0fa905a`) — Track 6 `Math for AI/ML` complete (all 6/6 *Seeing Theory* chapters, 22 pages, 12 widgets → **41 total widgets**).
  - [PR #15](https://github.com/pratham1659/DSA-In-Python-GenAI/pull/15) (`e173a27`) — Track 1 expanded to 14 Beginner-to-Pro modules / 57 lessons, tabbed `codeExamples[]`, 4 widgets (`45` total).
- **Uncommitted local changes (Track 6 Stats + Track 7 Data Science + Track 8 ML Complete):**
  - Moved **Descriptive Statistics** (6p + `BoxplotOutlierWidget`) into **Track 6 (`Math for AI/ML`)** (`order: 7`, 7 modules / 28 pages).
  - Track 7 (`Data Science`) → **Live**: **NumPy** (5p + `NumpyBroadcastWidget`) + **Data Viz** (6p) + **Pandas** (4p) = **15 pages**.
  - Track 8 (`Machine Learning`) → **Live** (**14 / 15 tracks live!**): **Foundations & EDA** (5p) + **Supervised Algorithms & Serving** (5p + `GradientDescentWidget`) = **10 pages** (**48 total widgets** app-wide).

## All 15 Tracks Status
| Track | Title | Status |
| --- | --- | --- |
| 1 | Python & DSA | **Live** *(14 modules: Python Core, Collections, Time Complexity, Sorting, 17 DSA Patterns, OOP + 4-file Movie project, Exceptions/Files/Threads/Interviews, Async & Git)* |
| 2 | SQL & Databases | **Live** *(37 WSQ lessons)* |
| 3 | FastAPI | **Live** *(4 pages + official docs)* |
| 4 | Cloud & Containers | **Live** *(4 pages + official docs)* |
| 5 | System Design | **Live** *(Production GenAI + Interview Rounds + Scale & Arch)* |
| 6 | Math for AI/ML | **Live** *(All 6/6 Seeing Theory chapters + Descriptive Statistics — 7 modules, 28 pages)* |
| 7 | Data Science | **Live** *(NumPy 5p + Data Viz 6p + Pandas 4p = 15 pages)* |
| 8 | Machine Learning | **Live** *(Foundations 5p + Algorithms & Serving 5p + Gradient Descent widget = 10 pages)* |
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
- `Time Complexity- Part1.pdf` — **16/16** pages (**46/46** sections) + `BigOGrowth` & `RecursionTree` widgets *(merged PR #13)*
- `Time Complexity Part 2 - Constraints.pdf` — **19/19** pages (**13/13** sections) + `ConstraintPicker` widget *(merged PR #13)*

## Locked UX & Pedagogical Rules
- **Visual-first blog style:** clickable SVG flow diagrams + interactive widgets/graphs + tables + checklists; code is optional (`code?`) and shown only for formulas/schemas/coding examples.
- **No chapter-number prefixes or internal note references** in UI/sidebar titles, course descriptions, callouts, or captions — never cite raw notebook/PDF filenames; write natural learner-facing explanations of what the topic offers.
- **Blog spacing:** `.lesson-main.is-blog-wide` has `padding-left: calc(28px + 1cm)` (sidebar open) and `calc(48px + 2cm)` (sidebar collapsed); `.blog-layout` has `gap: calc(36px + 1cm)` for `"On this page"` TOC spacing; `.module-card__lessons` is capped at `max-height: 168px` with thin scrollbar.
- **Theme & code blocks:** warm parchment palette (`#f3f0e9` light / `#141311` dark), `Newsreader` + `Inter` + `JetBrains Mono`, WSQ charcoal code blocks with `highlightPython.ts` / `highlightSql.ts`.
- **Always keep this file & `course_repo/AGENTS.md` updated** after every feature batch or PR.
- **Root `AGENTS.md`:** everyday analogy first, strictly technical/DevOps scenarios (no medical examples), short Pydantic v2 `BaseModel` patterns.

## Next Session Pickup Checklist
1. **Build remaining 3 Coming-Soon Tracks:** Track 7 (`Data Science` from `02_DataScience/`), Track 8 (`Machine Learning` from `03_MachineLearning/`), Track 9 (`Deep Learning`).
2. Keep `LandingHero.tsx`, this file, and `course_repo/AGENTS.md` updated as each track flips live.
