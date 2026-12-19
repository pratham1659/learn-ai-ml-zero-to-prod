import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const APPS_FK: SqlTableDef = {
  id: 'apps',
  name: 'apps',
  role: 'a',
  pkColumn: 'id',
  fkColumns: ['team_id'],
  columns: ['id', 'name', 'team_id'],
  rows: [
    { id: 'a1', cells: [1, 'Login', 10] },
    { id: 'a2', cells: [2, 'Search', 20] },
    { id: 'a3', cells: [3, 'Chat', 10] },
    { id: 'a4', cells: [4, 'Billing', 30] },
    { id: 'a5', cells: [5, 'Upload', 20] },
    { id: 'a6', cells: [6, 'OldJob', null] },
  ],
};

const TEAMS: SqlTableDef = {
  id: 'teams',
  name: 'teams',
  role: 'b',
  pkColumn: 'id',
  columns: ['id', 'team', 'channel'],
  rows: [
    { id: 't1', cells: [10, 'Core', '#core'] },
    { id: 't2', cells: [20, 'Data', '#data'] },
    { id: 't3', cells: [30, 'Pay', '#pay'] },
    { id: 't4', cells: [40, 'Docs', '#docs'] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule04: Module = {
  id: 'sql-m4-joins',
  order: 4,
  title: 'Connecting Tables (Joins)',
  shortTitle: 'Joins',
  description: 'Keep data tidy in two tables and watch rows pair up with live dashed links across INNER, LEFT, and middle-table joins.',
  tone: 'mint',
  lessons: [
    {
      id: 'sql-m4-l1-foreign-keys',
      moduleId: 'sql-m4-joins',
      order: 1,
      title: 'How Two Tables Link',
      shortTitle: 'How tables link',
      duration: '3 min',
      tagline: 'Instead of repeating team names and channels on every app row, store team_id and link to teams.',
      analogy: {
        title: 'Pointing by Number',
        body: 'Login and Chat both store team_id = 10. That number points straight to Core (#core) in the teams table.',
      },
      keyTakeaways: [
        'One team can own many apps.',
        'team_id is a Foreign Key pointing to teams.id.',
        'Rename #core once in teams and every linked app stays updated.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'link_tables.sql',
        sql: `SELECT apps.name, teams.team, teams.channel\nFROM apps\nJOIN teams ON apps.team_id = teams.id;`,
        tables: [APPS_FK, TEAMS],
        steps: [
          {
            title: 'Two separate tidy tables',
            caption: 'apps stores app names + team_id. teams stores team name + Slack channel.',
            activeLines: [],
            result: { columns: ['name', 'team', 'channel'], rows: [], emptyNote: 'No join run yet.' },
            badge: 'CONCEPT',
          },
          {
            title: 'Follow team_id = 10 to Core',
            caption: 'Both Login and Chat point to the exact same row (id=10) in teams.',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'apps', fromRowId: 'a1', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a3', toTable: 'teams', toRowId: 't1', tone: 'c' },
            ],
            rowStates: {
              apps: { a1: 'active', a3: 'active', a2: 'dim', a4: 'dim', a5: 'dim', a6: 'dim' },
              teams: { t1: 'active', t2: 'dim', t3: 'dim', t4: 'dim' },
            },
            result: {
              columns: ['name', 'team', 'channel'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core', '#core'], state: 'new' },
                { id: 'r3', cells: ['Chat', 'Core', '#core'], state: 'new' },
              ],
            },
            badge: '1 → MANY',
          },
          {
            title: 'Match Data & Pay pairs too',
            caption: 'Search & Upload link to Data (#data); Billing links to Pay (#pay).',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'apps', fromRowId: 'a1', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a3', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a2', toTable: 'teams', toRowId: 't2', tone: 'b' },
              { fromTable: 'apps', fromRowId: 'a5', toTable: 'teams', toRowId: 't2', tone: 'b' },
              { fromTable: 'apps', fromRowId: 'a4', toTable: 'teams', toRowId: 't3', tone: 'a' },
            ],
            rowStates: {
              apps: { a1: 'matched', a2: 'matched', a3: 'matched', a4: 'matched', a5: 'matched', a6: 'dim' },
              teams: { t1: 'matched', t2: 'matched', t3: 'matched', t4: 'dim' },
            },
            result: {
              columns: ['name', 'team', 'channel'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core', '#core'] },
                { id: 'r2', cells: ['Search', 'Data', '#data'], state: 'new' },
                { id: 'r3', cells: ['Chat', 'Core', '#core'] },
                { id: 'r4', cells: ['Billing', 'Pay', '#pay'], state: 'new' },
                { id: 'r5', cells: ['Upload', 'Data', '#data'], state: 'new' },
              ],
            },
            badge: '5 PAIRED',
          },
          {
            title: 'Combined view ready in app',
            caption: 'No duplicate Slack channels stored anywhere—yet the UI displays every app with its channel.',
            activeLines: [1],
            result: {
              columns: ['name', 'team', 'channel'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core', '#core'] },
                { id: 'r2', cells: ['Search', 'Data', '#data'] },
                { id: 'r3', cells: ['Chat', 'Core', '#core'] },
                { id: 'r4', cells: ['Billing', 'Pay', '#pay'] },
                { id: 'r5', cells: ['Upload', 'Data', '#data'] },
              ],
            },
            app: {
              title: 'Team Directory',
              items: [
                { title: 'Login', meta: 'Core', badge: '#core', tone: 'a' },
                { title: 'Search', meta: 'Data', badge: '#data', tone: 'b' },
                { title: 'Billing', meta: 'Pay', badge: '#pay', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'link_tables.sql',
        snippet: `SELECT apps.name, teams.team, teams.channel\nFROM apps\nJOIN teams ON apps.team_id = teams.id;`,
      },
      quiz: {
        question: 'What does ON apps.team_id = teams.id do?',
        options: ['Tells SQL which column links the two tables', 'Deletes unmatched rows forever', 'Sorts alphabetically'],
        correctIndex: 0,
        explanation: 'The ON line defines how rows from both tables pair up.',
      },
    },
    {
      id: 'sql-m4-l2-inner-join',
      moduleId: 'sql-m4-joins',
      order: 2,
      title: 'INNER JOIN (Matches Only)',
      shortTitle: 'INNER JOIN',
      duration: '3 min',
      tagline: 'INNER JOIN keeps ONLY rows that have a partner in BOTH tables—unmatched rows drop out.',
      analogy: {
        title: 'Strict Pairing',
        body: 'OldJob has no team (NULL) and Docs has no apps yet. INNER JOIN leaves both out.',
      },
      keyTakeaways: [
        'JOIN and INNER JOIN mean the exact same thing.',
        'Unmatched rows on either side are excluded.',
        'Use INNER JOIN when you only want complete pairs.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'inner_join.sql',
        sql: `SELECT apps.name, teams.team\nFROM apps\nINNER JOIN teams ON apps.team_id = teams.id;`,
        tables: [APPS_FK, TEAMS],
        steps: [
          {
            title: 'Start with 6 apps and 4 teams',
            caption: 'Notice OldJob has team_id = NULL, and Docs (id=40) owns 0 apps.',
            activeLines: [2],
            rowStates: {
              apps: { a6: 'active' },
              teams: { t4: 'active' },
            },
            result: { columns: ['name', 'team'], rows: [], emptyNote: 'Checking pairs...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Pair all matching IDs',
            caption: '5 apps match 3 teams cleanly across the dashed links.',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'apps', fromRowId: 'a1', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a2', toTable: 'teams', toRowId: 't2', tone: 'b' },
              { fromTable: 'apps', fromRowId: 'a3', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a4', toTable: 'teams', toRowId: 't3', tone: 'a' },
              { fromTable: 'apps', fromRowId: 'a5', toTable: 'teams', toRowId: 't2', tone: 'b' },
            ],
            rowStates: {
              apps: { a1: 'matched', a2: 'matched', a3: 'matched', a4: 'matched', a5: 'matched', a6: 'dropped' },
              teams: { t1: 'matched', t2: 'matched', t3: 'matched', t4: 'dropped' },
            },
            result: {
              columns: ['name', 'team'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core'], state: 'new' },
                { id: 'r2', cells: ['Search', 'Data'], state: 'new' },
                { id: 'r3', cells: ['Chat', 'Core'], state: 'new' },
                { id: 'r4', cells: ['Billing', 'Pay'], state: 'new' },
                { id: 'r5', cells: ['Upload', 'Data'], state: 'new' },
              ],
            },
            badge: '5 MATCHED',
          },
          {
            title: 'Both unmatched rows drop out',
            caption: 'OldJob (NULL) and Docs (no apps) are crossed out because they have no partner.',
            activeLines: [3],
            rowStates: {
              apps: { a1: 'matched', a2: 'matched', a3: 'matched', a4: 'matched', a5: 'matched', a6: 'dropped' },
              teams: { t1: 'matched', t2: 'matched', t3: 'matched', t4: 'dropped' },
            },
            result: {
              columns: ['name', 'team'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core'] },
                { id: 'r2', cells: ['Search', 'Data'] },
                { id: 'r3', cells: ['Chat', 'Core'] },
                { id: 'r4', cells: ['Billing', 'Pay'] },
                { id: 'r5', cells: ['Upload', 'Data'] },
              ],
            },
            badge: '2 DROPPED',
          },
          {
            title: 'Only assigned apps appear',
            caption: 'Your page receives 5 crisp, complete rows—zero NULL gaps.',
            activeLines: [1],
            result: {
              columns: ['name', 'team'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core'] },
                { id: 'r2', cells: ['Search', 'Data'] },
                { id: 'r3', cells: ['Chat', 'Core'] },
                { id: 'r4', cells: ['Billing', 'Pay'] },
                { id: 'r5', cells: ['Upload', 'Data'] },
              ],
            },
            app: {
              title: 'Assigned Apps',
              items: [
                { title: 'Login', meta: 'owner: Core', badge: 'Core', tone: 'a' },
                { title: 'Search', meta: 'owner: Data', badge: 'Data', tone: 'b' },
                { title: 'Billing', meta: 'owner: Pay', badge: 'Pay', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'inner_join.sql',
        snippet: `SELECT apps.name, teams.team\nFROM apps\nINNER JOIN teams ON apps.team_id = teams.id;`,
      },
      quiz: {
        question: 'Does INNER JOIN include OldJob when its team_id is NULL?',
        options: ['No — it is left out', 'Yes — with team = NULL', 'Yes — paired with every team'],
        correctIndex: 0,
        explanation: 'INNER JOIN returns only rows that match on both sides.',
      },
    },
    {
      id: 'sql-m4-l3-left-join',
      moduleId: 'sql-m4-joins',
      order: 3,
      title: 'LEFT JOIN (Keep Every App)',
      shortTitle: 'LEFT JOIN',
      duration: '3 min',
      tagline: 'LEFT JOIN keeps ALL rows from the left table—filling missing right-side columns with NULL.',
      analogy: {
        title: 'Never Drop an App',
        body: 'OldJob stays visible with team = NULL so you catch unowned apps right away.',
      },
      keyTakeaways: [
        'Every row from the left table (apps) always stays.',
        'Unmatched rows get NULL on the right.',
        'Add WHERE teams.id IS NULL to list ONLY unowned apps.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'left_join.sql',
        sql: `SELECT apps.name, teams.team\nFROM apps\nLEFT JOIN teams ON apps.team_id = teams.id;`,
        tables: [APPS_FK, TEAMS],
        steps: [
          {
            title: 'Start with all 6 left rows',
            caption: 'LEFT JOIN promises to return all 6 apps—no exceptions.',
            activeLines: [2],
            result: { columns: ['name', 'team'], rows: [], emptyNote: 'Keeping every row in apps...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Match the 5 owned apps',
            caption: 'Login, Search, Chat, Billing, and Upload pair cleanly with their teams.',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'apps', fromRowId: 'a1', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a2', toTable: 'teams', toRowId: 't2', tone: 'b' },
              { fromTable: 'apps', fromRowId: 'a3', toTable: 'teams', toRowId: 't1', tone: 'c' },
              { fromTable: 'apps', fromRowId: 'a4', toTable: 'teams', toRowId: 't3', tone: 'a' },
              { fromTable: 'apps', fromRowId: 'a5', toTable: 'teams', toRowId: 't2', tone: 'b' },
            ],
            rowStates: {
              apps: { a1: 'matched', a2: 'matched', a3: 'matched', a4: 'matched', a5: 'matched', a6: 'active' },
              teams: { t1: 'matched', t2: 'matched', t3: 'matched', t4: 'dim' },
            },
            result: {
              columns: ['name', 'team'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core'] },
                { id: 'r2', cells: ['Search', 'Data'] },
                { id: 'r3', cells: ['Chat', 'Core'] },
                { id: 'r4', cells: ['Billing', 'Pay'] },
                { id: 'r5', cells: ['Upload', 'Data'] },
              ],
            },
            badge: '5 PAIRED',
          },
          {
            title: 'Keep OldJob with NULL',
            caption: 'OldJob has no matching team, so SQL keeps it and fills team with NULL.',
            activeLines: [3],
            rowStates: {
              apps: { a1: 'dim', a2: 'dim', a3: 'dim', a4: 'dim', a5: 'dim', a6: 'active' },
              teams: { t1: 'dim', t2: 'dim', t3: 'dim', t4: 'dim' },
            },
            result: {
              columns: ['name', 'team'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core'] },
                { id: 'r2', cells: ['Search', 'Data'] },
                { id: 'r3', cells: ['Chat', 'Core'] },
                { id: 'r4', cells: ['Billing', 'Pay'] },
                { id: 'r5', cells: ['Upload', 'Data'] },
                { id: 'r6', cells: ['OldJob', null], state: 'new', fillCols: [1] },
              ],
            },
            badge: 'NULL KEPT',
          },
          {
            title: 'Spot unowned apps instantly',
            caption: 'All 6 apps render—and OldJob clearly flags itself as unassigned.',
            activeLines: [1],
            result: {
              columns: ['name', 'team'],
              rows: [
                { id: 'r1', cells: ['Login', 'Core'] },
                { id: 'r2', cells: ['Search', 'Data'] },
                { id: 'r3', cells: ['Chat', 'Core'] },
                { id: 'r4', cells: ['Billing', 'Pay'] },
                { id: 'r5', cells: ['Upload', 'Data'] },
                { id: 'r6', cells: ['OldJob', null], fillCols: [1] },
              ],
            },
            app: {
              title: 'All 6 Apps',
              items: [
                { title: 'Login', meta: 'Core', badge: 'ok', tone: 'ok' },
                { title: 'Search', meta: 'Data', badge: 'ok', tone: 'ok' },
                { title: 'OldJob', meta: 'team: NULL', badge: 'no owner', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'left_join.sql',
        snippet: `SELECT apps.name, teams.team\nFROM apps\nLEFT JOIN teams ON apps.team_id = teams.id;\n-- unowned only: ADD WHERE teams.id IS NULL`,
      },
      quiz: {
        question: 'In LEFT JOIN, what appears on the right when a left row has no match?',
        options: ['NULL', '0', 'An error'],
        correctIndex: 0,
        explanation: 'Unmatched left rows are kept with NULL filling the right-table columns.',
      },
    },
    {
      id: 'sql-m4-l4-self-m2m',
      moduleId: 'sql-m4-joins',
      order: 4,
      title: 'Join Through a Middle Table',
      shortTitle: 'Many-to-many',
      duration: '3 min',
      tagline: 'When apps depend on each other in pairs, store simple (from_id, to_id) pairs in a tiny middle table.',
      analogy: {
        title: 'List of Arrows',
        body: 'Each row in links draws one arrow: Login → Search, Login → Chat, Billing → Login.',
      },
      keyTakeaways: [
        'A middle table holds one simple ID pair per row.',
        'Alias apps twice (a and b) to turn both IDs into names.',
        'Never stuff comma-separated IDs inside one text column.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'pairs.sql',
        sql: `SELECT a.name AS app, b.name AS uses\nFROM links\nJOIN apps a ON links.from_id = a.id\nJOIN apps b ON links.to_id = b.id;`,
        tables: [
          {
            id: 'links',
            name: 'links',
            role: 'c',
            columns: ['from_id', 'to_id'],
            rows: [
              { id: 'l1', cells: [1, 2] },
              { id: 'l2', cells: [1, 3] },
              { id: 'l3', cells: [4, 1] },
              { id: 'l4', cells: [2, 5] },
            ],
          },
          APPS_FK,
        ],
        steps: [
          {
            title: 'Middle table stores 4 ID pairs',
            caption: 'Numbers are tidy to store, but hard for humans to read directly.',
            activeLines: [2],
            result: { columns: ['app', 'uses'], rows: [], emptyNote: 'Resolving 4 ID pairs...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Join 1: resolve from_id (alias a)',
            caption: 'from_id looks up the caller app name via alias a.',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'links', fromRowId: 'l1', toTable: 'apps', toRowId: 'a1', tone: 'a' },
              { fromTable: 'links', fromRowId: 'l3', toTable: 'apps', toRowId: 'a4', tone: 'a' },
            ],
            result: {
              columns: ['app', 'to_id'],
              rows: [
                { id: 'p1', cells: ['Login', 2] },
                { id: 'p2', cells: ['Login', 3] },
                { id: 'p3', cells: ['Billing', 1] },
                { id: 'p4', cells: ['Search', 5] },
              ],
            },
            badge: 'JOIN 1',
          },
          {
            title: 'Join 2: resolve to_id (alias b)',
            caption: 'to_id looks up the target app name via alias b.',
            activeLines: [4],
            joinLinks: [
              { fromTable: 'links', fromRowId: 'l1', toTable: 'apps', toRowId: 'a2', tone: 'b' },
              { fromTable: 'links', fromRowId: 'l4', toTable: 'apps', toRowId: 'a5', tone: 'b' },
            ],
            result: {
              columns: ['app', 'uses'],
              rows: [
                { id: 'r1', cells: ['Login', 'Search'], state: 'new' },
                { id: 'r2', cells: ['Login', 'Chat'], state: 'new' },
                { id: 'r3', cells: ['Billing', 'Login'], state: 'new' },
                { id: 'r4', cells: ['Search', 'Upload'], state: 'new' },
              ],
            },
            badge: 'JOIN 2',
          },
          {
            title: 'Readable dependency map',
            caption: 'Two quick joins turned raw numbers into clear app → app arrows.',
            activeLines: [1],
            result: {
              columns: ['app', 'uses'],
              rows: [
                { id: 'r1', cells: ['Login', 'Search'] },
                { id: 'r2', cells: ['Login', 'Chat'] },
                { id: 'r3', cells: ['Billing', 'Login'] },
                { id: 'r4', cells: ['Search', 'Upload'] },
              ],
            },
            app: {
              title: 'App Links',
              items: [
                { title: 'Login → Search', meta: 'dependency', badge: 'link', tone: 'a' },
                { title: 'Billing → Login', meta: 'dependency', badge: 'link', tone: 'b' },
                { title: 'Search → Upload', meta: 'dependency', badge: 'link', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'pairs.sql',
        snippet: `SELECT a.name AS app, b.name AS uses\nFROM links\nJOIN apps a ON links.from_id = a.id\nJOIN apps b ON links.to_id = b.id;`,
      },
      quiz: {
        question: 'Why use a tiny 2-column table for many-to-many links?',
        options: ['It keeps every link clean, searchable, and easy to edit', 'SQL forbids text columns', 'It speeds up CSS'],
        correctIndex: 0,
        explanation: 'A middle (junction) table stores one clean pair per row.',
      },
    },
  ],
};
