import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const DEPLOYS: SqlTableDef = {
  id: 'deploys',
  name: 'deploys',
  role: 'a',
  pkColumn: 'id',
  columns: ['id', 'app', 'version', 'env', 'ok'],
  rows: [
    { id: 'd1', cells: [1, 'Login', 'v1', 'prod', true] },
    { id: 'd2', cells: [2, 'Search', 'v2', 'prod', false] },
    { id: 'd3', cells: [3, 'Chat', 'v1', 'staging', true] },
    { id: 'd4', cells: [4, 'Billing', 'v3', 'prod', true] },
    { id: 'd5', cells: [5, 'Upload', 'v2', 'staging', false] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule03: Module = {
  id: 'sql-m3-mutations',
  order: 3,
  title: 'Adding & Changing Rows',
  shortTitle: 'Add & Edit Rows',
  description: 'Add new rows, edit specific rows safely, delete carefully, and handle duplicates cleanly with UPSERT.',
  tone: 'amber',
  lessons: [
    {
      id: 'sql-m3-l1-insert-returning',
      moduleId: 'sql-m3-mutations',
      order: 1,
      title: 'Add Rows with INSERT & RETURNING',
      shortTitle: 'INSERT',
      duration: '3 min',
      tagline: 'Insert one or many rows and immediately get back the saved data with RETURNING.',
      analogy: {
        title: 'Save & Print Receipt',
        body: 'You save two new deploys and SQL instantly hands back their assigned IDs (6 and 7) in the same step.',
      },
      keyTakeaways: [
        'Always name target columns inside INSERT INTO table (...).',
        'Pass multiple (...) tuples to add several rows at once.',
        'RETURNING skips needing a second SELECT query.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'insert.sql',
        sql: `INSERT INTO deploys (app, version, env, ok)\nVALUES\n  ('Docs', 'v1', 'prod', TRUE),\n  ('Alerts', 'v2', 'staging', TRUE)\nRETURNING id, app, version;`,
        tables: [DEPLOYS],
        steps: [
          {
            title: 'Table starts with 5 deploys',
            caption: 'IDs 1–5 are already saved in deploys.',
            activeLines: [],
            result: { columns: ['id', 'app', 'version'], rows: [], emptyNote: 'Ready to insert 2 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Prepare 2 new rows',
            caption: 'Docs (prod) and Alerts (staging) are checked against table types.',
            activeLines: [1, 2, 3, 4],
            result: { columns: ['id', 'app', 'version'], rows: [], emptyNote: 'Assigning new IDs 6 and 7...' },
            badge: 'INSERT',
          },
          {
            title: 'RETURNING sends both rows back',
            caption: 'Both new rows come back with their fresh IDs (6 & 7) in one trip.',
            activeLines: [5],
            result: {
              columns: ['id', 'app', 'version'],
              rows: [
                { id: 'r6', cells: [6, 'Docs', 'v1'], state: 'new', flashCols: [0] },
                { id: 'r7', cells: [7, 'Alerts', 'v2'], state: 'new', flashCols: [0] },
              ],
            },
            badge: '2 ADDED',
          },
          {
            title: 'New deploys appear in feed',
            caption: 'Your deploy history updates live with Docs v1 and Alerts v2.',
            activeLines: [5],
            result: {
              columns: ['id', 'app', 'version'],
              rows: [
                { id: 'r6', cells: [6, 'Docs', 'v1'] },
                { id: 'r7', cells: [7, 'Alerts', 'v2'] },
              ],
            },
            app: {
              title: 'Latest Deploys',
              items: [
                { title: 'Docs v1', meta: 'id #6 · prod', badge: 'live', tone: 'ok' },
                { title: 'Alerts v2', meta: 'id #7 · staging', badge: 'live', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'insert.sql',
        snippet: `INSERT INTO deploys (app, version, env, ok)\nVALUES\n  ('Docs', 'v1', 'prod', TRUE),\n  ('Alerts', 'v2', 'staging', TRUE)\nRETURNING id, app, version;`,
      },
      quiz: {
        question: 'What does RETURNING do at the end of an INSERT?',
        options: ['Sends the newly created row(s) back to you', 'Deletes the rows', 'Skips constraints'],
        correctIndex: 0,
        explanation: 'RETURNING hands back generated IDs and saved values in one round-trip.',
      },
    },
    {
      id: 'sql-m3-l2-safe-update',
      moduleId: 'sql-m3-mutations',
      order: 2,
      title: 'Edit Safely with UPDATE',
      shortTitle: 'UPDATE',
      duration: '3 min',
      tagline: 'Change matching rows with SET—and always add WHERE so untouched rows stay safe.',
      analogy: {
        title: 'Fixing Only Failed Deploys',
        body: 'WHERE ok = FALSE targets only Search (#2) and Upload (#5), leaving Login, Chat, and Billing alone.',
      },
      keyTakeaways: [
        'SET chooses the column and its new value.',
        'WHERE chooses which rows change.',
        'Omitting WHERE overwrites every row in the table.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'update.sql',
        sql: `UPDATE deploys\nSET ok = TRUE\nWHERE env = 'prod' AND ok = FALSE\nRETURNING id, app, env, ok;`,
        tables: [DEPLOYS],
        steps: [
          {
            title: '2 failed rows exist',
            caption: 'Search (#2, prod) and Upload (#5, staging) both have ok = false.',
            activeLines: [],
            rowStates: { deploys: { d1: 'dim', d2: 'active', d3: 'dim', d4: 'dim', d5: 'active' } },
            result: { columns: ['id', 'app', 'env', 'ok'], rows: [], emptyNote: 'Checking which rows to update...' },
            badge: 'CONCEPT',
          },
          {
            title: 'WHERE picks only failed prod row',
            caption: 'Upload is staging, so it stays untouched. Only Search (#2) matches both rules.',
            activeLines: [3],
            rowStates: { deploys: { d1: 'dim', d2: 'active', d3: 'dim', d4: 'dim', d5: 'dim' } },
            result: { columns: ['id', 'app', 'env', 'ok'], rows: [], emptyNote: '1 row locked: Search (#2)' },
            badge: 'WHERE',
          },
          {
            title: 'SET flips ok to true',
            caption: 'Search (#2) updates cleanly. Every other row is untouched.',
            activeLines: [2, 4],
            rowStates: { deploys: { d1: 'dim', d2: 'matched', d3: 'dim', d4: 'dim', d5: 'dim' } },
            result: {
              columns: ['id', 'app', 'env', 'ok'],
              rows: [{ id: 'r2', cells: [2, 'Search', 'prod', true], fillCols: [3], flashCols: [3] }],
            },
            badge: '1 UPDATED',
          },
          {
            title: 'Prod board is all green',
            caption: 'Search shows healthy on your dashboard while Upload stays flagged in staging.',
            activeLines: [4],
            rowStates: { deploys: { d1: 'matched', d2: 'matched', d3: 'dim', d4: 'matched', d5: 'dim' } },
            result: {
              columns: ['id', 'app', 'env', 'ok'],
              rows: [{ id: 'r2', cells: [2, 'Search', 'prod', true] }],
            },
            app: {
              title: 'Prod Status',
              items: [
                { title: 'Login v1', meta: 'prod', badge: 'ok', tone: 'ok' },
                { title: 'Search v2', meta: 'prod · fixed', badge: 'ok', tone: 'ok' },
                { title: 'Billing v3', meta: 'prod', badge: 'ok', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'update.sql',
        snippet: `UPDATE deploys\nSET ok = TRUE\nWHERE env = 'prod' AND ok = FALSE\nRETURNING id, app, ok;`,
      },
      quiz: {
        question: 'What happens if you leave out WHERE in an UPDATE query?',
        options: ['Every row in the table gets changed', 'Only row 1 changes', 'SQL ignores it'],
        correctIndex: 0,
        explanation: 'Without WHERE, UPDATE applies SET to every row in the table.',
      },
    },
    {
      id: 'sql-m3-l3-delete-fk',
      moduleId: 'sql-m3-mutations',
      order: 3,
      title: 'Remove Rows with DELETE',
      shortTitle: 'DELETE',
      duration: '3 min',
      tagline: 'Remove old or failed rows cleanly—and always check which rows match before deleting.',
      analogy: {
        title: 'Sweeping Failed Staging Runs',
        body: 'WHERE env = "staging" AND ok = FALSE removes only Upload (#5) and keeps every prod deploy safe.',
      },
      keyTakeaways: [
        'Test the exact same WHERE using SELECT first.',
        'DELETE removes whole rows, not single cells.',
        'Use RETURNING to log what got removed.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'delete.sql',
        sql: `DELETE FROM deploys\nWHERE env = 'staging' AND ok = FALSE\nRETURNING id, app, env;`,
        tables: [DEPLOYS],
        steps: [
          {
            title: 'Preview all 5 deploys',
            caption: 'Three rows are prod, two are staging.',
            activeLines: [],
            result: { columns: ['id', 'app', 'env'], rows: [], emptyNote: 'Checking which rows match...' },
            badge: 'CONCEPT',
          },
          {
            title: 'WHERE highlights 1 target',
            caption: 'Only Upload (#5) is both staging AND failed.',
            activeLines: [2],
            rowStates: { deploys: { d1: 'dim', d2: 'dim', d3: 'dim', d4: 'dim', d5: 'dropped' } },
            result: { columns: ['id', 'app', 'env'], rows: [], emptyNote: '1 row marked for deletion' },
            badge: 'TARGETED',
          },
          {
            title: 'Row #5 deleted & returned',
            caption: 'RETURNING prints the removed row so you have a clear audit log.',
            activeLines: [1, 3],
            rowStates: { deploys: { d1: 'matched', d2: 'matched', d3: 'matched', d4: 'matched', d5: 'dropped' } },
            result: {
              columns: ['id', 'app', 'env'],
              rows: [{ id: 'del5', cells: [5, 'Upload', 'staging'], state: 'shake' }],
            },
            badge: '1 REMOVED',
          },
          {
            title: '4 clean rows remain',
            caption: 'All prod deploys and the passing staging deploy stayed untouched.',
            activeLines: [1],
            rowStates: { deploys: { d1: 'matched', d2: 'matched', d3: 'matched', d4: 'matched', d5: 'dim' } },
            result: {
              columns: ['id', 'app', 'env'],
              rows: [
                { id: 'd1', cells: [1, 'Login', 'prod'] },
                { id: 'd2', cells: [2, 'Search', 'prod'] },
                { id: 'd3', cells: [3, 'Chat', 'staging'] },
                { id: 'd4', cells: [4, 'Billing', 'prod'] },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'delete.sql',
        snippet: `DELETE FROM deploys\nWHERE env = 'staging' AND ok = FALSE\nRETURNING id, app, env;`,
      },
      quiz: {
        question: 'If you want to erase just ONE cell instead of the whole row, what should you use?',
        options: ['UPDATE ... SET col = NULL', 'DELETE FROM table', 'DROP TABLE'],
        correctIndex: 0,
        explanation: 'DELETE removes entire rows; UPDATE changes individual column values.',
      },
    },
    {
      id: 'sql-m3-l4-upsert',
      moduleId: 'sql-m3-mutations',
      order: 4,
      title: 'Insert or Update (UPSERT)',
      shortTitle: 'UPSERT',
      duration: '3 min',
      tagline: 'Save a row safely: insert if new, update in place if the ID already exists.',
      analogy: {
        title: 'Pressing Save Twice',
        body: 'Instead of crashing on a duplicate ID, ON CONFLICT updates the row cleanly to the latest version.',
      },
      keyTakeaways: [
        'ON CONFLICT (id) catches duplicate IDs smoothly.',
        'DO UPDATE modifies the existing row.',
        'EXCLUDED holds the new values from your INSERT.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'upsert.sql',
        sql: `INSERT INTO deploys (id, app, version, env, ok)\nVALUES\n  (1, 'Login', 'v2', 'prod', TRUE),\n  (6, 'Docs', 'v1', 'prod', TRUE)\nON CONFLICT (id)\nDO UPDATE SET version = EXCLUDED.version;`,
        tables: [DEPLOYS],
        steps: [
          {
            title: '2 incoming saves arrive',
            caption: 'id #1 (Login) already exists; id #6 (Docs) is brand new.',
            activeLines: [1, 2, 3, 4],
            rowStates: { deploys: { d1: 'active', d2: 'dim', d3: 'dim', d4: 'dim', d5: 'dim' } },
            result: { columns: ['id', 'app', 'action'], rows: [], emptyNote: 'Checking conflicts...' },
            badge: 'CONCEPT',
          },
          {
            title: 'id #1 hits ON CONFLICT → updates',
            caption: 'Login already exists as v1, so EXCLUDED.version updates it smoothly to v2.',
            activeLines: [5, 6],
            rowStates: { deploys: { d1: 'matched', d2: 'dim', d3: 'dim', d4: 'dim', d5: 'dim' } },
            result: {
              columns: ['id', 'app', 'action'],
              rows: [{ id: 'u1', cells: [1, 'Login', 'updated v1 -> v2'], fillCols: [2], flashCols: [2] }],
            },
            badge: 'UPDATED',
          },
          {
            title: 'id #6 is new → inserts',
            caption: 'No conflict on id #6, so Docs v1 inserts cleanly as a new row.',
            activeLines: [4],
            result: {
              columns: ['id', 'app', 'action'],
              rows: [
                { id: 'u1', cells: [1, 'Login', 'updated v1 -> v2'] },
                { id: 'i6', cells: [6, 'Docs', 'inserted v1'], state: 'new', flashCols: [2] },
              ],
            },
            badge: 'INSERTED',
          },
          {
            title: 'One safe query handled both',
            caption: 'Zero crashes, zero duplicate rows—safe to retry as many times as you want.',
            activeLines: [1, 5, 6],
            result: {
              columns: ['id', 'app', 'version'],
              rows: [
                { id: 'r1', cells: [1, 'Login', 'v2'] },
                { id: 'r6', cells: [6, 'Docs', 'v1'] },
              ],
            },
            app: {
              title: 'Synced Releases',
              items: [
                { title: 'Login v2', meta: 'id #1 · updated', badge: 'v2', tone: 'c' },
                { title: 'Docs v1', meta: 'id #6 · new', badge: 'new', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'upsert.sql',
        snippet: `INSERT INTO deploys (id, app, version)\nVALUES (1, 'Login', 'v2')\nON CONFLICT (id)\nDO UPDATE SET version = EXCLUDED.version;`,
      },
      quiz: {
        question: 'What does ON CONFLICT (id) DO UPDATE do?',
        options: ['Updates the existing row instead of throwing a duplicate error', 'Deletes both rows', 'Ignores the whole table'],
        correctIndex: 0,
        explanation: 'UPSERT lets one query either insert a new row or update a matching one.',
      },
    },
  ],
};
