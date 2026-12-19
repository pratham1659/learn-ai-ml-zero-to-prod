# SQL & Databases — Animation & Query-Run UX Spec

Architecture for the interactive **watch SQL run** experience in `course_repo/`.

## 1. Three-Pane Synchronized Workbench

Each SQL step synchronizes **three visual views** to the same `stepIndex`:

```text
┌─────────────────────────┐    ┌──────────────────────────┐
│  1. DATABASE TABLES     │    │  2. QUERY RESULT TABLE   │
│  [services] [teams]     │───▶│  rows pop in / flash /   │
│  rows scan, dim, match  │    │  show NULL hatch or bars │
│  PK ↔ FK dashed cables  │    └────────────┬─────────────┘
└─────────────────────────┘                 │
             ▲                              ▼
             │               ┌────────────────────────────┐
┌────────────┴────────────┐  │  3. LIVE APP PREVIEW       │
│  SQL QUERY PANEL        │  │  compact UI card (e.g.     │
│  active clause line lit │  │  Service Status Board or   │
│  with --code-hl bar     │  │  API JSON response)        │
└─────────────────────────┘  └────────────────────────────┘
```

## 2. Step-by-Step Query Execution Semantics

Rather than executing arbitrary raw SQL against a server (keeping `course_repo/` 100% static & backend-free on Vercel), every lesson defines an ordered `steps[]` array representing the **true SQL logical execution order**:

1. `FROM` / `JOIN` — source tables appear; PK ↔ FK dashed cables animate between matching rows.
2. `WHERE` — non-matching rows dim or shake briefly; passing rows light up in Role A/C.
3. `GROUP BY` / `HAVING` — rows cluster with matching tint; aggregate bars grow horizontally.
4. `SELECT` — projected columns highlight; computed/renamed columns flash amber (`rr-flash`).
5. `WINDOW` — partition bands frame rows; `LAG`/`LEAD`/`RANK` arrows connect neighbors.
6. `ORDER BY` / `LIMIT` — result rows reorder and extra rows fade out.
7. **Result → App View** — the miniature UI card renders the exact final rows so learners see end-to-end impact.

## 3. Core CSS Animation Vocabulary

| Animation | Visual Effect | SQL Use Case |
| --- | --- | --- |
| `rr-flash` | Inset amber box-shadow flash (`0%–35%`), fading cleanly | Newly matched, updated, or emitted result row |
| `lk-flow` | Marching dashed SVG stroke (`stroke-dashoffset: -10px`) | Active PK ↔ FK connector cable during `JOIN` |
| `pop-in` | Scale `0.4 → 1.0` + opacity fade | New row inserted or returned into result table |
| `fill-in` | Diagonal hatched `NULL` pattern dissolving to real value | `LEFT JOIN` unmatched `NULL`, `COALESCE`, `UPDATE` |
| `visit-a` / `visit-b` | Brief amber wash sweeping over scanned row | Sequential scan vs. B-Tree index seek |
| `bar-grow` | `transform: scaleX(0 → 1)` from left origin | Inline aggregate bars (`COUNT`, `SUM`, `AVG`) |
| `gh-shake` / `row-tug` | Short horizontal micro-shake | Constraint error, blocked `DELETE`, or filtered row |

> All animations must respect `@media (prefers-reduced-motion: reduce)` by disabling looping strokes and shortening transitions to instant state changes.

## 4. Playback & Keyboard Controls

- **Controls**: `Prev` · `Play / Pause` · `Next` · `Replay` · clickable step dots.
- **Shortcuts**: `←` previous step, `→` next step, `Space` play/pause/replay.
- **Active SQL Line Sync**: clicking any step highlights the corresponding line range(s) in the SQL panel with `--code-hl` and a crisp terracotta left accent border (`border-left: 3px solid var(--accent)`).
- **Copy-Only Standard** (per `course_repo/AGENTS.md`): SQL blocks include a proper **Copy filename** pill (`.sql`) and **Copy** button; no backend database or in-browser server runner is required.
