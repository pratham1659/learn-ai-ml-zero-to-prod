import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const INVENTORY: SqlTableDef = {
  id: 'inventory',
  name: 'inventory',
  role: 'a',
  pkColumn: 'id',
  columns: ['id', 'item', 'qty', 'price'],
  rows: [
    { id: 'i1', cells: [1, 'Mug', 5, 12] },
    { id: 'i2', cells: [2, 'Lamp', 1, 45] },
    { id: 'i3', cells: [3, 'Hoodie', 4, 60] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule09: Module = {
  id: 'sql-m9-reliability-pgvector',
  order: 9,
  title: 'Transactions, JSONB & AI Vectors',
  shortTitle: 'Transactions & AI',
  description: 'Keep checkout safe with ACID transactions and row locks, query flexible JSONB specs, and run pgvector similarity search for AI/RAG.',
  tone: 'sage',
  lessons: [
    {
      id: 'sql-m9-l1-transactions',
      moduleId: 'sql-m9-reliability-pgvector',
      order: 1,
      title: 'All-or-Nothing Transactions',
      shortTitle: 'ACID transactions',
      duration: '3 min',
      tagline: 'Wrap checkout writes in BEGIN … COMMIT so either BOTH stock and payment succeed, or ROLLBACK undoes everything.',
      analogy: {
        title: 'Safe Checkout Envelope',
        body: 'If stock deduction works but card charge fails, ROLLBACK puts the Lamp right back on the shelf.',
      },
      keyTakeaways: [
        'BEGIN starts a safe transaction block.',
        'COMMIT saves every change permanently together.',
        'ROLLBACK cleanly cancels everything if any step fails.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'checkout_tx.sql',
        sql: `BEGIN;\n\nUPDATE inventory\nSET qty = qty - 1\nWHERE item = 'Lamp';\n\nINSERT INTO orders (item, total)\nVALUES ('Lamp', 45);\n\nCOMMIT;`,
        tables: [INVENTORY],
        steps: [
          {
            title: 'Start transaction with BEGIN',
            caption: 'Lamp currently has qty = 1 in stock. All changes stay invisible until COMMIT.',
            activeLines: [1],
            rowStates: { inventory: { i1: 'dim', i2: 'active', i3: 'dim' } },
            result: { columns: ['step', 'state'], rows: [{ id: 's1', cells: ['BEGIN', 'open tx'] }] },
            badge: 'BEGIN',
          },
          {
            title: 'Subtract 1 Lamp & create order',
            caption: 'Lamp qty drops 1 → 0 inside the transaction, and the $45 order is staged.',
            activeLines: [3, 4, 5, 7, 8],
            rowStates: { inventory: { i1: 'dim', i2: 'matched', i3: 'dim' } },
            result: {
              columns: ['step', 'change'],
              rows: [
                { id: 'u1', cells: ['inventory', 'Lamp qty: 1 → 0'], state: 'new', flashCols: [1] },
                { id: 'o1', cells: ['orders', 'Lamp $45 staged'], state: 'new', flashCols: [1] },
              ],
            },
            badge: 'STAGED',
          },
          {
            title: 'What if payment fails?',
            caption: 'Calling ROLLBACK restores Lamp qty = 1 and discards the order—zero bad state.',
            activeLines: [10],
            rowStates: { inventory: { i1: 'dim', i2: 'shake', i3: 'dim' } },
            result: {
              columns: ['outcome', 'lamp_qty'],
              rows: [{ id: 'rb', cells: ['On error: ROLLBACK', 1], state: 'shake' }],
            },
            badge: 'SAFE UNDO',
          },
          {
            title: 'On success: COMMIT saves both',
            caption: 'Payment succeeded, so COMMIT permanently saves qty = 0 and the order together.',
            activeLines: [10],
            rowStates: { inventory: { i1: 'dim', i2: 'matched', i3: 'dim' } },
            result: {
              columns: ['outcome', 'lamp_qty'],
              rows: [{ id: 'ok', cells: ['COMMIT succeeded', 0], state: 'new', flashCols: [1] }],
            },
            app: {
              title: 'Checkout Complete',
              items: [
                { title: 'Lamp ×1', meta: 'payment $45 ok', badge: 'saved', tone: 'ok' },
                { title: 'Inventory', meta: 'Lamp qty now 0', badge: 'synced', tone: 'b' },
              ],
            },
            badge: 'COMMIT',
          },
        ],
      },
      code: {
        filename: 'checkout_tx.sql',
        snippet: `BEGIN;\nUPDATE inventory\nSET qty = qty - 1\nWHERE item = 'Lamp';\nINSERT INTO orders (item, total)\nVALUES ('Lamp', 45);\nCOMMIT;`,
      },
      quiz: {
        question: 'What happens if an error fires before COMMIT and you run ROLLBACK?',
        options: ['Every change in that transaction is undone', 'Half the changes stay saved', 'The table is dropped'],
        correctIndex: 0,
        explanation: 'Transactions are atomic: all changes commit together or none do.',
      },
    },
    {
      id: 'sql-m9-l2-row-locks',
      moduleId: 'sql-m9-reliability-pgvector',
      order: 2,
      title: 'Prevent Overselling (FOR UPDATE)',
      shortTitle: 'Row locks',
      duration: '3 min',
      tagline: 'Stop two shoppers from buying the last Lamp at the exact same millisecond using SELECT ... FOR UPDATE.',
      analogy: {
        title: 'One Fitting Room Key',
        body: 'Shopper A locks the Lamp row first. Shopper B waits a moment, then sees qty = 0 and gets "Sold out".',
      },
      keyTakeaways: [
        'FOR UPDATE locks only the selected row(s) until COMMIT.',
        'Other buyers wait safely instead of reading stale qty = 1.',
        'Eliminates double-selling race conditions.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'lock_row.sql',
        sql: `BEGIN;\n\nSELECT qty\nFROM inventory\nWHERE item = 'Lamp'\nFOR UPDATE;\n\nUPDATE inventory\nSET qty = qty - 1\nWHERE item = 'Lamp' AND qty > 0;\n\nCOMMIT;`,
        tables: [INVENTORY],
        steps: [
          {
            title: '2 buyers click Buy on last Lamp',
            caption: 'Only qty = 1 remains. Both Buyer A and Buyer B arrive at the same millisecond.',
            activeLines: [1],
            rowStates: { inventory: { i1: 'dim', i2: 'active', i3: 'dim' } },
            result: { columns: ['buyer', 'sees_qty'], rows: [], emptyNote: 'Race condition incoming...' },
            badge: 'RACE',
          },
          {
            title: 'Buyer A locks Lamp (FOR UPDATE)',
            caption: 'Row #2 is locked for Buyer A. Buyer B politely pauses in line.',
            activeLines: [3, 4, 5, 6],
            rowStates: { inventory: { i1: 'dim', i2: 'matched', i3: 'dim' } },
            result: {
              columns: ['buyer', 'status'],
              rows: [
                { id: 'ba', cells: ['Buyer A', 'holds lock (qty=1)'], state: 'new' },
                { id: 'bb', cells: ['Buyer B', 'waiting for lock...'], state: 'dim' },
              ],
            },
            badge: 'LOCKED',
          },
          {
            title: 'Buyer A finishes → qty = 0',
            caption: 'Buyer A deducts the last Lamp and COMMIT releases the lock.',
            activeLines: [8, 9, 10, 12],
            rowStates: { inventory: { i1: 'dim', i2: 'matched', i3: 'dim' } },
            result: {
              columns: ['buyer', 'status'],
              rows: [
                { id: 'ba', cells: ['Buyer A', 'order confirmed!'], state: 'new' },
                { id: 'bb', cells: ['Buyer B', 'reads fresh qty=0'], state: 'shake' },
              ],
            },
            badge: 'SOLD OUT',
          },
          {
            title: 'Zero oversold orders',
            caption: 'Buyer A gets the Lamp cleanly; Buyer B sees "Out of stock" immediately.',
            activeLines: [12],
            result: {
              columns: ['buyer', 'result'],
              rows: [
                { id: 'ba', cells: ['Buyer A', 'Shipped (#1)'] },
                { id: 'bb', cells: ['Buyer B', 'Out of stock'] },
              ],
            },
            app: {
              title: 'Safe Stock Lock',
              items: [
                { title: 'Buyer A', meta: 'purchased Lamp', badge: 'ok', tone: 'ok' },
                { title: 'Buyer B', meta: 'blocked cleanly', badge: '0 left', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'lock_row.sql',
        snippet: `SELECT qty\nFROM inventory\nWHERE item = 'Lamp'\nFOR UPDATE;`,
      },
      quiz: {
        question: 'When does a FOR UPDATE row lock get released?',
        options: ['When the transaction ends (COMMIT or ROLLBACK)', 'After 1 millisecond', 'Never'],
        correctIndex: 0,
        explanation: 'Row locks live for the duration of the enclosing transaction.',
      },
    },
    {
      id: 'sql-m9-l3-jsonb',
      moduleId: 'sql-m9-reliability-pgvector',
      order: 3,
      title: 'Flexible Product Specs (JSONB)',
      shortTitle: 'JSONB queries',
      duration: '3 min',
      tagline: 'Store varying product specs (color, size, watts) in one JSONB column and query keys directly.',
      analogy: {
        title: 'Custom Tag Pouch',
        body: 'Lamps have "watts", Hoodies have "size"—JSONB holds each item’s extra tags without adding 50 empty columns.',
      },
      keyTakeaways: [
        "->> extracts a JSONB key as plain text.",
        '@> checks whether JSONB contains a key/value pair.',
        'Add a GIN index on JSONB columns for fast filtering.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'jsonb_specs.sql',
        sql: `SELECT\n  name,\n  specs->>'color' AS color\nFROM products\nWHERE specs @> '{"color":"red"}';`,
        tables: [
          {
            id: 'products',
            name: 'products',
            role: 'b',
            pkColumn: 'id',
            columns: ['id', 'name', 'specs'],
            rows: [
              { id: 'p1', cells: [1, 'Mug', '{"color":"red","oz":12}'] },
              { id: 'p2', cells: [2, 'Lamp', '{"watts":40}'] },
              { id: 'p3', cells: [3, 'Hoodie', '{"color":"red","size":"M"}'] },
              { id: 'p4', cells: [4, 'Cap', '{"color":"blue"}'] },
            ],
          },
        ],
        steps: [
          {
            title: 'Mixed specs inside one column',
            caption: 'Each product carries only the attributes that actually apply to it.',
            activeLines: [4],
            result: { columns: ['name', 'color'], rows: [], emptyNote: 'Checking JSONB specs...' },
            badge: 'CONCEPT',
          },
          {
            title: '@> filters matching JSON pairs',
            caption: 'Mug and Hoodie contain {"color":"red"}. Lamp and Cap drop out.',
            activeLines: [5],
            rowStates: { products: { p1: 'matched', p2: 'dropped', p3: 'matched', p4: 'dropped' } },
            result: {
              columns: ['name', 'color'],
              rows: [
                { id: 'r1', cells: ['Mug', 'red'], state: 'new', flashCols: [1] },
                { id: 'r3', cells: ['Hoodie', 'red'], state: 'new', flashCols: [1] },
              ],
            },
            badge: '2 MATCH',
          },
          {
            title: '->> pulls text value cleanly',
            caption: 'specs->>"color" extracts the plain text "red" without quotes.',
            activeLines: [3],
            result: {
              columns: ['name', 'color'],
              rows: [
                { id: 'r1', cells: ['Mug', 'red'] },
                { id: 'r3', cells: ['Hoodie', 'red'] },
              ],
            },
            badge: 'EXTRACTED',
          },
          {
            title: 'Dynamic filter shelf ready',
            caption: 'Add new product attributes anytime with zero ALTER TABLE migrations.',
            activeLines: [1, 2, 3],
            result: {
              columns: ['name', 'color'],
              rows: [
                { id: 'r1', cells: ['Mug', 'red'] },
                { id: 'r3', cells: ['Hoodie', 'red'] },
              ],
            },
            app: {
              title: 'Color: Red',
              items: [
                { title: 'Mug', meta: '12 oz · red', badge: 'red', tone: 'warn' },
                { title: 'Hoodie', meta: 'size M · red', badge: 'red', tone: 'warn' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'jsonb_specs.sql',
        snippet: `SELECT\n  name,\n  specs->>'color' AS color\nFROM products\nWHERE specs @> '{"color":"red"}';`,
      },
      quiz: {
        question: 'Which operator extracts a JSONB key as plain text?',
        options: ['->>', 'LIKE', 'JOIN'],
        correctIndex: 0,
        explanation: '->> returns the value as text (whereas -> returns JSON).',
      },
    },
    {
      id: 'sql-m9-l4-pgvector',
      moduleId: 'sql-m9-reliability-pgvector',
      order: 4,
      title: 'AI Similarity Search (pgvector)',
      shortTitle: 'pgvector RAG search',
      duration: '3 min',
      tagline: 'Store AI embeddings inside Postgres and rank the closest matching products by cosine distance (<=>).',
      analogy: {
        title: 'Matching by Meaning',
        body: 'Searching "cozy winter gift" finds Hoodie and Mug even when those exact words are not in their titles.',
      },
      keyTakeaways: [
        '<=> computes cosine distance (smaller = more similar).',
        'ORDER BY distance LIMIT K fetches the top-K chunks for RAG.',
        'Keep your relational tables and AI vectors inside one database.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'vector_search.sql',
        sql: `SELECT\n  name,\n  embedding <=> '[0.9, 0.2]'\n    AS dist\nFROM products\nORDER BY dist ASC\nLIMIT 3;`,
        tables: [
          {
            id: 'products',
            name: 'products',
            role: 'c',
            pkColumn: 'id',
            columns: ['id', 'name', 'embedding'],
            rows: [
              { id: 'p1', cells: [1, 'Hoodie', '[0.88, 0.25]'] },
              { id: 'p2', cells: [2, 'Scarf', '[0.85, 0.30]'] },
              { id: 'p3', cells: [3, 'Mug', '[0.76, 0.42]'] },
              { id: 'p4', cells: [4, 'Cap', '[0.20, 0.90]'] },
              { id: 'p5', cells: [5, 'Bottle', '[0.15, 0.92]'] },
            ],
          },
        ],
        steps: [
          {
            title: 'User searches "cozy winter gift"',
            caption: 'An embedding model turns that phrase into vector [0.9, 0.2].',
            activeLines: [5],
            result: { columns: ['name', 'dist'], rows: [], emptyNote: 'Comparing vectors...' },
            badge: 'EMBEDDED',
          },
          {
            title: 'Compute cosine distance (<=>)',
            caption: 'Hoodie (0.04), Scarf (0.08), and Mug (0.19) sit closest to [0.9, 0.2].',
            activeLines: [3, 4],
            rowStates: { products: { p1: 'matched', p2: 'matched', p3: 'matched', p4: 'dim', p5: 'dim' } },
            result: {
              columns: ['name', 'dist'],
              rows: [
                { id: 'v1', cells: ['Hoodie', 0.04], barPct: 96, state: 'new' },
                { id: 'v2', cells: ['Scarf', 0.08], barPct: 92, state: 'new' },
                { id: 'v3', cells: ['Mug', 0.19], barPct: 81, state: 'new' },
                { id: 'v4', cells: ['Cap', 0.68], barPct: 32, state: 'dim' },
                { id: 'v5', cells: ['Bottle', 0.74], barPct: 26, state: 'dim' },
              ],
            },
            badge: 'DISTANCE',
          },
          {
            title: 'ORDER BY dist ASC LIMIT 3',
            caption: 'Keep only the 3 closest matches for your AI shopping assistant or RAG prompt.',
            activeLines: [6, 7],
            result: {
              columns: ['name', 'dist'],
              rows: [
                { id: 'v1', cells: ['Hoodie', 0.04], barPct: 96 },
                { id: 'v2', cells: ['Scarf', 0.08], barPct: 92 },
                { id: 'v3', cells: ['Mug', 0.19], barPct: 81 },
              ],
            },
            badge: 'TOP 3',
          },
          {
            title: 'AI recommendations returned',
            caption: 'No separate vector DB required—Postgres serves both SQL filters and semantic search.',
            activeLines: [1, 2],
            result: {
              columns: ['name', 'dist'],
              rows: [
                { id: 'v1', cells: ['Hoodie', 0.04], barPct: 96 },
                { id: 'v2', cells: ['Scarf', 0.08], barPct: 92 },
                { id: 'v3', cells: ['Mug', 0.19], barPct: 81 },
              ],
            },
            app: {
              title: 'AI Matches',
              items: [
                { title: 'Hoodie', meta: '96% match', badge: '0.04', tone: 'ok' },
                { title: 'Scarf', meta: '92% match', badge: '0.08', tone: 'ok' },
                { title: 'Mug', meta: '81% match', badge: '0.19', tone: 'b' },
              ],
            },
            badge: 'RAG READY',
          },
        ],
      },
      code: {
        filename: 'vector_search.sql',
        snippet: `SELECT\n  name,\n  embedding <=> '[0.9, 0.2]'\n    AS dist\nFROM products\nORDER BY dist ASC\nLIMIT 3;`,
      },
      quiz: {
        question: 'When sorting pgvector cosine distance (<=>), which rows are the best matches?',
        options: ['Smallest distance (ORDER BY dist ASC)', 'Largest distance (DESC)', 'Random order'],
        correctIndex: 0,
        explanation: 'A distance near 0 means two vectors point in nearly the same direction.',
      },
    },
  ],
};
