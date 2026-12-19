import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const SALES: SqlTableDef = {
  id: 'sales',
  name: 'sales',
  role: 'b',
  pkColumn: 'id',
  columns: ['id', 'category', 'tier', 'amount'],
  rows: [
    { id: 'r1', cells: [1, 'Home', 'vip', 40] },
    { id: 'r2', cells: [2, 'Home', 'std', 10] },
    { id: 'r3', cells: [3, 'Travel', 'vip', 50] },
    { id: 'r4', cells: [4, 'Travel', 'vip', 30] },
    { id: 'r5', cells: [5, 'Wear', 'std', 20] },
    { id: 'r6', cells: [6, 'Wear', 'vip', 30] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule05: Module = {
  id: 'sql-m5-aggregation',
  order: 5,
  title: 'Counting & Totals',
  shortTitle: 'Counting & Totals',
  description: 'Roll shop sales into revenue totals and averages—overall, per category, filtered with HAVING, or side by side with FILTER.',
  tone: 'sage',
  lessons: [
    {
      id: 'sql-m5-l1-aggregates',
      moduleId: 'sql-m5-aggregation',
      order: 1,
      title: 'COUNT, SUM, AVG & MAX',
      shortTitle: 'COUNT & SUM',
      duration: '3 min',
      tagline: 'Collapse many sales rows into one instant shop revenue summary.',
      analogy: {
        title: 'Daily Cash Register',
        body: '6 receipts collapse into: 6 orders, $180 revenue, $30 average order, $50 biggest sale.',
      },
      keyTakeaways: [
        'COUNT(*) counts rows; SUM adds amounts; AVG finds the mean.',
        'MIN and MAX pick the smallest and biggest orders.',
        'All aggregates return 1 summary row when there is no GROUP BY.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'revenue.sql',
        sql: `SELECT\n  COUNT(*)    AS orders,\n  SUM(amount) AS revenue,\n  AVG(amount) AS avg_order,\n  MAX(amount) AS top_sale\nFROM sales;`,
        tables: [SALES],
        steps: [
          {
            title: '6 sales receipts sit in the table',
            caption: 'Each row records one purchase and its dollar amount.',
            activeLines: [],
            result: { columns: ['orders', 'revenue', 'avg_order', 'top_sale'], rows: [], emptyNote: 'Ready to total 6 sales...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Gather all 6 rows together',
            caption: 'Without GROUP BY, every receipt joins one single pile.',
            activeLines: [6],
            rowStates: { sales: { r1: 'active', r2: 'active', r3: 'active', r4: 'active', r5: 'active', r6: 'active' } },
            result: { columns: ['orders', 'revenue', 'avg_order', 'top_sale'], rows: [], emptyNote: '40 + 10 + 50 + 30 + 20 + 30...' },
            badge: 'COLLECT',
          },
          {
            title: 'Roll into 1 summary row',
            caption: 'Orders = 6, Revenue = $180, Avg = $30, Top sale = $50.',
            activeLines: [1, 2, 3, 4, 5],
            result: {
              columns: ['orders', 'revenue', 'avg_order', 'top_sale'],
              rows: [{ id: 's1', cells: [6, 180, 30, 50], state: 'new', flashCols: [0, 1, 2, 3] }],
            },
            badge: '6 → 1 ROW',
          },
          {
            title: 'KPI cards appear in seller hub',
            caption: 'One tiny query drives your entire weekly revenue header.',
            activeLines: [2, 3, 4, 5],
            result: {
              columns: ['orders', 'revenue', 'avg_order', 'top_sale'],
              rows: [{ id: 's1', cells: [6, 180, 30, 50] }],
            },
            app: {
              title: 'Shop Revenue',
              items: [
                { title: 'Total orders', meta: 'this week', badge: '6', tone: 'a' },
                { title: 'Total revenue', meta: 'all shops', badge: '$180', tone: 'b' },
                { title: 'Top sale', meta: 'Travel', badge: '$50', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'revenue.sql',
        snippet: `SELECT\n  COUNT(*)    AS orders,\n  SUM(amount) AS revenue,\n  AVG(amount) AS avg_order,\n  MAX(amount) AS top_sale\nFROM sales;`,
      },
      quiz: {
        question: 'Which function adds up all values in the amount column?',
        options: ['SUM(amount)', 'COUNT(*)', 'ORDER BY amount'],
        correctIndex: 0,
        explanation: 'SUM adds numeric values across rows.',
      },
    },
    {
      id: 'sql-m5-l2-group-by',
      moduleId: 'sql-m5-aggregation',
      order: 2,
      title: 'Sales per Category (GROUP BY)',
      shortTitle: 'GROUP BY',
      duration: '3 min',
      tagline: 'Split receipts into buckets by category, total each bucket, and rank top earners first.',
      analogy: {
        title: 'Three Category Jars',
        body: 'Travel: $50 + $30 = $80. Home: $40 + $10 = $50. Wear: $20 + $30 = $50.',
      },
      keyTakeaways: [
        'GROUP BY category emits one summary row per category.',
        'Any non-total column in SELECT must also be in GROUP BY.',
        'Add ORDER BY total DESC to rank highest revenue first.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'group_by.sql',
        sql: `SELECT\n  category,\n  SUM(amount) AS total\nFROM sales\nGROUP BY category\nORDER BY total DESC;`,
        tables: [SALES],
        steps: [
          {
            title: 'Start with 6 ungrouped sales',
            caption: 'Home, Travel, and Wear receipts are mixed together.',
            activeLines: [4],
            result: { columns: ['category', 'total'], rows: [], emptyNote: 'Grouping by category...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Sort rows into 3 category jars',
            caption: 'Receipts sharing the same category cluster together.',
            activeLines: [5],
            rowStates: { sales: { r1: 'active', r2: 'active', r3: 'matched', r4: 'matched', r5: 'idle', r6: 'idle' } },
            result: { columns: ['category', 'total'], rows: [], emptyNote: 'Travel (2) · Home (2) · Wear (2)' },
            badge: '3 GROUPS',
          },
          {
            title: 'Sum amount inside each jar',
            caption: 'Travel totals $80; Home totals $50; Wear totals $50.',
            activeLines: [1, 2, 3, 6],
            result: {
              columns: ['category', 'total'],
              rows: [
                { id: 't', cells: ['Travel', 80], state: 'new', barPct: 100 },
                { id: 'h', cells: ['Home', 50], state: 'new', barPct: 63 },
                { id: 'w', cells: ['Wear', 50], state: 'new', barPct: 63 },
              ],
            },
            badge: 'SUMMED',
          },
          {
            title: 'Category leaderboard ready',
            caption: '6 raw receipts turned into a clear 3-category sales ranking.',
            activeLines: [6],
            result: {
              columns: ['category', 'total'],
              rows: [
                { id: 't', cells: ['Travel', 80], barPct: 100 },
                { id: 'h', cells: ['Home', 50], barPct: 63 },
                { id: 'w', cells: ['Wear', 50], barPct: 63 },
              ],
            },
            app: {
              title: 'Revenue by Category',
              items: [
                { title: 'Travel', meta: '2 sales', badge: '$80', tone: 'ok' },
                { title: 'Home', meta: '2 sales', badge: '$50', tone: 'c' },
                { title: 'Wear', meta: '2 sales', badge: '$50', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'group_by.sql',
        snippet: `SELECT\n  category,\n  SUM(amount) AS total\nFROM sales\nGROUP BY category\nORDER BY total DESC;`,
      },
      quiz: {
        question: 'How many rows does GROUP BY category return when there are 3 categories?',
        options: ['3 rows — one per category', '6 rows — one per sale', '1 row total'],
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
      tagline: 'WHERE drops sales BEFORE adding. HAVING drops categories AFTER adding.',
      analogy: {
        title: 'Two Simple Gates',
        body: 'Gate 1 (WHERE) keeps only VIP sales. Gate 2 (HAVING) keeps only categories earning over $45.',
      },
      keyTakeaways: [
        "WHERE checks raw columns like tier = 'vip'.",
        'HAVING checks totals like SUM(amount) > 45.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'having.sql',
        sql: `SELECT\n  category,\n  SUM(amount) AS total\nFROM sales\nWHERE tier = 'vip'\nGROUP BY category\nHAVING SUM(amount) > 45;`,
        tables: [SALES],
        steps: [
          {
            title: 'Gate 1: WHERE keeps only VIP sales',
            caption: 'Standard sales (Home $10, Wear $20) drop out before grouping.',
            activeLines: [5],
            rowStates: { sales: { r1: 'active', r2: 'dropped', r3: 'matched', r4: 'matched', r5: 'dropped', r6: 'active' } },
            result: { columns: ['category', 'total'], rows: [], emptyNote: '4 VIP sales left...' },
            badge: 'WHERE',
          },
          {
            title: 'GROUP BY sums each category',
            caption: 'Now Travel = $80, Home = $40, and Wear = $30.',
            activeLines: [6],
            result: {
              columns: ['category', 'total'],
              rows: [
                { id: 't', cells: ['Travel', 80], barPct: 100 },
                { id: 'h', cells: ['Home', 40], barPct: 50, state: 'dim' },
                { id: 'w', cells: ['Wear', 30], barPct: 38, state: 'dim' },
              ],
            },
            badge: 'GROUPED',
          },
          {
            title: 'Gate 2: HAVING keeps total > 45',
            caption: 'Home ($40) and Wear ($30) drop out. Only Travel ($80) stays.',
            activeLines: [7],
            result: {
              columns: ['category', 'total'],
              rows: [{ id: 't', cells: ['Travel', 80], state: 'new', barPct: 100, flashCols: [1] }],
            },
            badge: 'HAVING',
          },
          {
            title: 'Top VIP category card',
            caption: 'Your report shows only the category that crossed the $45 target.',
            activeLines: [1, 2, 3, 7],
            result: {
              columns: ['category', 'total'],
              rows: [{ id: 't', cells: ['Travel', 80], barPct: 100 }],
            },
            app: {
              title: 'VIP Over $45',
              items: [{ title: 'Travel', meta: '2 VIP sales', badge: '$80', tone: 'ok' }],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'having.sql',
        snippet: `SELECT\n  category,\n  SUM(amount) AS total\nFROM sales\nWHERE tier = 'vip'\nGROUP BY category\nHAVING SUM(amount) > 45;`,
      },
      comparison: {
        headers: ['Word', 'When it runs', 'Example'],
        rows: [
          ['WHERE', 'Before grouping', "WHERE tier = 'vip'"],
          ['HAVING', 'After grouping', 'HAVING SUM(amount) > 45'],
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
      tagline: 'Use FILTER (WHERE ...) to show total sales AND VIP sales side by side in one clean query.',
      analogy: {
        title: 'Two Counters in One Pass',
        body: 'Check each category once with two counters: all sales, and VIP-tier sales.',
      },
      keyTakeaways: [
        'FILTER keeps one query doing the work of two.',
        'Super clean for shop dashboard breakdowns.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'two_counts.sql',
        sql: `SELECT\n  category,\n  COUNT(*) AS all_sales,\n  COUNT(*) FILTER (\n    WHERE tier = 'vip'\n  ) AS vip_sales\nFROM sales\nGROUP BY category;`,
        tables: [SALES],
        steps: [
          {
            title: 'Group all 6 sales by category',
            caption: 'Each category gets its own bucket of 2 receipts.',
            activeLines: [7, 8],
            result: { columns: ['category', 'all_sales', 'vip_sales'], rows: [], emptyNote: 'Making 3 buckets...' },
            badge: 'GROUP',
          },
          {
            title: 'Counter 1: count all sales',
            caption: 'Travel, Home, and Wear each have 2 total sales.',
            activeLines: [3],
            result: {
              columns: ['category', 'all_sales', 'vip_sales'],
              rows: [
                { id: 't', cells: ['Travel', 2, '—'] },
                { id: 'h', cells: ['Home', 2, '—'] },
                { id: 'w', cells: ['Wear', 2, '—'] },
              ],
            },
            badge: 'COUNT 1',
          },
          {
            title: 'Counter 2: count only VIP sales',
            caption: "FILTER tallies only tier = 'vip': Travel (2), Home (1), Wear (1).",
            activeLines: [4, 5, 6],
            result: {
              columns: ['category', 'all_sales', 'vip_sales'],
              rows: [
                { id: 't', cells: ['Travel', 2, 2], state: 'new', flashCols: [2], barPct: 100 },
                { id: 'h', cells: ['Home', 2, 1], state: 'new', flashCols: [2], barPct: 50 },
                { id: 'w', cells: ['Wear', 2, 1], state: 'new', flashCols: [2], barPct: 50 },
              ],
            },
            badge: 'COUNT 2',
          },
          {
            title: 'Shop breakdown ready',
            caption: 'One tidy pass shows both counts side by side for every category.',
            activeLines: [1, 2, 3, 4, 5, 6],
            result: {
              columns: ['category', 'all_sales', 'vip_sales'],
              rows: [
                { id: 't', cells: ['Travel', 2, 2], barPct: 100 },
                { id: 'h', cells: ['Home', 2, 1], barPct: 50 },
                { id: 'w', cells: ['Wear', 2, 1], barPct: 50 },
              ],
            },
            app: {
              title: 'VIP Breakdown',
              items: [
                { title: 'Travel', meta: '2 of 2 VIP', badge: '100%', tone: 'ok' },
                { title: 'Home', meta: '1 of 2 VIP', badge: '50%', tone: 'c' },
                { title: 'Wear', meta: '1 of 2 VIP', badge: '50%', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'two_counts.sql',
        snippet: `SELECT\n  category,\n  COUNT(*) AS all_sales,\n  COUNT(*) FILTER (\n    WHERE tier = 'vip'\n  ) AS vip_sales\nFROM sales\nGROUP BY category;`,
      },
      quiz: {
        question: "What does FILTER (WHERE tier = 'vip') do inside COUNT(*)?",
        options: ['Counts only rows where tier is vip', 'Deletes std sales', 'Sorts by category'],
        correctIndex: 0,
        explanation: 'FILTER applies a quick condition to just that single count.',
      },
    },
  ],
};
