import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const ALERTS: SqlTableDef = {
  id: 'alerts',
  name: 'alerts',
  role: 'b',
  pkColumn: 'id',
  columns: ['id', 'team', 'level', 'mins'],
  rows: [
    { id: 'r1', cells: [1, 'Core', 'high', 40] },
    { id: 'r2', cells: [2, 'Core', 'low', 10] },
    { id: 'r3', cells: [3, 'Pay', 'high', 50] },
    { id: 'r4', cells: [4, 'Pay', 'high', 30] },
    { id: 'r5', cells: [5, 'Data', 'low', 20] },
    { id: 'r6', cells: [6, 'Data', 'high', 30] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule05: Module = {
  id: 'sql-m5-aggregation',
  order: 5,
  title: 'Counting & Totals',
  shortTitle: 'Counting & Totals',
  description: 'Roll rows into simple counts, sums, and averages—overall, per team, filtered with HAVING, or side by side with FILTER.',
  tone: 'sage',
  lessons: [
    {
      id: 'sql-m5-l1-aggregates',
      moduleId: 'sql-m5-aggregation',
      order: 1,
      title: 'COUNT, SUM, AVG & MAX',
      shortTitle: 'COUNT & SUM',
      duration: '3 min',
      tagline: 'Collapse many alert rows into one instant scoreboard row.',
      analogy: {
        title: 'Quick Scoreboard',
        body: '6 rows collapse into: 6 total alerts, 180 total mins, 30 avg mins, 50 max mins.',
      },
      keyTakeaways: [
        'COUNT(*) counts rows; SUM adds numbers; AVG finds the mean.',
        'MIN and MAX pick the smallest and biggest values.',
        'All aggregates return 1 summary row when there is no GROUP BY.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'totals.sql',
        sql: `SELECT\n  COUNT(*) AS alerts,\n  SUM(mins) AS total_mins,\n  AVG(mins) AS avg_mins,\n  MAX(mins) AS worst_min\nFROM alerts;`,
        tables: [ALERTS],
        steps: [
          {
            title: '6 alert rows sit in the table',
            caption: 'Each row records one alert and how many minutes it lasted.',
            activeLines: [],
            result: { columns: ['alerts', 'total_mins', 'avg_mins', 'worst_min'], rows: [], emptyNote: 'Ready to total 6 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Gather all 6 rows together',
            caption: 'Without GROUP BY, every row joins one single pile.',
            activeLines: [6],
            rowStates: { alerts: { r1: 'active', r2: 'active', r3: 'active', r4: 'active', r5: 'active', r6: 'active' } },
            result: { columns: ['alerts', 'total_mins', 'avg_mins', 'worst_min'], rows: [], emptyNote: '40 + 10 + 50 + 30 + 20 + 30...' },
            badge: 'COLLECT',
          },
          {
            title: 'Roll into 1 summary row',
            caption: 'Count = 6, Sum = 180 mins, Avg = 30 mins, Worst = 50 mins.',
            activeLines: [1, 2, 3, 4, 5],
            result: {
              columns: ['alerts', 'total_mins', 'avg_mins', 'worst_min'],
              rows: [{ id: 's1', cells: [6, 180, 30, 50], state: 'new', flashCols: [0, 1, 2, 3] }],
            },
            badge: '6 → 1 ROW',
          },
          {
            title: 'KPI cards appear in your dashboard',
            caption: 'One tiny query drives your entire weekly summary header.',
            activeLines: [2, 3, 4, 5],
            result: {
              columns: ['alerts', 'total_mins', 'avg_mins', 'worst_min'],
              rows: [{ id: 's1', cells: [6, 180, 30, 50] }],
            },
            app: {
              title: 'Weekly Summary',
              items: [
                { title: 'Total alerts', meta: 'this week', badge: '6', tone: 'a' },
                { title: 'Total downtime', meta: 'all teams', badge: '180m', tone: 'b' },
                { title: 'Worst alert', meta: 'Pay team', badge: '50m', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'totals.sql',
        snippet: `SELECT\n  COUNT(*) AS alerts,\n  SUM(mins) AS total_mins,\n  AVG(mins) AS avg_mins,\n  MAX(mins) AS worst_min\nFROM alerts;`,
      },
      quiz: {
        question: 'Which function adds up all values in the mins column?',
        options: ['SUM(mins)', 'COUNT(*)', 'ORDER BY mins'],
        correctIndex: 0,
        explanation: 'SUM adds numeric values across rows.',
      },
    },
    {
      id: 'sql-m5-l2-group-by',
      moduleId: 'sql-m5-aggregation',
      order: 2,
      title: 'Totals per Team (GROUP BY)',
      shortTitle: 'GROUP BY',
      duration: '3 min',
      tagline: 'Split rows into piles by team, add up each pile, and rank biggest first.',
      analogy: {
        title: 'Three Team Buckets',
        body: 'Pay: 50 + 30 = 80m. Core: 40 + 10 = 50m. Data: 20 + 30 = 50m.',
      },
      keyTakeaways: [
        'GROUP BY team emits one summary row per team.',
        'Any non-total column in SELECT must also be in GROUP BY.',
        'Add ORDER BY total DESC to rank highest first.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'group_by.sql',
        sql: `SELECT team, SUM(mins) AS total\nFROM alerts\nGROUP BY team\nORDER BY total DESC;`,
        tables: [ALERTS],
        steps: [
          {
            title: 'Start with 6 ungrouped rows',
            caption: 'Core, Pay, and Data alerts are mixed together.',
            activeLines: [2],
            result: { columns: ['team', 'total'], rows: [], emptyNote: 'Grouping by team...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Sort rows into 3 team buckets',
            caption: 'Rows sharing the same team name cluster together.',
            activeLines: [3],
            rowStates: { alerts: { r1: 'active', r2: 'active', r3: 'matched', r4: 'matched', r5: 'idle', r6: 'idle' } },
            result: { columns: ['team', 'total'], rows: [], emptyNote: 'Pay (2) · Core (2) · Data (2)' },
            badge: '3 BUCKETS',
          },
          {
            title: 'Sum mins inside each bucket',
            caption: 'Pay adds to 80m; Core adds to 50m; Data adds to 50m.',
            activeLines: [1, 4],
            result: {
              columns: ['team', 'total'],
              rows: [
                { id: 'p', cells: ['Pay', 80], state: 'new', barPct: 100 },
                { id: 'c', cells: ['Core', 50], state: 'new', barPct: 63 },
                { id: 'd', cells: ['Data', 50], state: 'new', barPct: 63 },
              ],
            },
            badge: 'SUMMED',
          },
          {
            title: 'Team leaderboard ready',
            caption: '6 raw rows turned into a crystal-clear 3-team ranking.',
            activeLines: [4],
            result: {
              columns: ['team', 'total'],
              rows: [
                { id: 'p', cells: ['Pay', 80], barPct: 100 },
                { id: 'c', cells: ['Core', 50], barPct: 63 },
                { id: 'd', cells: ['Data', 50], barPct: 63 },
              ],
            },
            app: {
              title: 'Downtime by Team',
              items: [
                { title: 'Pay', meta: '2 alerts', badge: '80m', tone: 'warn' },
                { title: 'Core', meta: '2 alerts', badge: '50m', tone: 'c' },
                { title: 'Data', meta: '2 alerts', badge: '50m', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'group_by.sql',
        snippet: `SELECT team, SUM(mins) AS total\nFROM alerts\nGROUP BY team\nORDER BY total DESC;`,
      },
      quiz: {
        question: 'How many rows does GROUP BY team return when there are 3 teams?',
        options: ['3 rows — one per team', '6 rows — one per alert', '1 row total'],
        correctIndex: 0,
        explanation: 'GROUP BY emits one summary row per unique group value.',
      },
    },
    {
      id: 'sql-m5-l3-having-vs-where',
      moduleId: 'sql-m5-aggregation',
      order: 3,
      title: 'Filter Groups with HAVING',
      shortTitle: 'HAVING vs WHERE',
      duration: '3 min',
      tagline: 'WHERE drops rows BEFORE counting. HAVING drops totals AFTER counting.',
      analogy: {
        title: 'Two Simple Gates',
        body: 'Gate 1 (WHERE) keeps only high alerts. Gate 2 (HAVING) keeps only teams whose total is above 45 mins.',
      },
      keyTakeaways: [
        'WHERE checks raw columns like level = "high".',
        'HAVING checks totals like SUM(mins) > 45.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'having.sql',
        sql: `SELECT team, SUM(mins) AS total\nFROM alerts\nWHERE level = 'high'\nGROUP BY team\nHAVING SUM(mins) > 45;`,
        tables: [ALERTS],
        steps: [
          {
            title: 'Gate 1: WHERE keeps only high alerts',
            caption: 'Low alerts (Core 10m, Data 20m) drop out before grouping.',
            activeLines: [3],
            rowStates: { alerts: { r1: 'active', r2: 'dropped', r3: 'matched', r4: 'matched', r5: 'dropped', r6: 'active' } },
            result: { columns: ['team', 'total'], rows: [], emptyNote: '4 high alerts left...' },
            badge: 'WHERE',
          },
          {
            title: 'GROUP BY sums each team',
            caption: 'Now Pay = 80m, Core = 40m, and Data = 30m.',
            activeLines: [4],
            result: {
              columns: ['team', 'total'],
              rows: [
                { id: 'p', cells: ['Pay', 80], barPct: 100 },
                { id: 'c', cells: ['Core', 40], barPct: 50, state: 'dim' },
                { id: 'd', cells: ['Data', 30], barPct: 38, state: 'dim' },
              ],
            },
            badge: 'GROUPED',
          },
          {
            title: 'Gate 2: HAVING keeps total > 45',
            caption: 'Core (40m) and Data (30m) drop out. Only Pay (80m) stays.',
            activeLines: [5],
            result: {
              columns: ['team', 'total'],
              rows: [{ id: 'p', cells: ['Pay', 80], state: 'new', barPct: 100, flashCols: [1] }],
            },
            badge: 'HAVING',
          },
          {
            title: 'Action card for Pay team',
            caption: 'The summary shows only the team that crossed your threshold.',
            activeLines: [1, 5],
            result: {
              columns: ['team', 'total'],
              rows: [{ id: 'p', cells: ['Pay', 80], barPct: 100 }],
            },
            app: {
              title: 'Over 45m Threshold',
              items: [{ title: 'Pay', meta: '2 high alerts', badge: '80m', tone: 'warn' }],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'having.sql',
        snippet: `SELECT team, SUM(mins) AS total\nFROM alerts\nWHERE level = 'high'\nGROUP BY team\nHAVING SUM(mins) > 45;`,
      },
      comparison: {
        headers: ['Word', 'When it runs', 'Example'],
        rows: [
          ['WHERE', 'Before grouping', "WHERE level = 'high'"],
          ['HAVING', 'After grouping', 'HAVING SUM(mins) > 45'],
        ],
      },
      quiz: {
        question: 'Which word filters a SUM(...) or COUNT(...) total?',
        options: ['HAVING', 'WHERE', 'FROM'],
        correctIndex: 0,
        explanation: 'HAVING runs after GROUP BY, so totals are ready to check.',
      },
    },
    {
      id: 'sql-m5-l4-filter-clause',
      moduleId: 'sql-m5-aggregation',
      order: 4,
      title: 'Count Two Things at Once (FILTER)',
      shortTitle: 'FILTER',
      duration: '3 min',
      tagline: 'Use FILTER (WHERE ...) to show total alerts AND high alerts side by side in one clean query.',
      analogy: {
        title: 'Two Tallies in One Pass',
        body: 'Walk each team once and keep two counters: all alerts, and high-level alerts.',
      },
      keyTakeaways: [
        'FILTER keeps one query doing the work of two.',
        'Super clean for summary tables in dashboards.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'two_counts.sql',
        sql: `SELECT\n  team,\n  COUNT(*) AS all_alerts,\n  COUNT(*) FILTER (WHERE level = 'high') AS high\nFROM alerts\nGROUP BY team;`,
        tables: [ALERTS],
        steps: [
          {
            title: 'Group all 6 rows by team',
            caption: 'Each team gets its own bucket of 2 alerts.',
            activeLines: [5, 6],
            result: { columns: ['team', 'all_alerts', 'high'], rows: [], emptyNote: 'Making 3 buckets...' },
            badge: 'GROUP',
          },
          {
            title: 'Counter 1: count all alerts',
            caption: 'Pay, Core, and Data each have 2 total alerts.',
            activeLines: [3],
            result: {
              columns: ['team', 'all_alerts', 'high'],
              rows: [
                { id: 'p', cells: ['Pay', 2, '—'] },
                { id: 'c', cells: ['Core', 2, '—'] },
                { id: 'd', cells: ['Data', 2, '—'] },
              ],
            },
            badge: 'COUNT 1',
          },
          {
            title: 'Counter 2: count only high alerts',
            caption: 'FILTER tallies only level = "high": Pay (2), Core (1), Data (1).',
            activeLines: [4],
            result: {
              columns: ['team', 'all_alerts', 'high'],
              rows: [
                { id: 'p', cells: ['Pay', 2, 2], state: 'new', flashCols: [2], barPct: 100 },
                { id: 'c', cells: ['Core', 2, 1], state: 'new', flashCols: [2], barPct: 50 },
                { id: 'd', cells: ['Data', 2, 1], state: 'new', flashCols: [2], barPct: 50 },
              ],
            },
            badge: 'COUNT 2',
          },
          {
            title: 'Dashboard breakdown ready',
            caption: 'One tidy pass shows both totals side by side for every team.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['team', 'all_alerts', 'high'],
              rows: [
                { id: 'p', cells: ['Pay', 2, 2], barPct: 100 },
                { id: 'c', cells: ['Core', 2, 1], barPct: 50 },
                { id: 'd', cells: ['Data', 2, 1], barPct: 50 },
              ],
            },
            app: {
              title: 'Alert Breakdown',
              items: [
                { title: 'Pay', meta: '2 of 2 high', badge: '100%', tone: 'warn' },
                { title: 'Core', meta: '1 of 2 high', badge: '50%', tone: 'c' },
                { title: 'Data', meta: '1 of 2 high', badge: '50%', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'two_counts.sql',
        snippet: `SELECT\n  team,\n  COUNT(*) AS all_alerts,\n  COUNT(*) FILTER (WHERE level = 'high') AS high\nFROM alerts\nGROUP BY team;`,
      },
      quiz: {
        question: 'What does FILTER (WHERE level = "high") do inside COUNT(*)?',
        options: ['Counts only rows where level is high', 'Deletes low alerts', 'Sorts by team'],
        correctIndex: 0,
        explanation: 'FILTER applies a quick condition to just that single count.',
      },
    },
  ],
};
