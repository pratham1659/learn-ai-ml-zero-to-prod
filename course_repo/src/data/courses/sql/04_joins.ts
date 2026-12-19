import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const PRODUCTS_FK: SqlTableDef = {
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
    { id: 'p5', cells: [5, 'Bottle', 20] },
    { id: 'p6', cells: [6, 'Sample', null] },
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

export const sqlModule04: Module = {
  id: 'sql-m4-joins',
  order: 4,
  title: 'Connecting Tables (Joins)',
  shortTitle: 'Joins',
  description: 'Link products to shops and watch rows pair up with live dashed links across INNER, LEFT, and bundle joins.',
  tone: 'mint',
  lessons: [
    {
      id: 'sql-m4-l1-foreign-keys',
      moduleId: 'sql-m4-joins',
      order: 1,
      title: 'How Two Tables Link',
      shortTitle: 'How tables link',
      duration: '3 min',
      tagline: 'Instead of repeating shop names and cities on every product, store shop_id and link to shops.',
      analogy: {
        title: 'Pointing by Shop ID',
        body: 'Mug and Lamp both store shop_id = 10. That number points straight to HomeCo (NYC) in the shops table.',
      },
      keyTakeaways: [
        'One shop can sell many products.',
        'shop_id is a Foreign Key pointing to shops.id.',
        'Update HomeCo’s city once in shops and every linked product stays updated.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'link_tables.sql',
        sql: `SELECT p.name, s.shop, s.city\nFROM products p\nJOIN shops s ON p.shop_id = s.id;`,
        tables: [PRODUCTS_FK, SHOPS],
        steps: [
          {
            title: 'Two separate tidy tables',
            caption: 'products stores item names + shop_id. shops stores shop name + city.',
            activeLines: [],
            result: { columns: ['name', 'shop', 'city'], rows: [], emptyNote: 'No join run yet.' },
            badge: 'CONCEPT',
          },
          {
            title: 'Follow shop_id = 10 to HomeCo',
            caption: 'Both Mug and Lamp point to the exact same row (id=10) in shops.',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'products', fromRowId: 'p1', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p2', toTable: 'shops', toRowId: 's1', tone: 'c' },
            ],
            rowStates: {
              products: { p1: 'active', p2: 'active', p3: 'dim', p4: 'dim', p5: 'dim', p6: 'dim' },
              shops: { s1: 'active', s2: 'dim', s3: 'dim', s4: 'dim' },
            },
            result: {
              columns: ['name', 'shop', 'city'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo', 'NYC'], state: 'new' },
                { id: 'r2', cells: ['Lamp', 'HomeCo', 'NYC'], state: 'new' },
              ],
            },
            badge: '1 → MANY',
          },
          {
            title: 'Match Trail & WearLab pairs too',
            caption: 'Backpack & Bottle link to Trail (Austin); Cap links to WearLab (LA).',
            activeLines: [3],
            joinLinks: [
              { fromTable: 'products', fromRowId: 'p1', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p2', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p4', toTable: 'shops', toRowId: 's2', tone: 'b' },
              { fromTable: 'products', fromRowId: 'p5', toTable: 'shops', toRowId: 's2', tone: 'b' },
              { fromTable: 'products', fromRowId: 'p3', toTable: 'shops', toRowId: 's3', tone: 'a' },
            ],
            rowStates: {
              products: { p1: 'matched', p2: 'matched', p3: 'matched', p4: 'matched', p5: 'matched', p6: 'dim' },
              shops: { s1: 'matched', s2: 'matched', s3: 'matched', s4: 'dim' },
            },
            result: {
              columns: ['name', 'shop', 'city'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo', 'NYC'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo', 'NYC'] },
                { id: 'r3', cells: ['Cap', 'WearLab', 'LA'], state: 'new' },
                { id: 'r4', cells: ['Backpack', 'Trail', 'Austin'], state: 'new' },
                { id: 'r5', cells: ['Bottle', 'Trail', 'Austin'], state: 'new' },
              ],
            },
            badge: '5 PAIRED',
          },
          {
            title: 'Combined storefront ready',
            caption: 'No duplicate city strings stored anywhere—yet the UI displays every item with its shop.',
            activeLines: [1],
            result: {
              columns: ['name', 'shop', 'city'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo', 'NYC'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo', 'NYC'] },
                { id: 'r3', cells: ['Cap', 'WearLab', 'LA'] },
                { id: 'r4', cells: ['Backpack', 'Trail', 'Austin'] },
                { id: 'r5', cells: ['Bottle', 'Trail', 'Austin'] },
              ],
            },
            app: {
              title: 'Shop Directory',
              items: [
                { title: 'Mug', meta: 'HomeCo', badge: 'NYC', tone: 'a' },
                { title: 'Backpack', meta: 'Trail', badge: 'Austin', tone: 'b' },
                { title: 'Cap', meta: 'WearLab', badge: 'LA', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'link_tables.sql',
        snippet: `SELECT p.name, s.shop, s.city\nFROM products p\nJOIN shops s ON p.shop_id = s.id;`,
      },
      quiz: {
        question: 'What does ON p.shop_id = s.id do?',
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
        body: 'Sample has no shop (NULL) and DeskCo has no products yet. INNER JOIN leaves both out.',
      },
      keyTakeaways: [
        'JOIN and INNER JOIN mean the exact same thing.',
        'Unmatched rows on either side are excluded.',
        'Use INNER JOIN when you only want complete listings.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'inner_join.sql',
        sql: `SELECT p.name, s.shop\nFROM products p\nINNER JOIN shops s\n  ON p.shop_id = s.id;`,
        tables: [PRODUCTS_FK, SHOPS],
        steps: [
          {
            title: 'Start with 6 products and 4 shops',
            caption: 'Notice Sample has shop_id = NULL, and DeskCo (id=40) lists 0 products.',
            activeLines: [2],
            rowStates: {
              products: { p6: 'active' },
              shops: { s4: 'active' },
            },
            result: { columns: ['name', 'shop'], rows: [], emptyNote: 'Checking pairs...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Pair all matching IDs',
            caption: '5 products match 3 shops cleanly across the dashed links.',
            activeLines: [3, 4],
            joinLinks: [
              { fromTable: 'products', fromRowId: 'p1', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p2', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p3', toTable: 'shops', toRowId: 's3', tone: 'a' },
              { fromTable: 'products', fromRowId: 'p4', toTable: 'shops', toRowId: 's2', tone: 'b' },
              { fromTable: 'products', fromRowId: 'p5', toTable: 'shops', toRowId: 's2', tone: 'b' },
            ],
            rowStates: {
              products: { p1: 'matched', p2: 'matched', p3: 'matched', p4: 'matched', p5: 'matched', p6: 'dropped' },
              shops: { s1: 'matched', s2: 'matched', s3: 'matched', s4: 'dropped' },
            },
            result: {
              columns: ['name', 'shop'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo'], state: 'new' },
                { id: 'r2', cells: ['Lamp', 'HomeCo'], state: 'new' },
                { id: 'r3', cells: ['Cap', 'WearLab'], state: 'new' },
                { id: 'r4', cells: ['Backpack', 'Trail'], state: 'new' },
                { id: 'r5', cells: ['Bottle', 'Trail'], state: 'new' },
              ],
            },
            badge: '5 MATCHED',
          },
          {
            title: 'Both unmatched rows drop out',
            caption: 'Sample (NULL) and DeskCo (no products) are dropped because they have no partner.',
            activeLines: [3, 4],
            rowStates: {
              products: { p1: 'matched', p2: 'matched', p3: 'matched', p4: 'matched', p5: 'matched', p6: 'dropped' },
              shops: { s1: 'matched', s2: 'matched', s3: 'matched', s4: 'dropped' },
            },
            result: {
              columns: ['name', 'shop'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo'] },
                { id: 'r3', cells: ['Cap', 'WearLab'] },
                { id: 'r4', cells: ['Backpack', 'Trail'] },
                { id: 'r5', cells: ['Bottle', 'Trail'] },
              ],
            },
            badge: '2 DROPPED',
          },
          {
            title: 'Only live shop listings appear',
            caption: 'Your marketplace receives 5 complete product-shop rows—zero NULL gaps.',
            activeLines: [1],
            result: {
              columns: ['name', 'shop'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo'] },
                { id: 'r3', cells: ['Cap', 'WearLab'] },
                { id: 'r4', cells: ['Backpack', 'Trail'] },
                { id: 'r5', cells: ['Bottle', 'Trail'] },
              ],
            },
            app: {
              title: 'Assigned Listings',
              items: [
                { title: 'Mug', meta: 'sold by HomeCo', badge: 'HomeCo', tone: 'a' },
                { title: 'Backpack', meta: 'sold by Trail', badge: 'Trail', tone: 'b' },
                { title: 'Cap', meta: 'sold by WearLab', badge: 'WearLab', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'inner_join.sql',
        snippet: `SELECT p.name, s.shop\nFROM products p\nINNER JOIN shops s\n  ON p.shop_id = s.id;`,
      },
      quiz: {
        question: 'Does INNER JOIN include Sample when its shop_id is NULL?',
        options: ['No — it is left out', 'Yes — with shop = NULL', 'Yes — paired with every shop'],
        correctIndex: 0,
        explanation: 'INNER JOIN returns only rows that match on both sides.',
      },
    },
    {
      id: 'sql-m4-l3-left-join',
      moduleId: 'sql-m4-joins',
      order: 3,
      title: 'LEFT JOIN (Keep Every Product)',
      shortTitle: 'LEFT JOIN',
      duration: '3 min',
      tagline: 'LEFT JOIN keeps ALL rows from the left table—filling missing right-side columns with NULL.',
      analogy: {
        title: 'Never Lose a Listing',
        body: 'Sample stays visible with shop = NULL so you immediately catch products missing a shop.',
      },
      keyTakeaways: [
        'Every row from the left table (products) always stays.',
        'Unmatched rows get NULL on the right.',
        'Add WHERE s.id IS NULL to list ONLY unassigned products.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'left_join.sql',
        sql: `SELECT p.name, s.shop\nFROM products p\nLEFT JOIN shops s\n  ON p.shop_id = s.id;`,
        tables: [PRODUCTS_FK, SHOPS],
        steps: [
          {
            title: 'Start with all 6 left rows',
            caption: 'LEFT JOIN promises to return all 6 products—no exceptions.',
            activeLines: [2],
            result: { columns: ['name', 'shop'], rows: [], emptyNote: 'Keeping every row in products...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Match the 5 assigned products',
            caption: 'Mug, Lamp, Cap, Backpack, and Bottle pair cleanly with their shops.',
            activeLines: [3, 4],
            joinLinks: [
              { fromTable: 'products', fromRowId: 'p1', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p2', toTable: 'shops', toRowId: 's1', tone: 'c' },
              { fromTable: 'products', fromRowId: 'p3', toTable: 'shops', toRowId: 's3', tone: 'a' },
              { fromTable: 'products', fromRowId: 'p4', toTable: 'shops', toRowId: 's2', tone: 'b' },
              { fromTable: 'products', fromRowId: 'p5', toTable: 'shops', toRowId: 's2', tone: 'b' },
            ],
            rowStates: {
              products: { p1: 'matched', p2: 'matched', p3: 'matched', p4: 'matched', p5: 'matched', p6: 'active' },
              shops: { s1: 'matched', s2: 'matched', s3: 'matched', s4: 'dim' },
            },
            result: {
              columns: ['name', 'shop'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo'] },
                { id: 'r3', cells: ['Cap', 'WearLab'] },
                { id: 'r4', cells: ['Backpack', 'Trail'] },
                { id: 'r5', cells: ['Bottle', 'Trail'] },
              ],
            },
            badge: '5 PAIRED',
          },
          {
            title: 'Keep Sample with NULL',
            caption: 'Sample has no matching shop, so SQL keeps it and fills shop with NULL.',
            activeLines: [3, 4],
            rowStates: {
              products: { p1: 'dim', p2: 'dim', p3: 'dim', p4: 'dim', p5: 'dim', p6: 'active' },
              shops: { s1: 'dim', s2: 'dim', s3: 'dim', s4: 'dim' },
            },
            result: {
              columns: ['name', 'shop'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo'] },
                { id: 'r3', cells: ['Cap', 'WearLab'] },
                { id: 'r4', cells: ['Backpack', 'Trail'] },
                { id: 'r5', cells: ['Bottle', 'Trail'] },
                { id: 'r6', cells: ['Sample', null], state: 'new', fillCols: [1] },
              ],
            },
            badge: 'NULL KEPT',
          },
          {
            title: 'Spot unassigned items instantly',
            caption: 'All 6 products render—and Sample clearly flags itself as needing a shop.',
            activeLines: [1],
            result: {
              columns: ['name', 'shop'],
              rows: [
                { id: 'r1', cells: ['Mug', 'HomeCo'] },
                { id: 'r2', cells: ['Lamp', 'HomeCo'] },
                { id: 'r3', cells: ['Cap', 'WearLab'] },
                { id: 'r4', cells: ['Backpack', 'Trail'] },
                { id: 'r5', cells: ['Bottle', 'Trail'] },
                { id: 'r6', cells: ['Sample', null], fillCols: [1] },
              ],
            },
            app: {
              title: 'All 6 Products',
              items: [
                { title: 'Mug', meta: 'HomeCo', badge: 'ok', tone: 'ok' },
                { title: 'Backpack', meta: 'Trail', badge: 'ok', tone: 'ok' },
                { title: 'Sample', meta: 'shop: NULL', badge: 'no shop', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'left_join.sql',
        snippet: `SELECT p.name, s.shop\nFROM products p\nLEFT JOIN shops s\n  ON p.shop_id = s.id;\n-- unassigned only: WHERE s.id IS NULL`,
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
      tagline: 'Power "Frequently Bought Together" by storing simple (from_id, to_id) pairs in a tiny middle table.',
      analogy: {
        title: 'Product Bundle Pairs',
        body: 'Each row in bundles stores one pair: Mug → Lamp, Mug → Cap, Backpack → Mug.',
      },
      keyTakeaways: [
        'A middle table holds one simple ID pair per row.',
        'Alias products twice (a and b) to turn both IDs into names.',
        'Never stuff comma-separated IDs inside one text column.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'bundles.sql',
        sql: `SELECT\n  a.name AS item,\n  b.name AS paired\nFROM bundles\nJOIN products a\n  ON bundles.from_id = a.id\nJOIN products b\n  ON bundles.to_id   = b.id;`,
        tables: [
          {
            id: 'bundles',
            name: 'bundles',
            role: 'c',
            columns: ['from_id', 'to_id'],
            rows: [
              { id: 'b1', cells: [1, 2] },
              { id: 'b2', cells: [1, 3] },
              { id: 'b3', cells: [4, 1] },
              { id: 'b4', cells: [2, 5] },
            ],
          },
          PRODUCTS_FK,
        ],
        steps: [
          {
            title: 'Middle table stores 4 ID pairs',
            caption: 'Numbers are tidy to store, but hard for shoppers to read directly.',
            activeLines: [4],
            result: { columns: ['item', 'paired'], rows: [], emptyNote: 'Resolving 4 ID pairs...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Join 1: resolve from_id (alias a)',
            caption: 'from_id looks up the main product name via alias a.',
            activeLines: [5, 6],
            joinLinks: [
              { fromTable: 'bundles', fromRowId: 'b1', toTable: 'products', toRowId: 'p1', tone: 'a' },
              { fromTable: 'bundles', fromRowId: 'b3', toTable: 'products', toRowId: 'p4', tone: 'a' },
            ],
            result: {
              columns: ['item', 'to_id'],
              rows: [
                { id: 'r1', cells: ['Mug', 2] },
                { id: 'r2', cells: ['Mug', 3] },
                { id: 'r3', cells: ['Backpack', 1] },
                { id: 'r4', cells: ['Lamp', 5] },
              ],
            },
            badge: 'JOIN 1',
          },
          {
            title: 'Join 2: resolve to_id (alias b)',
            caption: 'to_id looks up the recommended companion product via alias b.',
            activeLines: [7, 8],
            joinLinks: [
              { fromTable: 'bundles', fromRowId: 'b1', toTable: 'products', toRowId: 'p2', tone: 'b' },
              { fromTable: 'bundles', fromRowId: 'b4', toTable: 'products', toRowId: 'p5', tone: 'b' },
            ],
            result: {
              columns: ['item', 'paired'],
              rows: [
                { id: 'r1', cells: ['Mug', 'Lamp'], state: 'new' },
                { id: 'r2', cells: ['Mug', 'Cap'], state: 'new' },
                { id: 'r3', cells: ['Backpack', 'Mug'], state: 'new' },
                { id: 'r4', cells: ['Lamp', 'Bottle'], state: 'new' },
              ],
            },
            badge: 'JOIN 2',
          },
          {
            title: 'Bought-together shelf ready',
            caption: 'Two quick joins turned raw IDs into clean product recommendations.',
            activeLines: [1, 2, 3],
            result: {
              columns: ['item', 'paired'],
              rows: [
                { id: 'r1', cells: ['Mug', 'Lamp'] },
                { id: 'r2', cells: ['Mug', 'Cap'] },
                { id: 'r3', cells: ['Backpack', 'Mug'] },
                { id: 'r4', cells: ['Lamp', 'Bottle'] },
              ],
            },
            app: {
              title: 'Bought Together',
              items: [
                { title: 'Mug + Lamp', meta: 'bundle deal', badge: 'pair', tone: 'a' },
                { title: 'Backpack + Mug', meta: 'bundle deal', badge: 'pair', tone: 'b' },
                { title: 'Lamp + Bottle', meta: 'bundle deal', badge: 'pair', tone: 'c' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'bundles.sql',
        snippet: `SELECT\n  a.name AS item,\n  b.name AS paired\nFROM bundles\nJOIN products a\n  ON bundles.from_id = a.id\nJOIN products b\n  ON bundles.to_id   = b.id;`,
      },
      quiz: {
        question: 'Why use a tiny 2-column table for many-to-many bundles?',
        options: ['It keeps every pair clean, searchable, and easy to edit', 'SQL forbids text columns', 'It speeds up CSS'],
        correctIndex: 0,
        explanation: 'A middle (junction) table stores one clean pair per row.',
      },
    },
  ],
};
