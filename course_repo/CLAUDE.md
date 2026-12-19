# Learn AI/ML Course Webapp (`course_repo/`) Guidelines

## Code Block & Terminal Color Standard (Mandatory)

All code snippets and terminal displays in this webapp **MUST** use the **VS Code Dark Modern** color palette below, implemented via the lossless zero-dependency tokenizer in `src/utils/highlightPython.ts` and `.tok-*` styles in `src/styles/global.css`. Never render raw unhighlighted code blocks or use `dangerouslySetInnerHTML`.

| Token / Element | Hex Color | CSS Class |
| --- | --- | --- |
| Code background | `#1a1a1a` | `.code-wrap`, `.code-pre` |
| Header bar background | `#141414` | `.code-header` |
| Border | `#2e2e2e` | `.code-wrap` |
| Default text / punctuation | `#d4d4d4` | `.tok-punct` |
| Control keywords (`from`, `import`, `if`, `else`, `for`, `return`, `raise`, `try`, `except`, `with`) | `#c586c0` | `.tok-keyword-ctrl` |
| Declaration keywords (`class`, `def`, `async`, `await`, `lambda`, `True`, `False`, `None`) | `#569cd6` | `.tok-keyword-def` |
| Types, classes & modules (`BaseModel`, `str`, `int`, `ValueError`, `classmethod`) | `#4ec9b0` | `.tok-type` |
| Functions & decorators (`@field_validator`, `score_positive`, calls) | `#dcdcaa` | `.tok-function`, `.tok-decorator` |
| Strings (`"..."`, `'...'`, `f"..."`) | `#ce9178` | `.tok-string` |
| Variables & parameters | `#9cdcfe` | `.tok-variable` |
| Numbers | `#b5cea8` | `.tok-number` |
| Comments (italic) | `#6a9955` | `.tok-comment` |
| Brackets (`()`, `[]`, `{}`) | `#ffd700` | `.tok-bracket` |

- **Code font stack**: `'Menlo', 'SF Mono', 'JetBrains Mono', ui-monospace, SFMono-Regular, Monaco, monospace` at `13px`, `line-height: 1.58`, `font-weight: 400`, ligatures disabled (`liga 0`, `calt 0`).

## Course & UI Rules

- Keep the Claude warm parchment theme (`src/styles/tokens.css`) with light & dark modes.
- Keep `course_repo/` 100% backend-free and copy-only (no in-browser code execution or local runners); users copy code/filenames into local files. Progress uses `localStorage` + `BackupDialog` timestamped `.zip` export/import.
- Do not reintroduce `01_` / folder-name prefixes in the UI; use `Track <n>` and clickable breadcrumbs.
- Keep track `15` (`Forward Deployed Engineer`) marked with the gold achievement `Final` badge.
- Maintain all `.gitignore` rules in the **repository root `.gitignore`** only — do not create a nested `course_repo/.gitignore`.
- Verify changes with `npm run build` (`tsc --noEmit && vite build`).
