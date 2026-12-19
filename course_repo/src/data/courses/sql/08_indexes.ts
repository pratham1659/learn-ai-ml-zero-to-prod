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

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule08: Module = {
  id: 'sql-m8-indexes',
  order: 8,
  title: 'Indexes & Performance',
  shortTitle: 'Indexes & Speed',
  description: 'Understand why queries slow down at scale and speed them up 100x with B-Tree indexes, composite keys, and EXPLAIN ANALYZE.',
  tone: 'amber',
  lessons: [
    {
      id: 'sql-m8-l1-btree-index',
      moduleId: 'sql-m8-indexes',
      order: 1,
      title: 'Full Scan vs B-Tree Index',
      shortTitle: 'B-Tree index',
      duration: '3 min',
      tagline: 'Stop scanning every single row on disk—build a sorted B-Tree shortcut directly to matching products.',
      analogy: {
        title: 'Book Index in the Back',
        body: 'Flipping page 1 → 500 to find "Hoodie" is a Seq Scan. Checking the alphabetized index jumps straight to page 312.',
      },
      keyTakeaways: [
        'Without an index, SQL checks every row (Seq Scan).',
        'CREATE INDEX builds a sorted B-Tree lookup.',
        'Indexes speed up reads, with a small cost on writes.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'btree_index.sql',
        sql: `CREATE INDEX idx_prod_name\n  ON products (name);\n\nSELECT id, name, price\nFROM products\nWHERE name = 'Hoodie';`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Without an index: Seq Scan',
            caption: 'SQL has to inspect Mug, Lamp, Cap, Hoodie, Bottle, Pack—every single row.',
            activeLines: [4, 5, 6],
            rowStates: { products: { p1: 'scan', p2: 'scan', p3: 'scan', p4: 'scan', p5: 'scan', p6: 'scan' } },
            result: { columns: ['scan_type', 'rows_read'], rows: [{ id: 's1', cells: ['Seq Scan', 6], state: 'shake' }] },
            badge: 'SLOW SCAN',
          },
          {
            title: 'Build sorted B-Tree index',
            caption: 'CREATE INDEX stores product names alphabetically pointing straight to each row.',
            activeLines: [1, 2],
            result: {
              columns: ['index_key', 'points_to'],
              rows: [
                { id: 'i1', cells: ['Bottle', 'row #5'] },
                { id: 'i2', cells: ['Cap', 'row #3'] },
                { id: 'i3', cells: ['Hoodie', 'row #4'], state: 'new', flashCols: [0] },
                { id: 'i4', cells: ['Lamp', 'row #2'] },
                { id: 'i5', cells: ['Mug', 'row #1'] },
                { id: 'i6', cells: ['Pack', 'row #6'] },
              ],
            },
            badge: 'INDEX BUILT',
          },
          {
            title: 'Jump straight to Hoodie',
            caption: 'Index Scan skips the other 5 rows completely and lands directly on row #4.',
            activeLines: [6],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'dim', p4: 'matched', p5: 'dim', p6: 'dim' } },
            result: {
              columns: ['id', 'name', 'price'],
              rows: [{ id: 'r4', cells: [4, 'Hoodie', 60], state: 'new', flashCols: [1] }],
            },
            badge: '1 ROW READ',
          },
          {
            title: 'Fast search box ready',
            caption: 'On 1,000,000 products, a B-Tree takes ~20 comparisons instead of 1,000,000.',
            activeLines: [4, 5, 6],
            result: {
              columns: ['scan_type', 'rows_read'],
              rows: [
                { id: 'old', cells: ['Seq Scan', 6], state: 'dim' },
                { id: 'new', cells: ['Index Scan', 1], state: 'new', flashCols: [1] },
              ],
            },
            app: {
              title: 'Instant Lookup',
              items: [{ title: 'Hoodie', meta: 'Index Scan · 1 row', badge: 'fast', tone: 'ok' }],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'btree_index.sql',
        snippet: `CREATE INDEX idx_prod_name\n  ON products (name);\n\nSELECT id, name, price\nFROM products\nWHERE name = 'Hoodie';`,
      },
      quiz: {
        question: 'What is the main tradeoff of adding too many indexes?',
        options: ['INSERT/UPDATE/DELETE get slightly slower', 'SELECT queries stop working', 'Tables lose rows'],
        correctIndex: 0,
        explanation: 'Every write has to keep each index updated, so index only columns you filter or join on.',
      },
    },
    {
      id: 'sql-m8-l2-composite-index',
      moduleId: 'sql-m8-indexes',
      order: 2,
      title: 'Composite Index Order',
      shortTitle: 'Composite order',
      duration: '3 min',
      tagline: 'Column order matters: an index on (category, price) works best when you filter category FIRST.',
      analogy: {
        title: 'Phone Book Sorting',
        body: 'Sorted by (Last, First): easy to find "Smith" or "Smith, Alex"—slow to find every "Alex" across all last names.',
      },
      keyTakeaways: [
        'Index (category, price) accelerates WHERE category = ... AND price > ...',
        'Put equality (=) columns before range (>, <, BETWEEN) columns.',
        'Filtering ONLY price skips the leftmost column of (category, price).',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'composite.sql',
        sql: `CREATE INDEX idx_cat_price\n  ON products (category, price);\n\nSELECT name, price\nFROM products\nWHERE category = 'Wear'\n  AND price > 25;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Build sorted (category, price) index',
            caption: 'Rows are sorted by category first, then by price inside each category.',
            activeLines: [1, 2],
            result: {
              columns: ['category', 'price', 'name'],
              rows: [
                { id: 'c1', cells: ['Home', 12, 'Mug'] },
                { id: 'c2', cells: ['Home', 45, 'Lamp'] },
                { id: 'c3', cells: ['Travel', 22, 'Bottle'] },
                { id: 'c4', cells: ['Travel', 80, 'Pack'] },
                { id: 'c5', cells: ['Wear', 18, 'Cap'] },
                { id: 'c6', cells: ['Wear', 60, 'Hoodie'] },
              ],
            },
            badge: 'SORTED',
          },
          {
            title: 'Jump straight to Wear slice',
            caption: 'Equality filter category = "Wear" jumps directly to the last 2 entries.',
            activeLines: [6],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'active', p4: 'active', p5: 'dim', p6: 'dim' } },
            result: {
              columns: ['category', 'price', 'name'],
              rows: [
                { id: 'c5', cells: ['Wear', 18, 'Cap'] },
                { id: 'c6', cells: ['Wear', 60, 'Hoodie'], state: 'new' },
              ],
            },
            badge: 'SLICE',
          },
          {
            title: 'Narrow by price > 25',
            caption: 'Inside Wear, prices are already sorted—Hoodie ($60) pops straight out.',
            activeLines: [7],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'dropped', p4: 'matched', p5: 'dim', p6: 'dim' } },
            result: {
              columns: ['name', 'price'],
              rows: [{ id: 'r4', cells: ['Hoodie', 60], state: 'new', flashCols: [1] }],
            },
            badge: 'EXACT HIT',
          },
          {
            title: 'Leftmost prefix rule',
            caption: 'Queries on category alone OR category + price fly; price alone needs its own index.',
            activeLines: [4, 5],
            result: {
              columns: ['where_clause', 'uses_index'],
              rows: [
                { id: 'q1', cells: ['category = ?', 'Yes (fast)'], state: 'new' },
                { id: 'q2', cells: ['category + price', 'Yes (best)'], state: 'new' },
                { id: 'q3', cells: ['price > ? only', 'No (wrong left)'], state: 'dim' },
              ],
            },
            app: {
              title: 'Index Usage',
              items: [
                { title: 'cat + price', meta: 'exact match', badge: 'fast', tone: 'ok' },
                { title: 'price only', meta: 'skips left col', badge: 'scan', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'composite.sql',
        snippet: `CREATE INDEX idx_cat_price\n  ON products (category, price);\n\nSELECT name, price\nFROM products\nWHERE category = 'Wear'\n  AND price > 25;`,
      },
      quiz: {
        question: 'For WHERE category = \'Wear\' AND price > 25, which index order is best?',
        options: ['(category, price)', '(price, category)', 'Order never matters'],
        correctIndex: 0,
        explanation: 'Put equality (=) columns first and range (>, <) columns last.',
      },
    },
    {
      id: 'sql-m8-l3-explain-analyze',
      moduleId: 'sql-m8-indexes',
      order: 3,
      title: 'Read EXPLAIN ANALYZE',
      shortTitle: 'EXPLAIN ANALYZE',
      duration: '3 min',
      tagline: 'Never guess why a query is slow—ask Postgres to print its real execution plan and timing.',
      analogy: {
        title: 'Receipt of Work Done',
        body: 'EXPLAIN ANALYZE shows the route SQL took (Seq Scan vs Index Scan), how many rows it touched, and milliseconds spent.',
      },
      keyTakeaways: [
        'EXPLAIN shows the plan without running; EXPLAIN ANALYZE actually runs it.',
        'Watch actual rows vs estimated rows and execution time (ms).',
        'Spot unwanted Seq Scans on huge tables immediately.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'explain.sql',
        sql: `EXPLAIN ANALYZE\nSELECT name, price\nFROM products\nWHERE name = 'Hoodie';`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Run EXPLAIN ANALYZE',
            caption: 'Postgres executes the query and returns timing + plan metrics instead of rows.',
            activeLines: [1],
            result: { columns: ['metric', 'value'], rows: [], emptyNote: 'Measuring query plan...' },
            badge: 'MEASURE',
          },
          {
            title: 'Plan 1: without index',
            caption: 'Seq Scan touches all rows and burns 48.2 ms on a large catalog.',
            activeLines: [2, 3, 4],
            result: {
              columns: ['plan', 'time_ms', 'rows_hit'],
              rows: [{ id: 'pl1', cells: ['Seq Scan', 48.2, 100000], state: 'shake' }],
            },
            badge: '48.2 MS',
          },
          {
            title: 'Plan 2: after adding index',
            caption: 'Index Scan jumps directly to 1 row in 0.14 ms—over 300x faster!',
            activeLines: [1, 4],
            result: {
              columns: ['plan', 'time_ms', 'rows_hit'],
              rows: [
                { id: 'pl1', cells: ['Seq Scan', 48.2, 100000], state: 'dim' },
                { id: 'pl2', cells: ['Index Scan', 0.14, 1], state: 'new', flashCols: [1, 2] },
              ],
            },
            badge: '0.14 MS',
          },
          {
            title: 'Before vs after speed check',
            caption: 'Always verify performance wins with EXPLAIN ANALYZE before shipping.',
            activeLines: [1, 2, 3, 4],
            result: {
              columns: ['plan', 'time_ms'],
              rows: [
                { id: 'pl1', cells: ['Seq Scan', 48.2], barPct: 100, state: 'dim' },
                { id: 'pl2', cells: ['Index Scan', 0.14], barPct: 4 },
              ],
            },
            app: {
              title: 'Query Timing',
              items: [
                { title: 'Before (Seq)', meta: '100k rows read', badge: '48.2ms', tone: 'warn' },
                { title: 'After (Index)', meta: '1 row read', badge: '0.14ms', tone: 'ok' },
              ],
            },
            badge: '344× FAST',
          },
        ],
      },
      code: {
        filename: 'explain.sql',
        snippet: `EXPLAIN ANALYZE\nSELECT name, price\nFROM products\nWHERE name = 'Hoodie';`,
      },
      quiz: {
        question: 'What does ANALYZE add to EXPLAIN?',
        options: ['It actually runs the query and prints real timings', 'It deletes slow rows', 'It creates an index'],
        correctIndex: 0,
        explanation: 'EXPLAIN predicts; EXPLAIN ANALYZE executes and reports actual rows and ms.',
      },
    },
    {
      id: 'sql-m8-l4-covering-index',
      moduleId: 'sql-m8-indexes',
      order: 4,
      title: 'Covering Indexes (INCLUDE)',
      shortTitle: 'Covering index',
      duration: '3 min',
      tagline: 'Tuck extra read columns right inside the index so Postgres answers from the index alone—zero table lookup.',
      analogy: {
        title: 'Sticky Note with the Price',
        body: 'If the book index already prints "$60" right beside "Hoodie", you do not even have to flip to page 312.',
      },
      keyTakeaways: [
        'INCLUDE (price) stores price alongside the indexed key.',
        'Enables an Index-Only Scan (skips touching the main table heap).',
        'Ideal for hot storefront listing endpoints.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'covering.sql',
        sql: `CREATE INDEX idx_name_cov\n  ON products (name)\n  INCLUDE (price);\n\nSELECT name, price\nFROM products\nWHERE name = 'Lamp';`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Normal index needs 2 hops',
            caption: 'Hop 1 finds Lamp in the index; Hop 2 opens the main table to read price.',
            activeLines: [5, 6, 7],
            result: { columns: ['step', 'target'], rows: [{ id: 'h1', cells: ['2 hops', 'Index -> Table'] }] },
            badge: '2 HOPS',
          },
          {
            title: 'Add INCLUDE (price) to index',
            caption: 'The index leaf now holds both name AND price right next to each other.',
            activeLines: [1, 2, 3],
            result: {
              columns: ['index_key', 'included'],
              rows: [
                { id: 'c1', cells: ['Bottle', '$22'] },
                { id: 'c2', cells: ['Lamp', '$45'], state: 'new', flashCols: [1] },
                { id: 'c3', cells: ['Mug', '$12'] },
              ],
            },
            badge: 'COVERED',
          },
          {
            title: 'Index-Only Scan (1 hop)',
            caption: 'Both SELECT columns live in the index—Postgres never touches the table heap.',
            activeLines: [5, 7],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'dim', p4: 'dim', p5: 'dim', p6: 'dim' } },
            result: {
              columns: ['name', 'price'],
              rows: [{ id: 'r2', cells: ['Lamp', 45], state: 'new', flashCols: [0, 1] }],
            },
            badge: '1 HOP',
          },
          {
            title: 'Lowest-latency product read',
            caption: 'Less disk I/O and faster p99 latency on your busiest search API.',
            activeLines: [1, 2, 3],
            result: {
              columns: ['scan_type', 'heap_reads'],
              rows: [
                { id: 'n', cells: ['Index Scan', 1], state: 'dim' },
                { id: 'o', cells: ['Index-Only Scan', 0], state: 'new', flashCols: [1] },
              ],
            },
            app: {
              title: 'Index-Only Hit',
              items: [{ title: 'Lamp', meta: '$45 straight from index', badge: '0 heap', tone: 'ok' }],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'covering.sql',
        snippet: `CREATE INDEX idx_name_cov\n  ON products (name)\n  INCLUDE (price);\n\nSELECT name, price\nFROM products\nWHERE name = 'Lamp';`,
      },
      quiz: {
        question: 'Why does INCLUDE (price) speed up SELECT name, price WHERE name = \'Lamp\'?',
        options: ['Postgres reads price directly from the index without hitting the table', 'It deletes other columns', 'It disables WHERE'],
        correctIndex: 0,
        explanation: 'Covering indexes allow an Index-Only Scan with zero extra heap fetches.',
      },
    },
  ],
};
