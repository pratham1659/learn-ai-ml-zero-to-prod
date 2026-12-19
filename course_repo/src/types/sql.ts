export type SqlRole = 'a' | 'b' | 'c' | 'neutral';

export type SqlRowState = 'idle' | 'active' | 'matched' | 'dim' | 'new' | 'shake' | 'scan' | 'dropped';

export type SqlCellValue = string | number | boolean | null;

export interface SqlTableDef {
  id: string;
  name: string;
  role: SqlRole;
  pkColumn?: string;
  fkColumns?: string[];
  columns: string[];
  rows: Array<{
    id: string;
    cells: SqlCellValue[];
  }>;
}

export interface SqlResultTable {
  title?: string;
  columns: string[];
  rows: Array<{
    id: string;
    cells: SqlCellValue[];
    state?: SqlRowState;
    /** Optional bar value 0–100 rendered inline in last column for aggregates */
    barPct?: number;
    /** Highlight specific column indices (e.g., projected / updated cells) */
    flashCols?: number[];
    /** Show diagonal NULL hatch fill-in animation */
    fillCols?: number[];
  }>;
  emptyNote?: string;
}

export interface SqlJoinLink {
  fromTable: string;
  fromRowId: string;
  toTable: string;
  toRowId: string;
  tone?: 'a' | 'b' | 'c';
}

export interface SqlAppItem {
  title: string;
  meta: string;
  badge?: string;
  tone?: 'ok' | 'warn' | 'a' | 'b' | 'c';
}

export interface SqlAppPreview {
  title: string;
  endpoint?: string;
  items: SqlAppItem[];
}

export interface SqlStageStep {
  title: string;
  caption: string;
  /** 1-based line numbers highlighted in the SQL panel with --code-hl */
  activeLines: number[];
  /** Per-table row visual states */
  rowStates?: Record<string, Record<string, SqlRowState>>;
  /** Highlight specific table header columns (e.g. SELECT projection) */
  activeCols?: Record<string, string[]>;
  /** Join links drawn between paired rows */
  joinLinks?: SqlJoinLink[];
  /** Result table shown in pane 2 */
  result: SqlResultTable;
  /** Mini app UI preview reflecting the result */
  app?: SqlAppPreview;
  badge?: string;
  /** Live summary key-value state shown in StateInspector */
  state?: Record<string, unknown>;
  changedKeys?: string[];
}

export interface SqlStageData {
  filename: string;
  sql: string;
  tables: SqlTableDef[];
  steps: SqlStageStep[];
}
