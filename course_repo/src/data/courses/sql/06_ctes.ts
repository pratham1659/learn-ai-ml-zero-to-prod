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
    { id: 'p4', cells: [4, 'Backpack', 'Travel', 85] },
    { id: 'p5', cells: [5, 'Bottle', 'Travel', 22] },
    { id: 'p6', cells: [6, 'Hoodie', 'Wear', 58] },
  ],
};

const SHOPS: SqlTableDef = {
  id: 'shops',
  name: 'shops',
  role: 'b',
  pkColumn: 'id',
  columns: ['id', 'shop', 'city'],
  rows: [
    { id: 's1', cells: [10, 'HomeCo', 'NYC'] },
    { id: 's2', cells: [20, 'Trail', 'Austin'] },
    { id: 's3', cells: [30, 'WearLab', 'LA'] },
    { id: 's4', cells: [40, 'DeskCo', 'Seattle'] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule06: Module = {
  id: 'sql-m6-ctes',
  order: 6,
  title: 'Subqueries & CTEs',
  shortTitle: 'Subqueries & CTEs',
  description: 'Break multi-step questions into clean stages using nested subqueries, EXISTS checks, WITH CTE pipelines, and recursive category trees.',
  tone: 'lavender',
  lessons: [
    {
      id: 'sql-m6-l1-scalar-subquery',
      moduleId: 'sql-m6-ctes',
      order: 1,
      title: 'Subquery Inside WHERE',
      shortTitle: 'Scalar subquery',
      duration: '3 min',
      tagline: 'Find every product priced above the shop average without hard-coding the average number.',
      analogy: {
        title: 'Two Questions in One',
        body: 'First ask "what is the average price?" ($40). Then ask "which products cost more than $40?"',
      },
      keyTakeaways: [
        'A scalar subquery returns one single value (like 40).',
        'SQL runs the inner query first, then plugs the result into WHERE.',
        'Your query stays accurate even after prices change.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'above_avg.sql',
        sql: `SELECT name, price\nFROM products\nWHERE price > (\n  SELECT AVG(price)\n  FROM products\n);`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'A page with nothing to show',
            caption: 'All 6 products sit in the catalog. We want only items priced above average.',
            activeLines: [],
            result: { columns: ['name', 'price'], rows: [], emptyNote: 'No query yet.' },
            badge: 'CONCEPT',
          },
          {
            title: 'Inner query computes AVG(price)',
            caption: '(12 + 45 + 18 + 85 + 22 + 58) / 6 = $40. SQL keeps that single number.',
            activeLines: [4, 5],
            rowStates: { products: { p1: 'scan', p2: 'scan', p3: 'scan', p4: 'scan', p5: 'scan', p6: 'scan' } },
            result: { columns: ['avg_price'], rows: [{ id: 'avg1', cells: [40], state: 'new', flashCols: [0] }] },
            badge: 'AVG = 40',
          },
          {
            title: 'Outer WHERE keeps price > 40',
            caption: 'Lamp ($45), Backpack ($85), and Hoodie ($58) beat $40. Cheaper items dim out.',
            activeLines: [3, 6],
            rowStates: { products: { p1: 'dim', p2: 'matched', p3: 'dim', p4: 'matched', p5: 'dim', p6: 'matched' } },
            result: {
              columns: ['name', 'price'],
              rows: [
                { id: 'r2', cells: ['Lamp', 45], state: 'new', flashCols: [1] },
                { id: 'r4', cells: ['Backpack', 85], state: 'new', flashCols: [1] },
                { id: 'r6', cells: ['Hoodie', 58], state: 'new', flashCols: [1] },
              ],
            },
            badge: '3 ABOVE',
          },
          {
            title: 'Premium shelf updated',
            caption: 'The storefront shows the 3 above-average items automatically—zero magic numbers.',
            activeLines: [1, 2],
            rowStates: { products: { p1: 'dim', p2: 'matched', p3: 'dim', p4: 'matched', p5: 'dim', p6: 'matched' } },
            result: {
              columns: ['name', 'price'],
              rows: [
                { id: 'r2', cells: ['Lamp', 45] },
                { id: 'r4', cells: ['Backpack', 85] },
                { id: 'r6', cells: ['Hoodie', 58] },
              ],
            },
            app: {
              title: 'Above Average ($40+)',
              endpoint: 'shop.app/premium',
              items: [
                { title: 'Lamp', meta: 'Home · $45', badge: '+$5', tone: 'c' },
                { title: 'Hoodie', meta: 'Wear · $58', badge: '+$18', tone: 'c' },
                { title: 'Backpack', meta: 'Travel · $85', badge: '+$45', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'above_avg.sql',
        snippet: `SELECT name, price\nFROM products\nWHERE price > (\n  SELECT AVG(price)\n  FROM products\n);`,
      },
      quiz: {
        question: 'Which part runs first in a scalar subquery?',
        options: ['The inner SELECT AVG(price) query', 'The outer SELECT name, price', 'They never run together'],
        correctIndex: 0,
        explanation: 'SQL computes the inner value first, then evaluates the outer WHERE.',
      },
    },
    {
      id: 'sql-m6-l2-exists-vs-in',
      moduleId: 'sql-m6-ctes',
      order: 2,
      title: 'Check Matches with EXISTS',
      shortTitle: 'EXISTS vs IN',
      duration: '3 min',
      tagline: 'List shops that actually sell at least one product—stopping the moment the first match is found.',
      analogy: {
        title: 'Quick Peek Inside',
        body: 'You do not need to count every product in a shop—just ask "does this shop have at least one item?"',
      },
      keyTakeaways: [
        'EXISTS returns TRUE on the very first matching row.',
        'Use NOT EXISTS to safely find empty shops (even with NULLs).',
        'Avoids duplicate shop rows that a JOIN can create.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'active_shops.sql',
        sql: `SELECT s.shop, s.city\nFROM shops s\nWHERE EXISTS (\n  SELECT 1 FROM products p\n  WHERE p.shop_id = s.id\n);`,
        tables: [
          SHOPS,
          {
            id: 'products',
            name: 'products',
            role: 'a',
            pkColumn: 'id',
            fkColumns: ['shop_id'],
            columns: ['id', 'name', 'shop_id'],
            rows: [
              { id: 'p1', cells: [1, 'Mug', 10] },
              { id: 'p2', cells: [2, 'Lamp', 10] },
              { id: 'p3', cells: [3, 'Cap', 30] },
              { id: 'p4', cells: [4, 'Backpack', 20] },
            ],
          },
        ],
        steps: [
          {
            title: '4 shops, 1 has zero products',
            caption: 'HomeCo, Trail, and WearLab all have products. DeskCo (#40) is empty.',
            activeLines: [2],
            result: { columns: ['shop', 'city'], rows: [], emptyNote: 'Checking which shops have items...' },
            badge: 'CONCEPT',
          },
          {
            title: 'EXISTS finds first match per shop',
            caption: 'HomeCo matches Mug and stops immediately—no duplicate row even though Lamp also matches.',
            activeLines: [3, 4, 5],
            joinLinks: [
              { fromTable: 'shops', fromRowId: 's1', toTable: 'products', toRowId: 'p1', tone: 'c' },
              { fromTable: 'shops', fromRowId: 's2', toTable: 'products', toRowId: 'p4', tone: 'b' },
              { fromTable: 'shops', fromRowId: 's3', toTable: 'products', toRowId: 'p3', tone: 'a' },
            ],
            rowStates: {
              shops: { s1: 'matched', s2: 'matched', s3: 'matched', s4: 'active' },
              products: { p1: 'matched', p2: 'dim', p3: 'matched', p4: 'matched' },
            },
            result: {
              columns: ['shop', 'city'],
              rows: [
                { id: 'r1', cells: ['HomeCo', 'NYC'], state: 'new' },
                { id: 'r2', cells: ['Trail', 'Austin'], state: 'new' },
                { id: 'r3', cells: ['WearLab', 'LA'], state: 'new' },
              ],
            },
            badge: '3 ACTIVE',
          },
          {
            title: 'Empty DeskCo returns FALSE',
            caption: 'No product row has shop_id = 40, so DeskCo drops cleanly.',
            activeLines: [3, 6],
            rowStates: {
              shops: { s1: 'matched', s2: 'matched', s3: 'matched', s4: 'dropped' },
              products: { p1: 'dim', p2: 'dim', p3: 'dim', p4: 'dim' },
            },
            result: {
              columns: ['shop', 'city'],
              rows: [
                { id: 'r1', cells: ['HomeCo', 'NYC'] },
                { id: 'r2', cells: ['Trail', 'Austin'] },
                { id: 'r3', cells: ['WearLab', 'LA'] },
              ],
            },
            badge: '1 SKIPPED',
          },
          {
            title: 'Unique active shop list',
            caption: 'Each active shop appears exactly once on your marketplace page.',
            activeLines: [1],
            result: {
              columns: ['shop', 'city'],
              rows: [
                { id: 'r1', cells: ['HomeCo', 'NYC'] },
                { id: 'r2', cells: ['Trail', 'Austin'] },
                { id: 'r3', cells: ['WearLab', 'LA'] },
              ],
            },
            app: {
              title: 'Open Shops',
              endpoint: 'shop.app/shops?active=1',
              items: [
                { title: 'HomeCo', meta: 'NYC · has items', badge: 'live', tone: 'ok' },
                { title: 'Trail', meta: 'Austin · has items', badge: 'live', tone: 'ok' },
                { title: 'WearLab', meta: 'LA · has items', badge: 'live', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'active_shops.sql',
        snippet: `SELECT s.shop, s.city\nFROM shops s\nWHERE EXISTS (\n  SELECT 1 FROM products p\n  WHERE p.shop_id = s.id\n);`,
      },
      comparison: {
        headers: ['Check', 'Duplicates?', 'NULL safety'],
        rows: [
          ['EXISTS', 'Never', 'Always safe'],
          ['NOT IN', 'No', 'Breaks if subquery has NULL'],
          ['INNER JOIN', 'Yes (1 per child)', 'Safe'],
        ],
      },
      quiz: {
        question: 'Why does HomeCo appear only once even though it sells 2 products?',
        options: ['EXISTS stops at the first matching row', 'SQL deletes Lamp', 'city must be unique'],
        correctIndex: 0,
        explanation: 'EXISTS only checks whether at least one matching row exists.',
      },
    },
    {
      id: 'sql-m6-l3-with-cte',
      moduleId: 'sql-m6-ctes',
      order: 3,
      title: 'Readable Pipelines with WITH (CTE)',
      shortTitle: 'WITH CTEs',
      duration: '3 min',
      tagline: 'Name your intermediate step with WITH so complex queries read cleanly top to bottom.',
      analogy: {
        title: 'Labeled Prep Bowl',
        body: 'Put category totals in a named bowl called totals, then pick the winners in the final SELECT.',
      },
      keyTakeaways: [
        'WITH name AS (...) creates a temporary named result for one query.',
        'Easier to read and debug than deeply nested subqueries.',
        'Chain multiple CTEs with commas: WITH a AS (...), b AS (...).',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'cte_pipeline.sql',
        sql: `WITH totals AS (\n  SELECT\n    category,\n    SUM(price) AS total\n  FROM products\n  GROUP BY category\n)\nSELECT category, total\nFROM totals\nWHERE total >= 60;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Raw product rows enter',
            caption: 'Instead of nesting subqueries inside WHERE, we define a named step called totals.',
            activeLines: [5],
            result: { columns: ['category', 'total'], rows: [], emptyNote: 'Preparing CTE: totals...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Step 1: build the totals CTE',
            caption: 'Travel = $107, Wear = $76, Home = $57.',
            activeLines: [1, 2, 3, 4, 5, 6, 7],
            result: {
              columns: ['category', 'total'],
              rows: [
                { id: 't', cells: ['Travel', 107], state: 'new', barPct: 100 },
                { id: 'w', cells: ['Wear', 76], state: 'new', barPct: 71 },
                { id: 'h', cells: ['Home', 57], state: 'dim', barPct: 53 },
              ],
            },
            badge: 'CTE READY',
          },
          {
            title: 'Step 2: filter totals >= 60',
            caption: 'Home ($57) drops out cleanly. Travel ($107) and Wear ($76) stay.',
            activeLines: [9, 10],
            result: {
              columns: ['category', 'total'],
              rows: [
                { id: 't', cells: ['Travel', 107], barPct: 100, flashCols: [1] },
                { id: 'w', cells: ['Wear', 76], barPct: 71, flashCols: [1] },
              ],
            },
            badge: '2 KEPT',
          },
          {
            title: 'Clean report rendered',
            caption: 'Top-to-bottom readability—anyone on your team understands the query in 10 seconds.',
            activeLines: [8],
            result: {
              columns: ['category', 'total'],
              rows: [
                { id: 't', cells: ['Travel', 107], barPct: 100 },
                { id: 'w', cells: ['Wear', 76], barPct: 71 },
              ],
            },
            app: {
              title: 'Top Categories ($60+)',
              items: [
                { title: 'Travel', meta: 'catalog value', badge: '$107', tone: 'ok' },
                { title: 'Wear', meta: 'catalog value', badge: '$76', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'cte_pipeline.sql',
        snippet: `WITH totals AS (\n  SELECT\n    category,\n    SUM(price) AS total\n  FROM products\n  GROUP BY category\n)\nSELECT category, total\nFROM totals\nWHERE total >= 60;`,
      },
      quiz: {
        question: 'Does a WITH CTE permanently create a new table in your database?',
        options: ['No — it exists only while that query runs', 'Yes — saved forever', 'Only if you add PRIMARY KEY'],
        correctIndex: 0,
        explanation: 'CTEs are temporary named results scoped strictly to the single query.',
      },
    },
    {
      id: 'sql-m6-l4-recursive-cte',
      moduleId: 'sql-m6-ctes',
      order: 4,
      title: 'Category Trees (Recursive CTE)',
      shortTitle: 'Recursive CTE',
      duration: '3 min',
      tagline: 'Walk nested folders like Store → Home → Lighting → Desk Lamps in one single query.',
      analogy: {
        title: 'Following Breadcrumbs Down',
        body: 'Start at the root category (parent_id IS NULL), then keep finding children until no more remain.',
      },
      keyTakeaways: [
        'Every recursive CTE has a base query and a recursive query joined by UNION ALL.',
        'The base query picks the starting root row(s).',
        'Stops automatically when a pass finds 0 new child rows.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'tree.sql',
        sql: `WITH RECURSIVE tree AS (\n  SELECT id, name, 0 AS depth\n  FROM categories\n  WHERE parent_id IS NULL\n  UNION ALL\n  SELECT c.id, c.name, t.depth + 1\n  FROM categories c\n  JOIN tree t ON c.parent_id = t.id\n)\nSELECT name, depth FROM tree;`,
        tables: [
          {
            id: 'categories',
            name: 'categories',
            role: 'c',
            pkColumn: 'id',
            fkColumns: ['parent_id'],
            columns: ['id', 'name', 'parent_id'],
            rows: [
              { id: 'c1', cells: [1, 'Store', null] },
              { id: 'c2', cells: [2, 'Home', 1] },
              { id: 'c3', cells: [3, 'Lighting', 2] },
              { id: 'c4', cells: [4, 'Lamps', 3] },
              { id: 'c5', cells: [5, 'Travel', 1] },
            ],
          },
        ],
        steps: [
          {
            title: 'Base query picks the root node',
            caption: 'Store has parent_id = NULL, so it starts the tree at depth = 0.',
            activeLines: [2, 3, 4],
            rowStates: { categories: { c1: 'matched', c2: 'dim', c3: 'dim', c4: 'dim', c5: 'dim' } },
            result: { columns: ['name', 'depth'], rows: [{ id: 't1', cells: ['Store', 0], state: 'new' }] },
            badge: 'DEPTH 0',
          },
          {
            title: 'Pass 1 finds direct children',
            caption: 'Home and Travel both point to Store (id = 1), landing at depth = 1.',
            activeLines: [6, 7, 8],
            rowStates: { categories: { c1: 'dim', c2: 'matched', c3: 'dim', c4: 'dim', c5: 'matched' } },
            result: {
              columns: ['name', 'depth'],
              rows: [
                { id: 't1', cells: ['Store', 0] },
                { id: 't2', cells: ['Home', 1], state: 'new' },
                { id: 't5', cells: ['Travel', 1], state: 'new' },
              ],
            },
            badge: 'DEPTH 1',
          },
          {
            title: 'Pass 2 & 3 walk deeper',
            caption: 'Lighting (depth 2) and Lamps (depth 3) are discovered until 0 children remain.',
            activeLines: [6, 7, 8],
            rowStates: { categories: { c1: 'dim', c2: 'dim', c3: 'matched', c4: 'matched', c5: 'dim' } },
            result: {
              columns: ['name', 'depth'],
              rows: [
                { id: 't1', cells: ['Store', 0] },
                { id: 't2', cells: ['Home', 1] },
                { id: 't5', cells: ['Travel', 1] },
                { id: 't3', cells: ['Lighting', 2], state: 'new' },
                { id: 't4', cells: ['Lamps', 3], state: 'new' },
              ],
            },
            badge: 'DEPTH 3',
          },
          {
            title: 'Shop breadcrumb menu built',
            caption: 'Store › Home › Lighting › Lamps ready for your storefront sidebar.',
            activeLines: [10],
            result: {
              columns: ['name', 'depth'],
              rows: [
                { id: 't1', cells: ['Store', 0] },
                { id: 't2', cells: ['Home', 1] },
                { id: 't5', cells: ['Travel', 1] },
                { id: 't3', cells: ['Lighting', 2] },
                { id: 't4', cells: ['Lamps', 3] },
              ],
            },
            app: {
              title: 'Category Menu',
              items: [
                { title: 'Store', meta: 'root', badge: 'd0', tone: 'a' },
                { title: 'Home', meta: 'under Store', badge: 'd1', tone: 'b' },
                { title: 'Lighting', meta: 'under Home', badge: 'd2', tone: 'c' },
                { title: 'Lamps', meta: 'under Lighting', badge: 'd3', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'tree.sql',
        snippet: `WITH RECURSIVE tree AS (\n  SELECT id, name, 0 AS depth\n  FROM categories\n  WHERE parent_id IS NULL\n  UNION ALL\n  SELECT c.id, c.name, t.depth + 1\n  FROM categories c\n  JOIN tree t ON c.parent_id = t.id\n)\nSELECT name, depth FROM tree;`,
      },
      quiz: {
        question: 'When does a WITH RECURSIVE query stop looping?',
        options: ['When a pass returns 0 new rows', 'After exactly 3 passes', 'Never — it loops forever'],
        correctIndex: 0,
        explanation: 'Recursion terminates naturally once the recursive term produces no new rows.',
      },
    },
  ],
};
