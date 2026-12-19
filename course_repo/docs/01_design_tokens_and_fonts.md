# SQL & Databases — Design Tokens & Typography Reference

Original design-system notes synthesized from inspecting the public styling of [well-structured-queries.vercel.app](https://well-structured-queries.vercel.app/), adapted for `course_repo/`.

## 1. Typography Stack

| Role | Font Family | Weights | Usage |
| --- | --- | --- | --- |
| **UI & Headings** | `'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif` | `400–700` | Titles, prose, buttons, table headers |
| **SQL, Data & Badges** | `'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` | `400–700` | SQL lines, row cells, IDs, PK/FK badges |

> **Compatibility note with `course_repo/AGENTS.md`:** Existing Python code blocks currently enforce `'Menlo', 'SF Mono', 'JetBrains Mono'` and VS Code Dark Modern colors (`#1a1a1a`). Before switching global fonts or code block palettes, confirm whether to keep Dark Modern inside Python code blocks and apply the warm SQL colors specifically to the **SQL stage**, or unify both.

## 2. Color Tokens — Light Theme

| Token | Value | Purpose |
| --- | --- | --- |
| `--bg` | `#f3f0e9` | Warm parchment app canvas |
| `--surface` | `#fbfaf6` | Primary elevated card surface |
| `--surface-2` | `#f5f2eb` | Secondary panel / header strip |
| `--surface-3` | `#ece8de` | Subtle recessed tray / hover fill |
| `--line` / `--line-2` | `#e5e0d5` / `#d6d0c3` | Hairline & crisp borders |
| `--ink` / `--ink-2` | `#1f1d1a` / `#47443e` | Primary & body text |
| `--muted` / `--faint` | `#898478` / `#b3ada1` | Captions, inactive labels, dividers |
| `--accent` / `--accent-2` | `#e8714f` / `#d65d3b` | Primary coral-terracotta CTA & active stroke |
| `--accent-soft` | `#fbe3d9` | Active badge / highlight wash |
| `--face` / `--edge` | `#fffdf9` / `#1f1d1a` | Diagram table card face & ink border |
| `--row-idle` | `#f7f4ed` | Unselected database row fill |
| `--grid` / `--grid-major` | `#1f1d1a0e` / `#1f1d1a1a` | Subtle blueprint dot/line stage grid |

## 3. Color Tokens — Dark Theme (`:root[data-theme='dark']`)

| Token | Value | Purpose |
| --- | --- | --- |
| `--bg` | `#141311` | Warm charcoal canvas |
| `--surface` | `#1c1b18` | Card surface |
| `--surface-2` | `#22201d` | Recessed header / toolbar |
| `--surface-3` | `#2a2824` | Hover & secondary tint |
| `--line` / `--line-2` | `#2d2b27` / `#3b3833` | Subtle borders |
| `--ink` / `--ink-2` | `#f1ede5` / `#cbc5b9` | Primary & body ink |
| `--muted` / `--faint` | `#8d877b` / `#5d594f` | Captions & faint markers |
| `--accent-soft` | `#3f2219` | Tinted active wash |
| `--face` / `--edge` | `#23211e` / `#a8a194` | Diagram card face & outline |
| `--row-idle` | `#2a2824` | Idle table row |
| `--code-bg` / `--code-line` | `#0f0e0d` / `#1b1a18` | Dark SQL panel |
| `--code-hl` | `#3a1f1a` | Active SQL line highlight |

## 4. Three-Role Semantic Palette (Core to SQL Visuals)

Using consistent colors across **Table A**, **Table B**, and **Active Matches** lets learners track rows across panes without reading labels:

| Role | Meaning | Light (`solid / soft / ink`) | Dark (`soft / side / ink`) |
| --- | --- | --- | --- |
| **Role A** | Primary table (`services`, `deployments`) | `#e8714f` / `#fde6dd` / `#b94a2a` | `#3b231b` / `#8a412b` / `#f39a7d` |
| **Role B** | Secondary / joined table (`teams`, `incidents`) | `#2e9387` / `#d7eeea` / `#1e6e64` | `#16302c` / `#1f6a61` / `#6fd0c3` |
| **Role C** | Active match / join key / flash highlight | `#e0a030` / `#fbeecf` / `#94650f` | `#3a2e14` / `#6e541e` / `#f0c26a` |
| **OK** | Kept / passed / committed | `#3f9a62` / `#dcf1e3` | `#163222` |
| **Warn** | Dropped / rejected / constraint violation | `#d6544a` / `#fbe1de` | `#3d1d1a` |
| **Null** | Missing / unmatched `NULL` cell | `#9f998d` (hatched stripe) | `#9f998d` (hatched stripe) |
