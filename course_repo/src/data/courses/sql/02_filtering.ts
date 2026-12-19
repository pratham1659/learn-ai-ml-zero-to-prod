import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const APPS: SqlTableDef = {
  id: 'apps',
  name: 'apps',
  role: 'a',
  pkColumn: 'id',
  columns: ['id', 'name', 'team', 'speed_ms', 'state'],
  rows: [
    { id: 'a1', cells: [1, 'Login', 'Core', 30, 'up'] },
    { id: 'a2', cells: [2, 'Search', 'Data', 120, 'slow'] },
    { id: 'a3', cells: [3, 'Chat', 'Core', 45, 'up'] },
    { id: 'a4', cells: [4, 'Billing', 'Pay', 200, 'slow'] },
    { id: 'a5', cells: [5, 'Upload', 'Data', 65, 'up'] },
    { id: 'a6', cells: [6, 'Alerts', 'Core', 150, 'slow'] },
    { id: 'a7', cells: [7, 'Docs', 'Core', 22, 'up'] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule02: Module = {
  id: 'sql-m2-filtering',
  order: 2,
  title: 'Picking & Filtering Rows',
  shortTitle: 'Filtering',
  description: 'Choose exact columns, combine WHERE conditions, match lists or text patterns, and sort top rows.',
  tone: 'sky',
  lessons: [
    {
      id: 'sql-m2-l1-select-alias',
      moduleId: 'sql-m2-filtering',
      order: 1,
      title: 'SELECT Exact Columns',
      shortTitle: 'SELECT columns',
      duration: '3 min',
      tagline: 'List only the columns your screen needs, and rename any column cleanly with AS.',
      analogy: {
        title: 'Hiding Extra Columns',
        body: 'Your widget only displays the app name and speed—so leave out id, team, and state.',
      },
      keyTakeaways: [
        'SELECT * returns every column.',
        'Picking columns keeps responses small and clear.',
        'AS renames a column in the result without editing the table.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'select.sql',
        sql: `SELECT name, speed_ms AS ms\nFROM apps;`,
        tables: [APPS],
        steps: [
          {
            title: 'Table holds 5 columns',
            caption: 'Every row in apps stores id, name, team, speed_ms, and state.',
            activeLines: [],
            result: { columns: ['name', 'ms'], rows: [], emptyNote: 'No query run yet.' },
            badge: 'CONCEPT',
          },
          {
            title: 'FROM reads all 7 rows',
            caption: 'All 7 apps enter the query before trimming columns.',
            activeLines: [2],
            rowStates: { apps: { a1: 'scan', a2: 'scan', a3: 'scan', a4: 'scan', a5: 'scan', a6: 'scan', a7: 'scan' } },
            result: { columns: ['name', 'ms'], rows: [], emptyNote: 'Reading 7 rows...' },
            badge: 'SCAN',
          },
          {
            title: 'SELECT keeps just name & speed_ms',
            caption: 'id, team, and state are dropped. speed_ms shows up labeled "ms" thanks to AS.',
            activeLines: [1],
            activeCols: { apps: ['name', 'speed_ms'] },
            result: {
              columns: ['name', 'ms'],
              rows: [
                { id: 'r1', cells: ['Login', 30], state: 'new', flashCols: [1] },
                { id: 'r2', cells: ['Search', 120], state: 'new', flashCols: [1] },
                { id: 'r3', cells: ['Chat', 45], state: 'new', flashCols: [1] },
                { id: 'r4', cells: ['Billing', 200], state: 'new', flashCols: [1] },
                { id: 'r5', cells: ['Upload', 65], state: 'new', flashCols: [1] },
                { id: 'r6', cells: ['Alerts', 150], state: 'new', flashCols: [1] },
                { id: 'r7', cells: ['Docs', 22], state: 'new', flashCols: [1] },
              ],
            },
            badge: 'PROJECT',
          },
          {
            title: 'Clean list rendered in the app',
            caption: 'Your app gets 7 tiny 2-field rows instead of carrying unused columns.',
            activeLines: [1, 2],
            activeCols: { apps: ['name', 'speed_ms'] },
            result: {
              columns: ['name', 'ms'],
              rows: [
                { id: 'r1', cells: ['Login', 30] },
                { id: 'r2', cells: ['Search', 120] },
                { id: 'r3', cells: ['Chat', 45] },
                { id: 'r4', cells: ['Billing', 200] },
                { id: 'r5', cells: ['Upload', 65] },
                { id: 'r6', cells: ['Alerts', 150] },
                { id: 'r7', cells: ['Docs', 22] },
              ],
            },
            app: {
              title: 'Speed List',
              endpoint: 'ops.app/speed',
              items: [
                { title: 'Login', meta: '30 ms', badge: 'fast', tone: 'ok' },
                { title: 'Search', meta: '120 ms', badge: 'slow', tone: 'c' },
                { title: 'Billing', meta: '200 ms', badge: 'slow', tone: 'warn' },
                { title: 'Docs', meta: '22 ms', badge: 'fast', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'select.sql',
        snippet: `SELECT name, speed_ms AS ms\nFROM apps;`,
      },
      quiz: {
        question: 'What does AS ms do in SELECT speed_ms AS ms?',
        options: ['Renames that column to "ms" in the result', 'Deletes the column', 'Sorts by ms'],
        correctIndex: 0,
        explanation: 'AS sets a friendly alias name in the query output without changing the table.',
      },
    },
    {
      id: 'sql-m2-l2-where-and-or',
      moduleId: 'sql-m2-filtering',
      order: 2,
      title: 'Filtering with WHERE (AND / OR)',
      shortTitle: 'WHERE',
      duration: '3 min',
      tagline: 'Test every row with one rule—or chain rules with AND (both true) and OR (either true).',
      analogy: {
        title: 'Two Quick Checks',
        body: 'First check: team is Core. Second check: speed_ms > 40. AND keeps only rows passing both.',
      },
      keyTakeaways: [
        'AND keeps rows where ALL conditions are true.',
        'OR keeps rows where ANY condition is true.',
        'Wrap mixed AND + OR rules in parentheses ().',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'where.sql',
        sql: `SELECT name, team, speed_ms\nFROM apps\nWHERE team = 'Core'\n  AND speed_ms > 40;`,
        tables: [APPS],
        steps: [
          {
            title: 'Start with all 7 apps',
            caption: 'Every app sits in the table waiting to be tested.',
            activeLines: [2],
            result: { columns: ['name', 'team', 'speed_ms'], rows: [], emptyNote: 'Ready to filter 7 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Check 1: team = "Core"',
            caption: '4 apps belong to Core: Login, Chat, Alerts, and Docs.',
            activeLines: [3],
            rowStates: { apps: { a1: 'active', a2: 'dim', a3: 'active', a4: 'dim', a5: 'dim', a6: 'active', a7: 'active' } },
            result: {
              columns: ['name', 'team', 'speed_ms'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core', 30] },
                { id: 'r3', cells: ['Chat', 'Core', 45] },
                { id: 'r6', cells: ['Alerts', 'Core', 150] },
                { id: 'r7', cells: ['Docs', 'Core', 22] },
              ],
            },
            badge: '4 MATCH',
          },
          {
            title: 'Check 2: AND speed_ms > 40',
            caption: 'Login (30ms) and Docs (22ms) drop out. Only Chat and Alerts pass both checks.',
            activeLines: [4],
            rowStates: { apps: { a1: 'dropped', a2: 'dim', a3: 'matched', a4: 'dim', a5: 'dim', a6: 'matched', a7: 'dropped' } },
            result: {
              columns: ['name', 'team', 'speed_ms'],
              rows: [
                { id: 'r3', cells: ['Chat', 'Core', 45], state: 'new', flashCols: [2] },
                { id: 'r6', cells: ['Alerts', 'Core', 150], state: 'new', flashCols: [2] },
              ],
            },
            badge: '2 KEPT',
          },
          {
            title: 'Core apps needing tuning',
            caption: 'Only the 2 rows that passed both checks show up on the Core team board.',
            activeLines: [1],
            rowStates: { apps: { a1: 'dim', a2: 'dim', a3: 'matched', a4: 'dim', a5: 'dim', a6: 'matched', a7: 'dim' } },
            result: {
              columns: ['name', 'team', 'speed_ms'],
              rows: [
                { id: 'r3', cells: ['Chat', 'Core', 45] },
                { id: 'r6', cells: ['Alerts', 'Core', 150] },
              ],
            },
            app: {
              title: 'Core Watchlist',
              endpoint: 'ops.app/core?minMs=40',
              items: [
                { title: 'Chat', meta: '45 ms', badge: 'watch', tone: 'c' },
                { title: 'Alerts', meta: '150 ms', badge: 'slow', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'where.sql',
        snippet: `SELECT name, team, speed_ms\nFROM apps\nWHERE team = 'Core'\n  AND speed_ms > 40;`,
      },
      quiz: {
        question: 'Which word requires BOTH conditions to be true?',
        options: ['AND', 'OR', 'AS'],
        correctIndex: 0,
        explanation: 'AND keeps a row only when every condition matches.',
      },
    },
    {
      id: 'sql-m2-l3-in-between-like',
      moduleId: 'sql-m2-filtering',
      order: 3,
      title: 'Quick Matches: IN, BETWEEN & LIKE',
      shortTitle: 'IN, BETWEEN & LIKE',
      duration: '3 min',
      tagline: 'Match a list with IN, a range with BETWEEN, or part of a name with LIKE "%".',
      analogy: {
        title: 'Short Filter Shortcuts',
        body: 'IN checks a short list. BETWEEN checks a number range. LIKE searches text with a wildcard %.',
      },
      keyTakeaways: [
        'team IN ("Data", "Pay") is cleaner than repeating OR.',
        'BETWEEN 40 AND 160 includes both 40 and 160.',
        '% in LIKE matches zero or more characters.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'shortcuts.sql',
        sql: `SELECT name, team, speed_ms\nFROM apps\nWHERE team IN ('Data', 'Pay')\n  AND speed_ms BETWEEN 50 AND 150;`,
        tables: [APPS],
        steps: [
          {
            title: 'Start with 7 rows',
            caption: 'We want apps on Data or Pay whose speed is between 50 and 150ms.',
            activeLines: [2],
            result: { columns: ['name', 'team', 'speed_ms'], rows: [], emptyNote: 'Checking 7 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Match team IN ("Data", "Pay")',
            caption: 'Search (Data), Billing (Pay), and Upload (Data) stay lit. Core apps dim out.',
            activeLines: [3],
            rowStates: { apps: { a1: 'dim', a2: 'active', a3: 'dim', a4: 'active', a5: 'active', a6: 'dim', a7: 'dim' } },
            result: {
              columns: ['name', 'team', 'speed_ms'],
              rows: [
                { id: 'r2', cells: ['Search', 'Data', 120] },
                { id: 'r4', cells: ['Billing', 'Pay', 200] },
                { id: 'r5', cells: ['Upload', 'Data', 65] },
              ],
            },
            badge: 'IN LIST',
          },
          {
            title: 'Keep speed BETWEEN 50 AND 150',
            caption: 'Billing (200ms) is outside the range and drops out. Search and Upload remain.',
            activeLines: [4],
            rowStates: { apps: { a1: 'dim', a2: 'matched', a3: 'dim', a4: 'dropped', a5: 'matched', a6: 'dim', a7: 'dim' } },
            result: {
              columns: ['name', 'team', 'speed_ms'],
              rows: [
                { id: 'r2', cells: ['Search', 'Data', 120], state: 'new', flashCols: [2] },
                { id: 'r5', cells: ['Upload', 'Data', 65], state: 'new', flashCols: [2] },
              ],
            },
            badge: 'BETWEEN',
          },
          {
            title: 'Final filtered view',
            caption: 'Only the 2 rows matching both shortcuts appear in your UI.',
            activeLines: [1],
            rowStates: { apps: { a1: 'dim', a2: 'matched', a3: 'dim', a4: 'dim', a5: 'matched', a6: 'dim', a7: 'dim' } },
            result: {
              columns: ['name', 'team', 'speed_ms'],
              rows: [
                { id: 'r2', cells: ['Search', 'Data', 120] },
                { id: 'r5', cells: ['Upload', 'Data', 65] },
              ],
            },
            app: {
              title: 'Data & Pay (50–150ms)',
              items: [
                { title: 'Search', meta: 'Data · 120ms', badge: 'match', tone: 'b' },
                { title: 'Upload', meta: 'Data · 65ms', badge: 'match', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'shortcuts.sql',
        snippet: `SELECT name, team, speed_ms\nFROM apps\nWHERE team IN ('Data', 'Pay')\n  AND speed_ms BETWEEN 50 AND 150;\n-- text match: WHERE name LIKE 'S%'`,
      },
      quiz: {
        question: 'Which name matches WHERE name LIKE "S%"?',
        options: ['Search', 'Login', 'Chat'],
        correctIndex: 0,
        explanation: 'The % wildcard matches any characters after S.',
      },
    },
    {
      id: 'sql-m2-l4-order-limit',
      moduleId: 'sql-m2-filtering',
      order: 4,
      title: 'ORDER BY, LIMIT & OFFSET',
      shortTitle: 'Sort & top rows',
      duration: '3 min',
      tagline: 'Sort rows biggest-first with ORDER BY DESC, then slice any page with LIMIT and OFFSET.',
      analogy: {
        title: 'Leaderboard Pagination',
        body: 'Sort slowest apps first, take the top 3 for page 1 (LIMIT 3), or skip 3 for page 2 (OFFSET 3).',
      },
      keyTakeaways: [
        'ORDER BY defaults to ASC (smallest first); add DESC for biggest first.',
        'LIMIT picks how many rows to return.',
        'OFFSET skips that many rows for pagination.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'top_three.sql',
        sql: `SELECT name, speed_ms\nFROM apps\nORDER BY speed_ms DESC\nLIMIT 3 OFFSET 0;`,
        tables: [APPS],
        steps: [
          {
            title: 'Unsorted rows enter',
            caption: 'In the table, rows sit in insert order (id 1 → 7).',
            activeLines: [2],
            result: { columns: ['name', 'speed_ms'], rows: [], emptyNote: 'Reading 7 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Sort slowest → fastest (DESC)',
            caption: 'Billing (200) moves to #1, Alerts (150) to #2, Search (120) to #3.',
            activeLines: [3],
            result: {
              columns: ['name', 'speed_ms'],
              rows: [
                { id: 'r4', cells: ['Billing', 200], barPct: 100 },
                { id: 'r6', cells: ['Alerts', 150], barPct: 75 },
                { id: 'r2', cells: ['Search', 120], barPct: 60 },
                { id: 'r5', cells: ['Upload', 65], barPct: 33, state: 'dim' },
                { id: 'r3', cells: ['Chat', 45], barPct: 23, state: 'dim' },
                { id: 'r1', cells: ['Login', 30], barPct: 15, state: 'dim' },
                { id: 'r7', cells: ['Docs', 22], barPct: 11, state: 'dim' },
              ],
            },
            badge: 'SORTED',
          },
          {
            title: 'LIMIT 3 slices Page 1',
            caption: 'Only the top 3 rows come back; rows 4–7 are skipped.',
            activeLines: [4],
            rowStates: { apps: { a4: 'matched', a6: 'matched', a2: 'matched', a1: 'dim', a3: 'dim', a5: 'dim', a7: 'dim' } },
            result: {
              columns: ['name', 'speed_ms'],
              rows: [
                { id: 'r4', cells: ['Billing', 200], state: 'new', barPct: 100 },
                { id: 'r6', cells: ['Alerts', 150], state: 'new', barPct: 75 },
                { id: 'r2', cells: ['Search', 120], state: 'new', barPct: 60 },
              ],
            },
            app: {
              title: 'Top 3 Slowest',
              endpoint: 'ops.app/slow?page=1',
              items: [
                { title: 'Billing', meta: '200 ms', badge: '#1', tone: 'warn' },
                { title: 'Alerts', meta: '150 ms', badge: '#2', tone: 'c' },
                { title: 'Search', meta: '120 ms', badge: '#3', tone: 'b' },
              ],
            },
            badge: 'PAGE 1',
          },
          {
            title: 'Tip: OFFSET 3 gets Page 2',
            caption: 'Skip the top 3 and take the next 3: Upload, Chat, and Login.',
            activeLines: [4],
            rowStates: { apps: { a4: 'dim', a6: 'dim', a2: 'dim', a5: 'matched', a3: 'matched', a1: 'matched', a7: 'dim' } },
            result: {
              columns: ['name', 'speed_ms'],
              rows: [
                { id: 'r5', cells: ['Upload', 65], state: 'new', barPct: 33 },
                { id: 'r3', cells: ['Chat', 45], state: 'new', barPct: 23 },
                { id: 'r1', cells: ['Login', 30], state: 'new', barPct: 15 },
              ],
            },
            badge: 'PAGE 2',
          },
        ],
      },
      code: {
        filename: 'top_three.sql',
        snippet: `SELECT name, speed_ms\nFROM apps\nORDER BY speed_ms DESC\nLIMIT 3 OFFSET 0;`,
      },
      quiz: {
        question: 'Which keyword flips ORDER BY to put the biggest numbers first?',
        options: ['DESC', 'ASC', 'LIMIT'],
        correctIndex: 0,
        explanation: 'DESC sorts descending (highest to lowest).',
      },
    },
  ],
};
