import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const PRODUCTS: SqlTableDef = {
  id: 'products',
  name: 'products',
  role: 'a',
  pkColumn: 'id',
  columns: ['id', 'name', 'category', 'price', 'stock'],
  rows: [
    { id: 'p1', cells: [1, 'Mug', 'Home', 12, 'in'] },
    { id: 'p2', cells: [2, 'Lamp', 'Home', 45, 'low'] },
    { id: 'p3', cells: [3, 'Cap', 'Wear', 18, 'in'] },
    { id: 'p4', cells: [4, 'Backpack', 'Travel', 85, 'low'] },
    { id: 'p5', cells: [5, 'Bottle', 'Travel', 22, 'in'] },
    { id: 'p6', cells: [6, 'Hoodie', 'Wear', 60, 'low'] },
    { id: 'p7', cells: [7, 'Scarf', 'Wear', 28, 'in'] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule02: Module = {
  id: 'sql-m2-filtering',
  order: 2,
  title: 'Picking & Filtering Rows',
  shortTitle: 'Filtering',
  description: 'Choose exact columns, filter products with WHERE, match categories or price ranges, and sort bestsellers.',
  tone: 'sky',
  lessons: [
    {
      id: 'sql-m2-l1-select-alias',
      moduleId: 'sql-m2-filtering',
      order: 1,
      title: 'SELECT Exact Columns',
      shortTitle: 'SELECT columns',
      duration: '3 min',
      tagline: 'List only the columns your price card needs, and rename any column cleanly with AS.',
      analogy: {
        title: 'Clean Price Tag',
        body: 'Your shelf card only displays the product name and price—so leave out id, category, and stock.',
      },
      keyTakeaways: [
        'SELECT * returns every column.',
        'Picking columns keeps shop APIs fast and small.',
        'AS renames a column in the result without editing the table.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'select.sql',
        sql: `SELECT name, price AS usd\nFROM products;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Table holds 5 columns',
            caption: 'Every row in products stores id, name, category, price, and stock.',
            activeLines: [],
            result: { columns: ['name', 'usd'], rows: [], emptyNote: 'No query run yet.' },
            badge: 'CONCEPT',
          },
          {
            title: 'FROM reads all 7 products',
            caption: 'All 7 items enter the query before trimming columns.',
            activeLines: [2],
            rowStates: { products: { p1: 'scan', p2: 'scan', p3: 'scan', p4: 'scan', p5: 'scan', p6: 'scan', p7: 'scan' } },
            result: { columns: ['name', 'usd'], rows: [], emptyNote: 'Reading 7 rows...' },
            badge: 'SCAN',
          },
          {
            title: 'SELECT keeps just name & price',
            caption: 'id, category, and stock are dropped. price shows up labeled "usd" thanks to AS.',
            activeLines: [1],
            activeCols: { products: ['name', 'price'] },
            result: {
              columns: ['name', 'usd'],
              rows: [
                { id: 'r1', cells: ['Mug', 12], state: 'new', flashCols: [1] },
                { id: 'r2', cells: ['Lamp', 45], state: 'new', flashCols: [1] },
                { id: 'r3', cells: ['Cap', 18], state: 'new', flashCols: [1] },
                { id: 'r4', cells: ['Backpack', 85], state: 'new', flashCols: [1] },
                { id: 'r5', cells: ['Bottle', 22], state: 'new', flashCols: [1] },
                { id: 'r6', cells: ['Hoodie', 60], state: 'new', flashCols: [1] },
                { id: 'r7', cells: ['Scarf', 28], state: 'new', flashCols: [1] },
              ],
            },
            badge: 'PROJECT',
          },
          {
            title: 'Clean price list rendered in shop',
            caption: 'Your storefront gets 7 tiny 2-field rows instead of carrying unused columns.',
            activeLines: [1, 2],
            activeCols: { products: ['name', 'price'] },
            result: {
              columns: ['name', 'usd'],
              rows: [
                { id: 'r1', cells: ['Mug', 12] },
                { id: 'r2', cells: ['Lamp', 45] },
                { id: 'r3', cells: ['Cap', 18] },
                { id: 'r4', cells: ['Backpack', 85] },
                { id: 'r5', cells: ['Bottle', 22] },
                { id: 'r6', cells: ['Hoodie', 60] },
                { id: 'r7', cells: ['Scarf', 28] },
              ],
            },
            app: {
              title: 'Price List',
              endpoint: 'shop.app/prices',
              items: [
                { title: 'Mug', meta: '$12', badge: 'Home', tone: 'ok' },
                { title: 'Lamp', meta: '$45', badge: 'Home', tone: 'c' },
                { title: 'Backpack', meta: '$85', badge: 'Travel', tone: 'warn' },
                { title: 'Scarf', meta: '$28', badge: 'Wear', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'select.sql',
        snippet: `SELECT name, price AS usd\nFROM products;`,
      },
      quiz: {
        question: 'What does AS usd do in SELECT price AS usd?',
        options: ['Renames that column to "usd" in the result', 'Deletes the column', 'Converts currency'],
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
      tagline: 'Test every product with one rule—or chain rules with AND (both true) and OR (either true).',
      analogy: {
        title: 'Two Shop Filters',
        body: 'First check: category is Wear. Second check: price > 25. AND keeps only items passing both.',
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
        sql: `SELECT name, category, price\nFROM products\nWHERE category = 'Wear'\n  AND price > 25;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Start with all 7 products',
            caption: 'Every item sits in the catalog waiting to be filtered.',
            activeLines: [2],
            result: { columns: ['name', 'category', 'price'], rows: [], emptyNote: 'Ready to filter 7 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Check 1: category = "Wear"',
            caption: '3 items belong to Wear: Cap ($18), Hoodie ($60), and Scarf ($28).',
            activeLines: [3],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'active', p4: 'dim', p5: 'dim', p6: 'active', p7: 'active' } },
            result: {
              columns: ['name', 'category', 'price'],
              rows: [
                { id: 'r3', cells: ['Cap', 'Wear', 18] },
                { id: 'r6', cells: ['Hoodie', 'Wear', 60] },
                { id: 'r7', cells: ['Scarf', 'Wear', 28] },
              ],
            },
            badge: '3 MATCH',
          },
          {
            title: 'Check 2: AND price > 25',
            caption: 'Cap ($18) drops out. Only Hoodie ($60) and Scarf ($28) pass both checks.',
            activeLines: [4],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'dropped', p4: 'dim', p5: 'dim', p6: 'matched', p7: 'matched' } },
            result: {
              columns: ['name', 'category', 'price'],
              rows: [
                { id: 'r6', cells: ['Hoodie', 'Wear', 60], state: 'new', flashCols: [2] },
                { id: 'r7', cells: ['Scarf', 'Wear', 28], state: 'new', flashCols: [2] },
              ],
            },
            badge: '2 KEPT',
          },
          {
            title: 'Filtered shop shelf ready',
            caption: 'Only the 2 Wear items over $25 show up on the storefront.',
            activeLines: [1],
            rowStates: { products: { p1: 'dim', p2: 'dim', p3: 'dim', p4: 'dim', p5: 'dim', p6: 'matched', p7: 'matched' } },
            result: {
              columns: ['name', 'category', 'price'],
              rows: [
                { id: 'r6', cells: ['Hoodie', 'Wear', 60] },
                { id: 'r7', cells: ['Scarf', 'Wear', 28] },
              ],
            },
            app: {
              title: 'Wear Over $25',
              endpoint: 'shop.app/wear?min=25',
              items: [
                { title: 'Hoodie', meta: 'Wear · $60', badge: '$60', tone: 'warn' },
                { title: 'Scarf', meta: 'Wear · $28', badge: '$28', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'where.sql',
        snippet: `SELECT name, category, price\nFROM products\nWHERE category = 'Wear'\n  AND price > 25;`,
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
      tagline: 'Match categories with IN, a budget range with BETWEEN, or part of a name with LIKE "%".',
      analogy: {
        title: 'Storefront Search Bar',
        body: 'IN picks multiple checkboxes. BETWEEN is your min–max price slider. LIKE matches typed letters with %.',
      },
      keyTakeaways: [
        "category IN ('Home', 'Travel') is cleaner than repeating OR.",
        'BETWEEN 20 AND 60 includes both $20 and $60.',
        '% in LIKE matches zero or more characters.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'shortcuts.sql',
        sql: `SELECT name, category, price\nFROM products\nWHERE category IN (\n  'Home', 'Travel'\n)\n  AND price BETWEEN 20 AND 60;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Start with 7 products',
            caption: 'We want Home or Travel items priced between $20 and $60.',
            activeLines: [2],
            result: { columns: ['name', 'category', 'price'], rows: [], emptyNote: 'Checking 7 products...' },
            badge: 'CONCEPT',
          },
          {
            title: "Match category IN ('Home', 'Travel')",
            caption: 'Mug, Lamp, Backpack, and Bottle stay lit. Wear items dim out.',
            activeLines: [3, 4, 5],
            rowStates: { products: { p1: 'active', p2: 'active', p3: 'dim', p4: 'active', p5: 'active', p6: 'dim', p7: 'dim' } },
            result: {
              columns: ['name', 'category', 'price'],
              rows: [
                { id: 'r1', cells: ['Mug', 'Home', 12] },
                { id: 'r2', cells: ['Lamp', 'Home', 45] },
                { id: 'r4', cells: ['Backpack', 'Travel', 85] },
                { id: 'r5', cells: ['Bottle', 'Travel', 22] },
              ],
            },
            badge: 'IN LIST',
          },
          {
            title: 'Keep price BETWEEN 20 AND 60',
            caption: 'Mug ($12) is too low and Backpack ($85) is too high. Lamp and Bottle stay.',
            activeLines: [6],
            rowStates: { products: { p1: 'dropped', p2: 'matched', p3: 'dim', p4: 'dropped', p5: 'matched', p6: 'dim', p7: 'dim' } },
            result: {
              columns: ['name', 'category', 'price'],
              rows: [
                { id: 'r2', cells: ['Lamp', 'Home', 45], state: 'new', flashCols: [2] },
                { id: 'r5', cells: ['Bottle', 'Travel', 22], state: 'new', flashCols: [2] },
              ],
            },
            badge: 'BETWEEN',
          },
          {
            title: 'Final filtered view',
            caption: 'Only the 2 items matching both shortcuts appear in your shop grid.',
            activeLines: [1],
            rowStates: { products: { p1: 'dim', p2: 'matched', p3: 'dim', p4: 'dim', p5: 'matched', p6: 'dim', p7: 'dim' } },
            result: {
              columns: ['name', 'category', 'price'],
              rows: [
                { id: 'r2', cells: ['Lamp', 'Home', 45] },
                { id: 'r5', cells: ['Bottle', 'Travel', 22] },
              ],
            },
            app: {
              title: 'Gift Picks ($20–$60)',
              items: [
                { title: 'Lamp', meta: 'Home · $45', badge: 'match', tone: 'b' },
                { title: 'Bottle', meta: 'Travel · $22', badge: 'match', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'shortcuts.sql',
        snippet: `SELECT name, category, price\nFROM products\nWHERE category IN (\n  'Home', 'Travel'\n)\n  AND price BETWEEN 20 AND 60;\n-- text match: WHERE name LIKE 'B%'`,
      },
      quiz: {
        question: "Which product matches WHERE name LIKE 'B%'?",
        options: ['Backpack', 'Mug', 'Lamp'],
        correctIndex: 0,
        explanation: 'The % wildcard matches any characters after B.',
      },
    },
    {
      id: 'sql-m2-l4-order-limit',
      moduleId: 'sql-m2-filtering',
      order: 4,
      title: 'ORDER BY, LIMIT & OFFSET',
      shortTitle: 'Sort & top rows',
      duration: '3 min',
      tagline: 'Sort products highest-price first with ORDER BY DESC, then paginate with LIMIT and OFFSET.',
      analogy: {
        title: 'Shop Sort Dropdown',
        body: 'Sort high-to-low, show 3 items on page 1 (LIMIT 3), or skip 3 for page 2 (OFFSET 3).',
      },
      keyTakeaways: [
        'ORDER BY defaults to ASC (cheapest first); add DESC for priciest first.',
        'LIMIT picks how many cards appear per page.',
        'OFFSET skips that many rows for the next page.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'top_three.sql',
        sql: `SELECT name, price\nFROM products\nORDER BY price DESC\nLIMIT 3 OFFSET 0;`,
        tables: [PRODUCTS],
        steps: [
          {
            title: 'Unsorted products enter',
            caption: 'In the table, rows sit in insert order (id 1 → 7).',
            activeLines: [2],
            result: { columns: ['name', 'price'], rows: [], emptyNote: 'Reading 7 rows...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Sort highest → lowest (DESC)',
            caption: 'Backpack ($85) moves to #1, Hoodie ($60) to #2, Lamp ($45) to #3.',
            activeLines: [3],
            result: {
              columns: ['name', 'price'],
              rows: [
                { id: 'r4', cells: ['Backpack', 85], barPct: 100 },
                { id: 'r6', cells: ['Hoodie', 60], barPct: 71 },
                { id: 'r2', cells: ['Lamp', 45], barPct: 53 },
                { id: 'r7', cells: ['Scarf', 28], barPct: 33, state: 'dim' },
                { id: 'r5', cells: ['Bottle', 22], barPct: 26, state: 'dim' },
                { id: 'r3', cells: ['Cap', 18], barPct: 21, state: 'dim' },
                { id: 'r1', cells: ['Mug', 12], barPct: 14, state: 'dim' },
              ],
            },
            badge: 'SORTED',
          },
          {
            title: 'LIMIT 3 slices Page 1',
            caption: 'Only the top 3 items come back; rows 4–7 are skipped.',
            activeLines: [4],
            rowStates: { products: { p4: 'matched', p6: 'matched', p2: 'matched', p1: 'dim', p3: 'dim', p5: 'dim', p7: 'dim' } },
            result: {
              columns: ['name', 'price'],
              rows: [
                { id: 'r4', cells: ['Backpack', 85], state: 'new', barPct: 100 },
                { id: 'r6', cells: ['Hoodie', 60], state: 'new', barPct: 71 },
                { id: 'r2', cells: ['Lamp', 45], state: 'new', barPct: 53 },
              ],
            },
            app: {
              title: 'Top 3 Priciest',
              endpoint: 'shop.app/items?page=1',
              items: [
                { title: 'Backpack', meta: '$85', badge: '#1', tone: 'warn' },
                { title: 'Hoodie', meta: '$60', badge: '#2', tone: 'c' },
                { title: 'Lamp', meta: '$45', badge: '#3', tone: 'b' },
              ],
            },
            badge: 'PAGE 1',
          },
          {
            title: 'Tip: OFFSET 3 gets Page 2',
            caption: 'Skip the top 3 and take the next 3: Scarf, Bottle, and Cap.',
            activeLines: [4],
            rowStates: { products: { p4: 'dim', p6: 'dim', p2: 'dim', p7: 'matched', p5: 'matched', p3: 'matched', p1: 'dim' } },
            result: {
              columns: ['name', 'price'],
              rows: [
                { id: 'r7', cells: ['Scarf', 28], state: 'new', barPct: 33 },
                { id: 'r5', cells: ['Bottle', 22], state: 'new', barPct: 26 },
                { id: 'r3', cells: ['Cap', 18], state: 'new', barPct: 21 },
              ],
            },
            badge: 'PAGE 2',
          },
        ],
      },
      code: {
        filename: 'top_three.sql',
        snippet: `SELECT name, price\nFROM products\nORDER BY price DESC\nLIMIT 3 OFFSET 0;`,
      },
      quiz: {
        question: 'Which keyword flips ORDER BY to put the highest prices first?',
        options: ['DESC', 'ASC', 'LIMIT'],
        correctIndex: 0,
        explanation: 'DESC sorts descending (highest to lowest).',
      },
    },
  ],
};
