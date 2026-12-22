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
- **Never mention internal note/file/notebook/PDF references** (e.g., `01_PythonTutorial`, `25_FileHandling.ipynb`, `Time Complexity- Part1.pdf`) in learner-facing course descriptions, lesson titles, captions, callouts, or code notes — write natural explanations of what the course/topic offers.
- Keep track `15` (`Forward Deployed Engineer`) marked with the gold achievement `Final` badge.
- Maintain all `.gitignore` rules in the **repository root `.gitignore`** only — do not create a nested `course_repo/.gitignore`.
- Verify changes with `npm run build` (`tsc --noEmit && vite build`).

## Installed UI & Animation Skills

Global skills installed in `~/.gemini/config/skills/` for interactive React lessons:

- **`animation-patterns`** (`vibeeval/vibecosystem`) — Use for Framer Motion / `motion` transitions, `AnimatePresence`, staggered reveals, gesture interactions, and smooth step-by-step lesson animations. Respect `prefers-reduced-motion`.
- **`frontend-design`** (`composio-community/awesome-claude-plugins`) — Use for spatial polish, visual hierarchy, and avoiding generic UI patterns. **Theme override:** Always keep this repo's locked warm parchment palette (`#f3f0e9` / `#141311`), `Newsreader` + `Inter` + `JetBrains Mono` font stack, WSQ charcoal code blocks, and tactile ink-bordered offset-shadow buttons — do not introduce unrelated fonts or purple/generic color schemes.

## Planning Docs Index
Start at [`course_repo/docs/README.md`](./docs/README.md) for architecture specs, live presence (`05_`), interview questions (`06_`), and the living 15-track backlog & authoring templates (`07_`).

## Current Project State & Handoff Context (2026-12-22)

Full handoff snapshot: [`course_repo/docs/09_session_handoff_context.md`](./docs/09_session_handoff_context.md).

### Merged on `main` (through PR #14, commit `0fa905a`)
- **12 Live Tracks:** Tracks `1, 2, 3, 4, 5, 6, 10, 11, 12, 13, 14, 15` live (incl. Time Complexity Part 1 + Part 2, 17 DSA patterns / 170 LeetCode links, 6-Week FDE Roadmap, all 7 PDFs in `temp/`, and **all 6/6 Seeing Theory chapters** in Track 6 = 22 pages), **41 interactive widgets**, `plannedSyllabus.ts` cleared.
- **`LandingHero.tsx` updated:** 5-node dynamic roadmap preview reflecting **12 / 15 live tracks**.

### Uncommitted Local Work (`01_PythonTutorial` Full Extraction → Track 1)
- Added `codeExamples?: BlogCodeBlock[]` tabbed multi-file/multi-example code viewer in `BlogLessonView.tsx` and **4 new widgets** (`StringSlicing`, `MemoryRefs`, `SortingVisualizer`, `GilConcurrency` → **45 total widgets**).
- Extracted **all 23 notebooks** in `01_PythonTutorial/` into 5 new modules (**23 detailed pages** with full runnable programs, sample inputs, figure diagrams & pitfalls) and ordered Track 1 into **14 Beginner-to-Pro modules**.

### Pending Next Steps (Pick Up Here)
1. Build remaining 3 Coming-Soon Tracks (`7 Data Science`, `8 ML`, `9 Deep Learning`), updating `LandingHero.tsx` as each flips live.

### Key Gotchas
- Modals **must** use `.modal-backdrop` (not `.backup-backdrop`, which does not exist in `global.css`).
- Keep `DocLinkSource` in `src/types/rag.ts` aligned whenever adding new reference pill categories (`'Blog' | 'Paper' | 'Reference'`, etc.).
- Blog layout spacing is tuned in `global.css` (`.lesson-main.is-blog-wide` `1cm`/`2cm` left padding, `.blog-layout` `gap: calc(36px + 1cm)`, `.module-card__lessons` `max-height: 168px` scrollable).
- Always update the `LandingHero.tsx` home-screen roadmap preview (`PREVIEW_NODES` / `PREVIEW_STEPS`) whenever new courses flip live.
- Follow `AGENTS.md` (root) pedagogical rules: everyday analogy first, strictly technical/DevOps scenarios (no medical examples), short Pydantic v2 `BaseModel` + function Python patterns, visual-first without filler code on theory pages.
