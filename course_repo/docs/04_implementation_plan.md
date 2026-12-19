# SQL & Databases — Implementation Plan (`course_repo/`)

How to integrate the animated SQL course cleanly into `course_repo/` **without breaking** the existing **Generative AI** or **Agentic AI** courses.

## 1. Non-Breaking File Additions

```text
course_repo/src/
├── types/
│   └── sql.ts                      # SqlTable, SqlRow, SqlStep, SqlJoinLink, SqlLesson
├── utils/
│   └── highlightSql.ts             # Lossless zero-dependency SQL tokenizer
├── data/courses/sql/
│   ├── index.ts                    # Exports SQL_MODULES
│   ├── 01_fundamentals.ts
│   ├── 02_filtering.ts
│   ├── 03_mutations.ts
│   ├── 04_joins.ts
│   ├── 05_aggregation.ts
│   ├── 06_ctes.ts
│   ├── 07_windows.ts
│   ├── 08_indexes.ts
│   └── 09_reliability_pgvector.ts
└── components/sql/
    ├── SqlStage.tsx                # 3-pane orchestrator (DB Tables + SQL + Result/App)
    ├── SqlTableCard.tsx            # Role A/B/C table with row animations & NULL hatching
    ├── SqlJoinOverlay.tsx          # SVG curved PK↔FK marching dashed connectors
    ├── SqlQueryPanel.tsx           # Highlighted SQL with active line bar & copy pills
    └── SqlAppPreview.tsx           # Mini live UI card (Service Board / Alert Feed / JSON)
```

## 2. Minimal Edits to Existing Files

- `src/styles/tokens.css`: blend refined warm parchment tokens (`#f3f0e9` / `#141311`), add semantic `--a`/`--b`/`--c` Role variables, and optionally load `Inter Variable` + `JetBrains Mono Variable` (pending user confirmation).
- `src/styles/global.css`: add `.sql-*` layout rules and the 7 keyframes (`rr-flash`, `lk-flow`, `pop-in`, `fill-in`, `visit-a`, `bar-grow`, `gh-shake`) wrapped with `prefers-reduced-motion`.
- `src/types/course.ts`: add optional `sqlLab?: SqlStageData` field on `Lesson` so existing LangGraph/GenAI lessons stay untouched (`DiagramStage` renders for graph lessons; `SqlStage` renders for SQL lessons!).
- `src/App.tsx`: switch the stage component based on `lesson.sqlLab ? <SqlStage ... /> : <DiagramStage ... />` while reusing `TopBar`, `Sidebar`, `StepControls`, `LessonPanel`, `CommandPalette`, `RobotLoader`, `BackupDialog`, and `Footer`.
- `src/data/courses/index.ts`: switch Track 2 (`sql-databases`) from `'coming-soon'` to `'live'` and attach `SQL_MODULES`.

## 3. Verification Checklist

1. `npm run build` (`tsc --noEmit && vite build`) passes cleanly.
2. `highlightSql.ts` round-trip check confirms lossless tokenization on all lesson queries.
3. Existing **Generative AI** (12 lessons) and **Agentic AI** (21 lessons) remain unaffected.
4. All new CSS animations respect light/dark themes and `prefers-reduced-motion`.
5. No prohibited domain terms (`AGENTS.md`) and no nested `course_repo/.gitignore`.
