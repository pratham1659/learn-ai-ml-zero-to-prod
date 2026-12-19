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
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule01: Module = {
  id: 'sql-m1-fundamentals',
  order: 1,
  title: 'Tables & First Queries',
  shortTitle: 'Tables & First Queries',
  description: 'Start from zero: how apps ask a database for rows, how unique IDs work, empty cells (NULL), and table rules.',
  tone: 'coral',
  lessons: [
    {
      id: 'sql-m1-l1-app-db-flow',
      moduleId: 'sql-m1-fundamentals',
      order: 1,
      title: 'How Apps Talk to Databases',
      shortTitle: 'How apps ask for data',
      duration: '3 min',
      tagline: 'A page starts empty, sends one SQL question, receives matching rows, and turns every row into a card.',
      analogy: {
        title: 'Asking for a List',
        body: 'The database keeps your rows safely stored. Your app cannot peek inside directly—it sends a SQL query and draws whatever comes back.',
      },
      keyTakeaways: [
        'Tables store rows cleanly like a spreadsheet.',
        'The page starts empty until a query fetches rows.',
        'Every time data changes in the table, re-running the query shows the fresh result.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(5),
      sqlLab: {
        filename: 'first_query.sql',
        sql: `SELECT name, team, speed_ms, state\nFROM apps\nWHERE state = 'slow';`,
        tables: [APPS],
        steps: [
          {
            title: 'A page with nothing to show',
            caption: 'You open the status page. Its frame and empty card slots are ready, while all 6 rows sit quietly inside the apps table.',
            activeLines: [],
            result: { columns: ['name', 'team', 'speed_ms', 'state'], rows: [], emptyNote: 'No query yet. The table is just sitting there.' },
            badge: 'CONCEPT',
          },
          {
            title: 'The page sends a query',
            caption: 'The app asks SQL to open the apps table and scan every row from top to bottom.',
            activeLines: [2],
            rowStates: { apps: { a1: 'scan', a2: 'scan', a3: 'scan', a4: 'scan', a5: 'scan', a6: 'scan' } },
            result: { columns: ['name', 'team', 'speed_ms', 'state'], rows: [], emptyNote: 'Scanning 6 rows in apps...' },
            badge: 'SCAN',
          },
          {
            title: 'WHERE keeps only slow rows',
            caption: 'Search (120ms), Billing (200ms), and Alerts (150ms) match state = "slow". The 3 fast apps dim out.',
            activeLines: [3],
            rowStates: { apps: { a1: 'dim', a2: 'matched', a3: 'dim', a4: 'matched', a5: 'dim', a6: 'matched' } },
            result: {
              columns: ['name', 'team', 'speed_ms', 'state'],
              rows: [
                { id: 'r2', cells: ['Search', 'Data', 120, 'slow'], state: 'new' },
                { id: 'r4', cells: ['Billing', 'Pay', 200, 'slow'], state: 'new' },
                { id: 'r6', cells: ['Alerts', 'Core', 150, 'slow'], state: 'new' },
              ],
            },
            badge: 'FILTER',
          },
          {
            title: 'Rows turn into app cards',
            caption: 'The 3 returned rows flow straight into the Status Page as 3 clean cards—nobody edited the HTML.',
            activeLines: [1],
            activeCols: { apps: ['name', 'team', 'speed_ms', 'state'] },
            rowStates: { apps: { a1: 'dim', a2: 'matched', a3: 'dim', a4: 'matched', a5: 'dim', a6: 'matched' } },
            result: {
              columns: ['name', 'team', 'speed_ms', 'state'],
              rows: [
                { id: 'r2', cells: ['Search', 'Data', 120, 'slow'], flashCols: [0, 3] },
                { id: 'r4', cells: ['Billing', 'Pay', 200, 'slow'], flashCols: [0, 3] },
                { id: 'r6', cells: ['Alerts', 'Core', 150, 'slow'], flashCols: [0, 3] },
              ],
            },
            app: {
              title: 'Slow Apps',
              endpoint: 'ops.app/status',
              items: [
                { title: 'Search', meta: 'Data · 120ms', badge: 'slow', tone: 'c' },
                { title: 'Billing', meta: 'Pay · 200ms', badge: 'slow', tone: 'warn' },
                { title: 'Alerts', meta: 'Core · 150ms', badge: 'slow', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
          {
            title: 'Data updates → refresh shows fresh answer',
            caption: 'When Billing gets sped up to 40ms (state = "up"), re-running the exact same query immediately shows only 2 cards.',
            activeLines: [1, 2, 3],
            rowStates: { apps: { a1: 'dim', a2: 'matched', a3: 'dim', a4: 'dropped', a5: 'dim', a6: 'matched' } },
            result: {
              columns: ['name', 'team', 'speed_ms', 'state'],
              rows: [
                { id: 'r2', cells: ['Search', 'Data', 120, 'slow'] },
                { id: 'r6', cells: ['Alerts', 'Core', 150, 'slow'] },
              ],
            },
            app: {
              title: 'Slow Apps',
              endpoint: 'ops.app/status',
              items: [
                { title: 'Search', meta: 'Data · 120ms', badge: 'slow', tone: 'c' },
                { title: 'Alerts', meta: 'Core · 150ms', badge: 'slow', tone: 'c' },
              ],
            },
            badge: 'REFRESH',
          },
        ],
      },
      code: {
        filename: 'first_query.sql',
        snippet: `SELECT name, team, speed_ms, state\nFROM apps\nWHERE state = 'slow';`,
        note: 'Read it out loud: "Give me these columns, from apps, where state is slow."',
      },
      quiz: {
        question: 'Which line tells SQL which table to open?',
        options: ['FROM apps', 'SELECT name, team', "WHERE state = 'slow'"],
        correctIndex: 0,
        explanation: 'FROM always names the table you are reading.',
      },
    },
    {
      id: 'sql-m1-l2-primary-keys',
      moduleId: 'sql-m1-fundamentals',
      order: 2,
      title: 'Rows, Columns & Unique IDs',
      shortTitle: 'Unique IDs (PK)',
      duration: '3 min',
      tagline: 'Every row gets its own unique id (Primary Key) so updates, deletes, and links always hit the exact row.',
      analogy: {
        title: 'Row Number Badge',
        body: 'Even if two apps had the exact same name, id 1 and id 2 always point to one exact row.',
      },
      keyTakeaways: [
        'Each row is one item; each column is one detail.',
        'A Primary Key (id) must be unique.',
        'A Primary Key can never be NULL.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'unique_id.sql',
        sql: `INSERT INTO apps (id, name, team)\nVALUES (2, 'Docs', 'Core');\n-- retry with free id = 7\nSELECT id, name, team FROM apps WHERE id = 7;`,
        tables: [APPS],
        steps: [
          {
            title: 'Every existing row has a unique id',
            caption: 'IDs 1 through 6 are already assigned in apps—no gaps, no duplicates.',
            activeLines: [],
            activeCols: { apps: ['id'] },
            result: { columns: ['id', 'name', 'team'], rows: [], emptyNote: 'Checking existing IDs 1–6...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Try inserting duplicate id = 2',
            caption: 'Search already owns id = 2, so SQL shakes and blocks the duplicate right away.',
            activeLines: [1, 2],
            rowStates: { apps: { a2: 'shake' } },
            result: {
              columns: ['error'],
              rows: [{ id: 'e1', cells: ['id 2 already exists (Search)'], state: 'shake' }],
            },
            badge: 'BLOCKED',
          },
          {
            title: 'Try leaving id empty (NULL)',
            caption: 'Primary keys can never be blank either—SQL rejects NULL before saving.',
            activeLines: [1],
            result: {
              columns: ['error'],
              rows: [{ id: 'e2', cells: ['id cannot be NULL'], state: 'shake' }],
            },
            badge: 'NOT NULL',
          },
          {
            title: 'Insert with free id = 7',
            caption: 'id = 7 is free, so Docs saves cleanly and can be fetched directly by its badge.',
            activeLines: [3, 4],
            rowStates: { apps: { a1: 'dim', a2: 'dim', a3: 'dim', a4: 'dim', a5: 'dim', a6: 'dim' } },
            result: {
              columns: ['id', 'name', 'team'],
              rows: [{ id: 'r7', cells: [7, 'Docs', 'Core'], state: 'new', flashCols: [0] }],
            },
            app: {
              title: 'App Registry',
              endpoint: 'ops.app/apps/7',
              items: [{ title: 'Docs', meta: 'id #7 · Core', badge: 'saved', tone: 'ok' }],
            },
            badge: 'SAVED',
          },
        ],
      },
      code: {
        filename: 'unique_id.sql',
        snippet: `CREATE TABLE apps (\n  id INT PRIMARY KEY,\n  name TEXT NOT NULL,\n  team TEXT NOT NULL\n);`,
      },
      quiz: {
        question: 'Can two rows in the same table share the same PRIMARY KEY?',
        options: ['No — every id must be unique and not NULL', 'Yes — duplicates are fine', 'Only if team differs'],
        correctIndex: 0,
        explanation: 'A Primary Key uniquely identifies every row and forbids NULL.',
      },
    },
    {
      id: 'sql-m1-l3-types-null',
      moduleId: 'sql-m1-fundamentals',
      order: 3,
      title: 'Empty Cells (NULL)',
      shortTitle: 'NULL (empty cells)',
      duration: '3 min',
      tagline: 'NULL means "no value yet". It is not 0 and not empty text—always check it with IS NULL.',
      analogy: {
        title: 'Blank Line on a Form',
        body: 'An open alert has fixed_at = NULL because it has not been fixed yet. Once fixed, you write the time.',
      },
      keyTakeaways: [
        'NULL means missing or unknown—not zero.',
        'WHERE col = NULL returns 0 rows; use IS NULL.',
        'Use IS NOT NULL to list rows that already have a value.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'find_null.sql',
        sql: `SELECT id, app, level, fixed_at\nFROM alerts\nWHERE fixed_at IS NULL;`,
        tables: [
          {
            id: 'alerts',
            name: 'alerts',
            role: 'b',
            pkColumn: 'id',
            columns: ['id', 'app', 'level', 'fixed_at'],
            rows: [
              { id: 'r1', cells: [1, 'Login', 'high', null] },
              { id: 'r2', cells: [2, 'Chat', 'low', '10:30'] },
              { id: 'r3', cells: [3, 'Search', 'high', null] },
              { id: 'r4', cells: [4, 'Upload', 'low', '11:15'] },
              { id: 'r5', cells: [5, 'Billing', 'high', null] },
              { id: 'r6', cells: [6, 'Alerts', 'low', '12:00'] },
            ],
          },
        ],
        steps: [
          {
            title: 'Spot the blank cells',
            caption: 'Three alerts already have a fix time. Three are still blank (NULL).',
            activeLines: [],
            activeCols: { alerts: ['fixed_at'] },
            result: { columns: ['id', 'app', 'level', 'fixed_at'], rows: [], emptyNote: 'Checking which alerts are open...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Why "= NULL" fails',
            caption: 'If you wrote WHERE fixed_at = NULL, SQL treats unknown = unknown as FALSE and returns 0 rows.',
            activeLines: [2],
            rowStates: { alerts: { r1: 'dim', r2: 'dim', r3: 'dim', r4: 'dim', r5: 'dim', r6: 'dim' } },
            result: { columns: ['id', 'app', 'level', 'fixed_at'], rows: [], emptyNote: '0 rows returned when using "= NULL"!' },
            badge: 'TRAP',
          },
          {
            title: 'IS NULL catches all 3 open alerts',
            caption: 'Login, Search, and Billing match fixed_at IS NULL and light up immediately.',
            activeLines: [3],
            rowStates: { alerts: { r1: 'matched', r2: 'dim', r3: 'matched', r4: 'dim', r5: 'matched', r6: 'dim' } },
            result: {
              columns: ['id', 'app', 'level', 'fixed_at'],
              rows: [
                { id: 'o1', cells: [1, 'Login', 'high', null], state: 'new', fillCols: [3] },
                { id: 'o3', cells: [3, 'Search', 'high', null], state: 'new', fillCols: [3] },
                { id: 'o5', cells: [5, 'Billing', 'high', null], state: 'new', fillCols: [3] },
              ],
            },
            badge: '3 OPEN',
          },
          {
            title: 'Open alerts rendered in UI',
            caption: 'Your on-call screen lists just the 3 alerts still waiting for a fix.',
            activeLines: [1],
            rowStates: { alerts: { r1: 'matched', r2: 'dim', r3: 'matched', r4: 'dim', r5: 'matched', r6: 'dim' } },
            result: {
              columns: ['id', 'app', 'level', 'fixed_at'],
              rows: [
                { id: 'o1', cells: [1, 'Login', 'high', null] },
                { id: 'o3', cells: [3, 'Search', 'high', null] },
                { id: 'o5', cells: [5, 'Billing', 'high', null] },
              ],
            },
            app: {
              title: 'Open Alerts',
              endpoint: 'ops.app/alerts?open=true',
              items: [
                { title: 'Login', meta: 'high · open', badge: 'OPEN', tone: 'warn' },
                { title: 'Search', meta: 'high · open', badge: 'OPEN', tone: 'warn' },
                { title: 'Billing', meta: 'high · open', badge: 'OPEN', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'find_null.sql',
        snippet: `SELECT id, app, level\nFROM alerts\nWHERE fixed_at IS NULL;`,
        note: 'To see fixed alerts instead, write WHERE fixed_at IS NOT NULL.',
      },
      quiz: {
        question: 'How do you find rows where fixed_at is empty?',
        options: ['WHERE fixed_at IS NULL', 'WHERE fixed_at = NULL', 'WHERE fixed_at = 0'],
        correctIndex: 0,
        explanation: 'SQL uses IS NULL to test for missing values.',
      },
    },
    {
      id: 'sql-m1-l4-constraints',
      moduleId: 'sql-m1-fundamentals',
      order: 4,
      title: 'Simple Table Rules',
      shortTitle: 'Table rules',
      duration: '3 min',
      tagline: 'Add short rules on each column so bad data bounces right at the door.',
      analogy: {
        title: 'Guardrail at the Door',
        body: 'Tell the table once that speed cannot be negative or names cannot repeat—SQL checks every write forever.',
      },
      keyTakeaways: [
        'NOT NULL stops missing required values.',
        'UNIQUE stops duplicate names.',
        'CHECK stops impossible numbers like -10.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'rules.sql',
        sql: `CREATE TABLE apps (\n  id INT PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE,\n  speed_ms INT CHECK (speed_ms >= 0)\n);`,
        tables: [
          {
            id: 'incoming',
            name: 'incoming',
            role: 'a',
            columns: ['id', 'name', 'speed_ms'],
            rows: [
              { id: 'w1', cells: [1, 'Docs', 25] },
              { id: 'w2', cells: [2, 'Docs', 40] },
              { id: 'w3', cells: [3, null, 20] },
              { id: 'w4', cells: [4, 'Cache', -10] },
              { id: 'w5', cells: [5, 'Queue', 55] },
            ],
          },
        ],
        steps: [
          {
            title: '5 rows try to enter',
            caption: 'Each incoming row gets tested against every column rule one by one.',
            activeLines: [1, 2, 3, 4],
            result: { columns: ['id', 'name', 'speed_ms'], rows: [], emptyNote: 'Checking 5 incoming rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Row 1 (Docs) & Row 5 (Queue) pass',
            caption: 'Both have unique IDs, non-empty unique names, and speed_ms >= 0.',
            activeLines: [2, 3, 4],
            rowStates: { incoming: { w1: 'matched', w2: 'idle', w3: 'idle', w4: 'idle', w5: 'matched' } },
            result: {
              columns: ['id', 'name', 'speed_ms'],
              rows: [
                { id: 'ok1', cells: [1, 'Docs', 25], state: 'new' },
                { id: 'ok5', cells: [5, 'Queue', 55], state: 'new' },
              ],
            },
            badge: '2 SAVED',
          },
          {
            title: '3 bad rows bounce immediately',
            caption: 'Duplicate name ("Docs"), blank name (NULL), and negative speed (-10) are all rejected.',
            activeLines: [3, 4],
            rowStates: { incoming: { w1: 'matched', w2: 'shake', w3: 'shake', w4: 'shake', w5: 'matched' } },
            result: {
              columns: ['row', 'rule_broken'],
              rows: [
                { id: 'b2', cells: ['id=2 Docs', 'UNIQUE name'], state: 'shake' },
                { id: 'b3', cells: ['id=3 NULL', 'NOT NULL name'], state: 'shake' },
                { id: 'b4', cells: ['id=4 -10', 'CHECK speed_ms >= 0'], state: 'shake' },
              ],
            },
            badge: '3 BLOCKED',
          },
          {
            title: 'Only clean rows live in your app',
            caption: 'Your UI never has to worry about negative speeds or missing titles.',
            activeLines: [1],
            rowStates: { incoming: { w1: 'matched', w2: 'dim', w3: 'dim', w4: 'dim', w5: 'matched' } },
            result: {
              columns: ['id', 'name', 'speed_ms'],
              rows: [
                { id: 'ok1', cells: [1, 'Docs', 25] },
                { id: 'ok5', cells: [5, 'Queue', 55] },
              ],
            },
            app: {
              title: 'Clean Registry',
              items: [
                { title: 'Docs', meta: '25ms', badge: 'valid', tone: 'ok' },
                { title: 'Queue', meta: '55ms', badge: 'valid', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'rules.sql',
        snippet: `CREATE TABLE apps (\n  id INT PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE,\n  speed_ms INT CHECK (speed_ms >= 0)\n);`,
      },
      quiz: {
        question: 'Which rule stops someone from saving speed_ms = -10?',
        options: ['CHECK (speed_ms >= 0)', 'NOT NULL', 'TEXT'],
        correctIndex: 0,
        explanation: 'CHECK rejects any row that fails your condition.',
      },
    },
  ],
};
