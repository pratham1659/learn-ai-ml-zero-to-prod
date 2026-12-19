import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const PRODUCTS: SqlTableDef = {
  id: 'products',
  name: 'products',
  role: 'a',
  pkColumn: 'id',
  columns: ['id', 'name', 'category', 'price'],
  rows: [
    { id: 'p1', cells: [1, 'Mug', 'Home', 12] },
    { id: 'p2', cells: [2, 'Lamp', 'Home', 45] },
    { id: 'p3', cells: [3, 'Cap', 'Wear', 18] },
    { id: 'p4', cells: [4, 'Hoodie', 'Wear', 60] },
    { id: 'p5', cells: [5, 'Bottle', 'Travel', 22] },
    { id: 'p6', cells: [6, 'Pack', 'Travel', 80] },
  ],
};

const DAILY_SALES: SqlTableDef = {
  id: 'daily_sales',
  name: 'daily_sales',
  role: 'b',
  pkColumn: 'id',
  columns: ['id', 'day', 'orders', 'revenue'],
  rows: [
    { id: 'd1', cells: [1, 'Mon', 4, 100] },
    { id: 'd2', cells: [2, 'Tue', 6, 150] },
    { id: 'd3', cells: [3, 'Wed', 5, 120] },
    { id: 'd4', cells: [4, 'Thu', 8, 210] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule07: Module = {
  id: 'sql-m7-windows',
  order: 7,
  title: 'Window Functions',
  shortTitle: 'Window Functions',
  description: 'Calculate rankings, category averages, running totals, and day-over-day jumps WITHOUT collapsing your rows.',
  tone: 'sky',
  lessons: [
    {
      id: 'sql-m7-l1-over',
      moduleId: 'sql-m7-windows',
      order: 1,
      title: 'Totals Without Collapsing (OVER)',
      shortTitle: 'OVER () basics',
      duration: '3 min',
      tagline: 'Unlike GROUP BY, OVER () computes an aggregate while keeping every individual product row intact.',
      analogy: {
        title: 'Sticker on Every Box',
        body: 'Write the whole store average ($40) right next to each item price so shoppers immediately spot good deals.',
      },
      keyTakeaways: [
        'GROUP BY collapses 6 rows into 1.',
        'OVER () keeps all 6 rows and attaches the computed value to each.',
        'Perfect for showing "% of total" or "vs average" badges.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'over_avg.sql',
        sql: `SELECT\n  name,\n  price,\n  ROUND(AVG(price) OVER ()) AS avg\nFROM products;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: '6 product rows sit in catalog',
            caption: 'We want to keep all 6 rows AND display the overall average beside each one.',
            activeLines: [],
            result: { columns: ['name', 'price', 'avg'], rows: [], emptyNote: 'No query yet.' },
            badge: 'CONCEPT',
          },
          {
            title: 'OVER () looks at all 6 prices',
            caption: '(12 + 45 + 18 + 60 + 22 + 80) / 6 ≈ 40. Every row stays visible.',
            activeLines: [4],
            rowStates: { products: { p1: 'scan', p2: 'scan', p3: 'scan', p4: 'scan', p5: 'scan', p6: 'scan' } },
            result: { columns: ['name', 'price', 'avg'], rows: [], emptyNote: 'Window size: all 6 rows...' },
            badge: 'WINDOW',
          },
          {
            title: 'Attach avg = 40 to every row',
            caption: 'No rows collapsed! All 6 products come back with the exact same avg column.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['name', 'price', 'avg'],
              rows: [
                { id: 'r1', cells: ['Mug', 12, 40], state: 'new', flashCols: [2] },
                { id: 'r2', cells: ['Lamp', 45, 40], state: 'new', flashCols: [2] },
                { id: 'r3', cells: ['Cap', 18, 40], state: 'new', flashCols: [2] },
                { id: 'r4', cells: ['Hoodie', 60, 40], state: 'new', flashCols: [2] },
                { id: 'r5', cells: ['Bottle', 22, 40], state: 'new', flashCols: [2] },
                { id: 'r6', cells: ['Pack', 80, 40], state: 'new', flashCols: [2] },
              ],
            },
            badge: '6 KEPT',
          },
          {
            title: 'Price comparison ready in UI',
            caption: 'Shoppers see instantly that Mug ($12) is far below the $40 store average.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['name', 'price', 'avg'],
              rows: [
                { id: 'r1', cells: ['Mug', 12, 40] },
                { id: 'r2', cells: ['Lamp', 45, 40] },
                { id: 'r3', cells: ['Cap', 18, 40] },
                { id: 'r4', cells: ['Hoodie', 60, 40] },
                { id: 'r5', cells: ['Bottle', 22, 40] },
                { id: 'r6', cells: ['Pack', 80, 40] },
              ],
            },
            app: {
              title: 'Vs Store Avg ($40)',
              items: [
                { title: 'Mug', meta: '$12 vs $40 avg', badge: 'deal', tone: 'ok' },
                { title: 'Cap', meta: '$18 vs $40 avg', badge: 'deal', tone: 'ok' },
                { title: 'Pack', meta: '$80 vs $40 avg', badge: '2x avg', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'over_avg.sql',
        snippet: `SELECT\n  name,\n  price,\n  ROUND(AVG(price) OVER ()) AS avg\nFROM products;`,
      },
      comparison: {
        headers: ['Feature', 'GROUP BY', 'OVER ()'],
        rows: [
          ['Output rows', '1 per group', 'Same as input (all kept)'],
          ['Keeps item name?', 'No (unless grouped)', 'Yes'],
        ],
      },
      quiz: {
        question: 'If products has 6 rows, how many rows does AVG(price) OVER () return?',
        options: ['6 rows — every product stays', '1 row total', '3 rows'],
        correctIndex: 0,
        explanation: 'Window functions never collapse rows.',
      },
    },
    {
      id: 'sql-m7-l2-partition-by',
      moduleId: 'sql-m7-windows',
      order: 2,
      title: 'Split Windows with PARTITION BY',
      shortTitle: 'PARTITION BY',
      duration: '3 min',
      tagline: 'Compute a separate average for Home, Wear, and Travel while keeping every product visible.',
      analogy: {
        title: 'Compare Inside Your Aisle',
        body: 'Do not compare a $12 Mug against an $80 Pack—compare each item to its own category average.',
      },
      keyTakeaways: [
        'PARTITION BY acts like GROUP BY inside OVER (...).',
        'Each category gets its own mini window frame.',
        'All 6 product rows still come back unchanged.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'partition.sql',
        sql: `SELECT\n  name,\n  category,\n  price,\n  ROUND(AVG(price) OVER (\n    PARTITION BY category\n  )) AS cat_avg\nFROM products;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Group frames by category',
            caption: 'Home (Mug, Lamp), Wear (Cap, Hoodie), and Travel (Bottle, Pack) form 3 frames.',
            activeLines: [6],
            rowStates: { products: { p1: 'active', p2: 'active', p3: 'matched', p4: 'matched', p5: 'idle', p6: 'idle' } },
            result: { columns: ['name', 'category', 'cat_avg'], rows: [], emptyNote: '3 category frames ready...' },
            badge: '3 FRAMES',
          },
          {
            title: 'Home avg = $29, Wear = $39',
            caption: 'Mug/Lamp average $29; Cap/Hoodie average $39; Bottle/Pack average $51.',
            activeLines: [5, 6, 7],
            result: {
              columns: ['name', 'category', 'cat_avg'],
              rows: [
                { id: 'r1', cells: ['Mug', 'Home', 29], state: 'new', flashCols: [2] },
                { id: 'r2', cells: ['Lamp', 'Home', 29], state: 'new', flashCols: [2] },
                { id: 'r3', cells: ['Cap', 'Wear', 39], state: 'new', flashCols: [2] },
                { id: 'r4', cells: ['Hoodie', 'Wear', 39], state: 'new', flashCols: [2] },
                { id: 'r5', cells: ['Bottle', 'Travel', 51], state: 'new', flashCols: [2] },
                { id: 'r6', cells: ['Pack', 'Travel', 51], state: 'new', flashCols: [2] },
              ],
            },
            badge: 'AVERAGES',
          },
          {
            title: 'Compare each item fairly',
            caption: 'Now every product row shows its fair peer-group benchmark.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['name', 'category', 'cat_avg'],
              rows: [
                { id: 'r1', cells: ['Mug', 'Home', 29] },
                { id: 'r2', cells: ['Lamp', 'Home', 29] },
                { id: 'r3', cells: ['Cap', 'Wear', 39] },
                { id: 'r4', cells: ['Hoodie', 'Wear', 39] },
                { id: 'r5', cells: ['Bottle', 'Travel', 51] },
                { id: 'r6', cells: ['Pack', 'Travel', 51] },
              ],
            },
            badge: 'FAIR COMP',
          },
          {
            title: 'Category benchmarks in shop UI',
            caption: 'Every card now displays the average price of its own aisle.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['name', 'category', 'cat_avg'],
              rows: [
                { id: 'r1', cells: ['Mug', 'Home', 29] },
                { id: 'r3', cells: ['Cap', 'Wear', 39] },
                { id: 'r5', cells: ['Bottle', 'Travel', 51] },
              ],
            },
            app: {
              title: 'Aisle Benchmarks',
              items: [
                { title: 'Home avg', meta: 'Mug, Lamp', badge: '$29', tone: 'a' },
                { title: 'Wear avg', meta: 'Cap, Hoodie', badge: '$39', tone: 'b' },
                { title: 'Travel avg', meta: 'Bottle, Pack', badge: '$51', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'partition.sql',
        snippet: `SELECT\n  name,\n  category,\n  price,\n  ROUND(AVG(price) OVER (\n    PARTITION BY category\n  )) AS cat_avg\nFROM products;`,
      },
      quiz: {
        question: 'What does PARTITION BY category change inside OVER (...)?',
        options: ['It computes the window separately for each category', 'It deletes other categories', 'It sorts alphabetically'],
        correctIndex: 0,
        explanation: 'PARTITION BY splits rows into independent frames without collapsing them.',
      },
    },
    {
      id: 'sql-m7-l3-row-number-rank',
      moduleId: 'sql-m7-windows',
      order: 3,
      title: 'Top Item per Category (ROW_NUMBER)',
      shortTitle: 'ROW_NUMBER & RANK',
      duration: '3 min',
      tagline: 'Number products inside each category from priciest (#1) to cheapest (#2).',
      analogy: {
        title: 'Medal Rack per Aisle',
        body: 'Reset the counter back to #1 for every category so you can grab the #1 bestseller in each aisle.',
      },
      keyTakeaways: [
        'ROW_NUMBER() always gives 1, 2, 3 (no ties).',
        'RANK() skips after a tie (1, 1, 3); DENSE_RANK() does not (1, 1, 2).',
        'Pair with a CTE WHERE rn = 1 for "top N per group".',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'rank_items.sql',
        sql: `SELECT\n  name,\n  category,\n  price,\n  ROW_NUMBER() OVER (\n    PARTITION BY category\n    ORDER BY price DESC\n  ) AS rn\nFROM products;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Partition & sort each aisle',
            caption: 'Inside each category, sort highest price first.',
            activeLines: [6, 7],
            result: { columns: ['name', 'category', 'rn'], rows: [], emptyNote: 'Sorting each category DESC...' },
            badge: 'SORTED',
          },
          {
            title: 'Assign #1 and #2 per category',
            caption: 'Lamp (#1 Home), Hoodie (#1 Wear), and Pack (#1 Travel) all earn rn = 1.',
            activeLines: [5, 8],
            rowStates: { products: { p1: 'dim', p2: 'matched', p3: 'dim', p4: 'matched', p5: 'dim', p6: 'matched' } },
            result: {
              columns: ['name', 'category', 'rn'],
              rows: [
                { id: 'r2', cells: ['Lamp', 'Home', 1], state: 'new', flashCols: [2] },
                { id: 'r1', cells: ['Mug', 'Home', 2], state: 'dim' },
                { id: 'r4', cells: ['Hoodie', 'Wear', 1], state: 'new', flashCols: [2] },
                { id: 'r3', cells: ['Cap', 'Wear', 2], state: 'dim' },
                { id: 'r6', cells: ['Pack', 'Travel', 1], state: 'new', flashCols: [2] },
                { id: 'r5', cells: ['Bottle', 'Travel', 2], state: 'dim' },
              ],
            },
            badge: 'RANKED',
          },
          {
            title: 'Highlight the 3 aisle winners',
            caption: 'Wrap this in a CTE and filter WHERE rn = 1 to fetch every category leader.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['name', 'category', 'rn'],
              rows: [
                { id: 'r2', cells: ['Lamp', 'Home', 1] },
                { id: 'r4', cells: ['Hoodie', 'Wear', 1] },
                { id: 'r6', cells: ['Pack', 'Travel', 1] },
              ],
            },
            badge: 'TOP 1 EACH',
          },
          {
            title: 'Featured shelf populated',
            caption: 'One query picks the single top-priced item from every shop category.',
            activeLines: [5, 6, 7, 8],
            result: {
              columns: ['name', 'category', 'rn'],
              rows: [
                { id: 'r2', cells: ['Lamp', 'Home', 1] },
                { id: 'r4', cells: ['Hoodie', 'Wear', 1] },
                { id: 'r6', cells: ['Pack', 'Travel', 1] },
              ],
            },
            app: {
              title: 'Aisle Leaders (#1)',
              items: [
                { title: 'Lamp', meta: 'Home · $45', badge: '#1', tone: 'a' },
                { title: 'Hoodie', meta: 'Wear · $60', badge: '#1', tone: 'b' },
                { title: 'Pack', meta: 'Travel · $80', badge: '#1', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'rank_items.sql',
        snippet: `SELECT\n  name,\n  category,\n  price,\n  ROW_NUMBER() OVER (\n    PARTITION BY category\n    ORDER BY price DESC\n  ) AS rn\nFROM products;`,
      },
      quiz: {
        question: 'Which ranking function never skips numbers or creates ties?',
        options: ['ROW_NUMBER()', 'RANK()', 'SUM()'],
        correctIndex: 0,
        explanation: 'ROW_NUMBER() always assigns sequential numbers 1, 2, 3… within each partition.',
      },
    },
    {
      id: 'sql-m7-l4-lag-running-total',
      moduleId: 'sql-m7-windows',
      order: 4,
      title: 'Running Totals & Previous Day (LAG)',
      shortTitle: 'LAG & running sum',
      duration: '3 min',
      tagline: 'Compare today’s sales with yesterday’s using LAG, and accumulate cumulative revenue with SUM() OVER.',
      analogy: {
        title: 'Store Ledger Strip',
        body: 'Each row looks one line up to grab yesterday’s revenue (LAG), while the running total keeps climbing.',
      },
      keyTakeaways: [
        'LAG(col) reads the previous row; LEAD(col) reads the next row.',
        'SUM(revenue) OVER (ORDER BY day) computes a running total.',
        'First row gets NULL for LAG since there is no day before Mon.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'running.sql',
        sql: `SELECT\n  day,\n  revenue,\n  LAG(revenue) OVER (\n    ORDER BY id\n  ) AS prev_day,\n  SUM(revenue) OVER (\n    ORDER BY id\n  ) AS running\nFROM daily_sales;`,
        tables: [DAILY_SALES],
        steps: [
          {
            title: '4 daily sales rows enter',
            caption: 'Mon ($100), Tue ($150), Wed ($120), Thu ($210).',
            activeLines: [10],
            result: { columns: ['day', 'revenue', 'prev_day', 'running'], rows: [], emptyNote: 'Preparing ledger...' },
            badge: 'CONCEPT',
          },
          {
            title: 'LAG peeks at the row above',
            caption: 'Mon has NULL before it. Tue sees $100, Wed sees $150, Thu sees $120.',
            activeLines: [4, 5, 6],
            result: {
              columns: ['day', 'revenue', 'prev_day', 'running'],
              rows: [
                { id: 'd1', cells: ['Mon', 100, null, '—'], fillCols: [2] },
                { id: 'd2', cells: ['Tue', 150, 100, '—'], state: 'new', flashCols: [2] },
                { id: 'd3', cells: ['Wed', 120, 150, '—'], state: 'new', flashCols: [2] },
                { id: 'd4', cells: ['Thu', 210, 120, '—'], state: 'new', flashCols: [2] },
              ],
            },
            badge: 'LAG',
          },
          {
            title: 'SUM OVER climbs each day',
            caption: '$100 → $250 → $370 → $580 cumulative week revenue.',
            activeLines: [7, 8, 9],
            result: {
              columns: ['day', 'revenue', 'prev_day', 'running'],
              rows: [
                { id: 'd1', cells: ['Mon', 100, null, 100], barPct: 17 },
                { id: 'd2', cells: ['Tue', 150, 100, 250], barPct: 43, state: 'new', flashCols: [3] },
                { id: 'd3', cells: ['Wed', 120, 150, 370], barPct: 64, state: 'new', flashCols: [3] },
                { id: 'd4', cells: ['Thu', 210, 120, 580], barPct: 100, state: 'new', flashCols: [3] },
              ],
            },
            badge: 'RUNNING',
          },
          {
            title: 'Revenue chart feed ready',
            caption: 'Your dashboard plots both daily comparisons and cumulative growth in one query.',
            activeLines: [1, 2, 3],
            result: {
              columns: ['day', 'revenue', 'prev_day', 'running'],
              rows: [
                { id: 'd1', cells: ['Mon', 100, null, 100], barPct: 17 },
                { id: 'd2', cells: ['Tue', 150, 100, 250], barPct: 43 },
                { id: 'd3', cells: ['Wed', 120, 150, 370], barPct: 64 },
                { id: 'd4', cells: ['Thu', 210, 120, 580], barPct: 100 },
              ],
            },
            app: {
              title: 'Week Growth ($580)',
              items: [
                { title: 'Mon', meta: '$100 total', badge: '$100', tone: 'a' },
                { title: 'Tue', meta: '+$50 vs Mon', badge: '$250', tone: 'b' },
                { title: 'Wed', meta: '-$30 vs Tue', badge: '$370', tone: 'c' },
                { title: 'Thu', meta: '+$90 vs Wed', badge: '$580', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'running.sql',
        snippet: `SELECT\n  day,\n  revenue,\n  LAG(revenue) OVER (\n    ORDER BY id\n  ) AS prev_day,\n  SUM(revenue) OVER (\n    ORDER BY id\n  ) AS running\nFROM daily_sales;`,
      },
      quiz: {
        question: 'What does LAG(revenue) return for the very first row?',
        options: ['NULL — there is no previous row', '0', 'The last row value'],
        correctIndex: 0,
        explanation: 'Without a default value argument, LAG returns NULL on the first row.',
      },
    },
  ],
};
