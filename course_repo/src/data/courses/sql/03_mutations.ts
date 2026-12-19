import type { Module } from '../../../types/course';
import type { SqlTableDef } from '../../../types/sql';

const ORDERS: SqlTableDef = {
  id: 'orders',
  name: 'orders',
  role: 'a',
  pkColumn: 'id',
  columns: ['id', 'item', 'qty', 'status', 'paid'],
  rows: [
    { id: 'o1', cells: [1, 'Mug', 2, 'shipped', true] },
    { id: 'o2', cells: [2, 'Lamp', 1, 'pending', false] },
    { id: 'o3', cells: [3, 'Cap', 3, 'cart', true] },
    { id: 'o4', cells: [4, 'Backpack', 1, 'pending', true] },
    { id: 'o5', cells: [5, 'Bottle', 2, 'cart', false] },
  ],
};

const padSteps = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ title: `Step ${i + 1}`, caption: '', activeNodes: [], state: {} }));

export const sqlModule03: Module = {
  id: 'sql-m3-mutations',
  order: 3,
  title: 'Adding & Changing Rows',
  shortTitle: 'Add & Edit Rows',
  description: 'Place new orders, update payment status safely, clean up unpaid carts, and handle duplicate saves with UPSERT.',
  tone: 'amber',
  lessons: [
    {
      id: 'sql-m3-l1-insert-returning',
      moduleId: 'sql-m3-mutations',
      order: 1,
      title: 'Add Rows with INSERT & RETURNING',
      shortTitle: 'INSERT',
      duration: '3 min',
      tagline: 'Save one or many orders and immediately get back the confirmation receipt with RETURNING.',
      analogy: {
        title: 'Save & Print Receipt',
        body: 'You save two new orders and SQL instantly hands back their assigned order IDs (6 and 7) in the same step.',
      },
      keyTakeaways: [
        'Always name target columns inside INSERT INTO table (...).',
        'Pass multiple (...) tuples to add several rows at once.',
        'RETURNING skips needing a second SELECT query.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'insert.sql',
        sql: `INSERT INTO orders\n  (item, qty, status, paid)\nVALUES\n  ('Scarf',  1, 'pending', TRUE),\n  ('Hoodie', 2, 'cart',    TRUE)\nRETURNING id, item, qty;`,
        tables: [ORDERS],
        steps: [
          {
            title: 'Table starts with 5 orders',
            caption: 'Order IDs 1–5 are already saved in orders.',
            activeLines: [],
            result: { columns: ['id', 'item', 'qty'], rows: [], emptyNote: 'Ready to insert 2 orders...' },
            badge: 'CONCEPT',
          },
          {
            title: 'Prepare 2 new orders',
            caption: 'Scarf (qty 1) and Hoodie (qty 2) are checked against table types.',
            activeLines: [1, 2, 3, 4, 5],
            result: { columns: ['id', 'item', 'qty'], rows: [], emptyNote: 'Assigning order IDs 6 and 7...' },
            badge: 'INSERT',
          },
          {
            title: 'RETURNING prints both receipts',
            caption: 'Both new orders come back with their fresh IDs (6 & 7) in one trip.',
            activeLines: [6],
            result: {
              columns: ['id', 'item', 'qty'],
              rows: [
                { id: 'r6', cells: [6, 'Scarf', 1], state: 'new', flashCols: [0] },
                { id: 'r7', cells: [7, 'Hoodie', 2], state: 'new', flashCols: [0] },
              ],
            },
            badge: '2 ADDED',
          },
          {
            title: 'New orders appear in dashboard',
            caption: 'Your live order feed updates right away with Scarf (#6) and Hoodie (#7).',
            activeLines: [6],
            result: {
              columns: ['id', 'item', 'qty'],
              rows: [
                { id: 'r6', cells: [6, 'Scarf', 1] },
                { id: 'r7', cells: [7, 'Hoodie', 2] },
              ],
            },
            app: {
              title: 'Latest Orders',
              items: [
                { title: 'Scarf ×1', meta: 'order #6 · pending', badge: 'paid', tone: 'ok' },
                { title: 'Hoodie ×2', meta: 'order #7 · cart', badge: 'paid', tone: 'b' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'insert.sql',
        snippet: `INSERT INTO orders\n  (item, qty, status, paid)\nVALUES\n  ('Scarf',  1, 'pending', TRUE),\n  ('Hoodie', 2, 'cart',    TRUE)\nRETURNING id, item, qty;`,
      },
      quiz: {
        question: 'What does RETURNING do at the end of an INSERT?',
        options: ['Sends the newly created row(s) back to you', 'Deletes the rows', 'Skips constraints'],
        correctIndex: 0,
        explanation: 'RETURNING hands back generated IDs and saved values in one round-trip.',
      },
    },
    {
      id: 'sql-m3-l2-safe-update',
      moduleId: 'sql-m3-mutations',
      order: 2,
      title: 'Edit Safely with UPDATE',
      shortTitle: 'UPDATE',
      duration: '3 min',
      tagline: 'Mark matching orders paid with SET—and always add WHERE so other orders stay untouched.',
      analogy: {
        title: 'Updating One Receipt',
        body: "WHERE status = 'pending' AND paid = FALSE targets only Lamp (#2), leaving every other order alone.",
      },
      keyTakeaways: [
        'SET chooses the column and its new value.',
        'WHERE chooses which rows change.',
        'Omitting WHERE overwrites every row in the table.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'update.sql',
        sql: `UPDATE orders\nSET paid = TRUE\nWHERE status = 'pending'\n  AND paid = FALSE\nRETURNING id, item, status, paid;`,
        tables: [ORDERS],
        steps: [
          {
            title: '2 unpaid orders exist',
            caption: 'Lamp (#2, pending) and Bottle (#5, cart) both have paid = false.',
            activeLines: [],
            rowStates: { orders: { o1: 'dim', o2: 'active', o3: 'dim', o4: 'dim', o5: 'active' } },
            result: { columns: ['id', 'item', 'status', 'paid'], rows: [], emptyNote: 'Checking which orders to update...' },
            badge: 'CONCEPT',
          },
          {
            title: 'WHERE picks only pending unpaid order',
            caption: 'Bottle is still in cart, so it stays untouched. Only Lamp (#2) matches both rules.',
            activeLines: [3, 4],
            rowStates: { orders: { o1: 'dim', o2: 'active', o3: 'dim', o4: 'dim', o5: 'dim' } },
            result: { columns: ['id', 'item', 'status', 'paid'], rows: [], emptyNote: '1 order locked: Lamp (#2)' },
            badge: 'WHERE',
          },
          {
            title: 'SET flips paid to true',
            caption: 'Lamp (#2) updates cleanly. Every other order is untouched.',
            activeLines: [2, 5],
            rowStates: { orders: { o1: 'dim', o2: 'matched', o3: 'dim', o4: 'dim', o5: 'dim' } },
            result: {
              columns: ['id', 'item', 'status', 'paid'],
              rows: [{ id: 'r2', cells: [2, 'Lamp', 'pending', true], fillCols: [3], flashCols: [3] }],
            },
            badge: '1 UPDATED',
          },
          {
            title: 'Pending orders are all paid',
            caption: 'Lamp shows paid on your seller screen while Bottle stays unpaid in cart.',
            activeLines: [5],
            rowStates: { orders: { o1: 'matched', o2: 'matched', o3: 'dim', o4: 'matched', o5: 'dim' } },
            result: {
              columns: ['id', 'item', 'status', 'paid'],
              rows: [{ id: 'r2', cells: [2, 'Lamp', 'pending', true] }],
            },
            app: {
              title: 'Paid Orders',
              items: [
                { title: 'Mug ×2', meta: 'shipped', badge: 'paid', tone: 'ok' },
                { title: 'Lamp ×1', meta: 'pending · fixed', badge: 'paid', tone: 'ok' },
                { title: 'Backpack ×1', meta: 'pending', badge: 'paid', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'update.sql',
        snippet: `UPDATE orders\nSET paid = TRUE\nWHERE status = 'pending'\n  AND paid = FALSE\nRETURNING id, item, paid;`,
      },
      quiz: {
        question: 'What happens if you leave out WHERE in an UPDATE query?',
        options: ['Every row in the table gets changed', 'Only order #1 changes', 'SQL ignores it'],
        correctIndex: 0,
        explanation: 'Without WHERE, UPDATE applies SET to every row in the table.',
      },
    },
    {
      id: 'sql-m3-l3-delete-fk',
      moduleId: 'sql-m3-mutations',
      order: 3,
      title: 'Remove Rows with DELETE',
      shortTitle: 'DELETE',
      duration: '3 min',
      tagline: 'Clear abandoned unpaid carts cleanly—and always check which rows match before deleting.',
      analogy: {
        title: 'Emptying Unpaid Carts',
        body: "WHERE status = 'cart' AND paid = FALSE removes only Bottle (#5) and keeps every real order safe.",
      },
      keyTakeaways: [
        'Test the exact same WHERE using SELECT first.',
        'DELETE removes whole rows, not single cells.',
        'Use RETURNING to log what got removed.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'delete.sql',
        sql: `DELETE FROM orders\nWHERE status = 'cart'\n  AND paid = FALSE\nRETURNING id, item, status;`,
        tables: [ORDERS],
        steps: [
          {
            title: 'Preview all 5 orders',
            caption: 'Three orders are shipped or pending, two are still in cart.',
            activeLines: [],
            result: { columns: ['id', 'item', 'status'], rows: [], emptyNote: 'Checking which rows match...' },
            badge: 'CONCEPT',
          },
          {
            title: 'WHERE highlights 1 target',
            caption: 'Only Bottle (#5) is both in cart AND unpaid.',
            activeLines: [2, 3],
            rowStates: { orders: { o1: 'dim', o2: 'dim', o3: 'dim', o4: 'dim', o5: 'dropped' } },
            result: { columns: ['id', 'item', 'status'], rows: [], emptyNote: '1 row marked for deletion' },
            badge: 'TARGETED',
          },
          {
            title: 'Order #5 deleted & returned',
            caption: 'RETURNING prints the removed row so you have a clear audit log.',
            activeLines: [1, 4],
            rowStates: { orders: { o1: 'matched', o2: 'matched', o3: 'matched', o4: 'matched', o5: 'dropped' } },
            result: {
              columns: ['id', 'item', 'status'],
              rows: [{ id: 'del5', cells: [5, 'Bottle', 'cart'], state: 'shake' }],
            },
            badge: '1 REMOVED',
          },
          {
            title: '4 active orders remain',
            caption: 'All shipped, pending, and paid cart orders stayed untouched.',
            activeLines: [1],
            rowStates: { orders: { o1: 'matched', o2: 'matched', o3: 'matched', o4: 'matched', o5: 'dim' } },
            result: {
              columns: ['id', 'item', 'status'],
              rows: [
                { id: 'o1', cells: [1, 'Mug', 'shipped'] },
                { id: 'o2', cells: [2, 'Lamp', 'pending'] },
                { id: 'o3', cells: [3, 'Cap', 'cart'] },
                { id: 'o4', cells: [4, 'Backpack', 'pending'] },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'delete.sql',
        snippet: `DELETE FROM orders\nWHERE status = 'cart'\n  AND paid = FALSE\nRETURNING id, item, status;`,
      },
      quiz: {
        question: 'If you want to erase just ONE cell instead of the whole row, what should you use?',
        options: ['UPDATE ... SET col = NULL', 'DELETE FROM table', 'DROP TABLE'],
        correctIndex: 0,
        explanation: 'DELETE removes entire rows; UPDATE changes individual column values.',
      },
    },
    {
      id: 'sql-m3-l4-upsert',
      moduleId: 'sql-m3-mutations',
      order: 4,
      title: 'Insert or Update (UPSERT)',
      shortTitle: 'UPSERT',
      duration: '3 min',
      tagline: 'Save a cart item safely: add it if new, or update its quantity if the order ID already exists.',
      analogy: {
        title: 'Clicking "Add to Cart" Twice',
        body: 'Instead of crashing on a duplicate ID, ON CONFLICT updates the item quantity smoothly.',
      },
      keyTakeaways: [
        'ON CONFLICT (id) catches duplicate IDs smoothly.',
        'DO UPDATE modifies the existing row.',
        'EXCLUDED holds the new values from your INSERT.',
      ],
      nodes: [],
      edges: [],
      steps: padSteps(4),
      sqlLab: {
        filename: 'upsert.sql',
        sql: `INSERT INTO orders\n  (id, item, qty, status, paid)\nVALUES\n  (1, 'Mug',    5, 'shipped', TRUE),\n  (6, 'Hoodie', 1, 'cart',    TRUE)\nON CONFLICT (id)\nDO UPDATE SET qty = EXCLUDED.qty;`,
        tables: [ORDERS],
        steps: [
          {
            title: '2 cart saves arrive',
            caption: 'id #1 (Mug) already exists; id #6 (Hoodie) is brand new.',
            activeLines: [1, 2, 3, 4, 5],
            rowStates: { orders: { o1: 'active', o2: 'dim', o3: 'dim', o4: 'dim', o5: 'dim' } },
            result: { columns: ['id', 'item', 'action'], rows: [], emptyNote: 'Checking conflicts...' },
            badge: 'CONCEPT',
          },
          {
            title: 'id #1 hits ON CONFLICT → updates',
            caption: 'Mug already exists with qty 2, so EXCLUDED.qty updates it smoothly to 5.',
            activeLines: [6, 7],
            rowStates: { orders: { o1: 'matched', o2: 'dim', o3: 'dim', o4: 'dim', o5: 'dim' } },
            result: {
              columns: ['id', 'item', 'action'],
              rows: [{ id: 'u1', cells: [1, 'Mug', 'updated qty 2 -> 5'], fillCols: [2], flashCols: [2] }],
            },
            badge: 'UPDATED',
          },
          {
            title: 'id #6 is new → inserts',
            caption: 'No conflict on id #6, so Hoodie inserts cleanly as a new row.',
            activeLines: [5],
            result: {
              columns: ['id', 'item', 'action'],
              rows: [
                { id: 'u1', cells: [1, 'Mug', 'updated qty 2 -> 5'] },
                { id: 'i6', cells: [6, 'Hoodie', 'inserted qty 1'], state: 'new', flashCols: [2] },
              ],
            },
            badge: 'INSERTED',
          },
          {
            title: 'One safe query handled both',
            caption: 'Zero crashes, zero duplicate orders—safe to retry when a shopper double-clicks.',
            activeLines: [1, 6, 7],
            result: {
              columns: ['id', 'item', 'qty'],
              rows: [
                { id: 'r1', cells: [1, 'Mug', 5] },
                { id: 'r6', cells: [6, 'Hoodie', 1] },
              ],
            },
            app: {
              title: 'Synced Cart',
              items: [
                { title: 'Mug ×5', meta: 'id #1 · updated', badge: 'qty 5', tone: 'c' },
                { title: 'Hoodie ×1', meta: 'id #6 · new', badge: 'new', tone: 'ok' },
              ],
            },
            badge: 'RESULT',
          },
        ],
      },
      code: {
        filename: 'upsert.sql',
        snippet: `INSERT INTO orders (id, item, qty)\nVALUES (1, 'Mug', 5)\nON CONFLICT (id)\nDO UPDATE SET qty = EXCLUDED.qty;`,
      },
      quiz: {
        question: 'What does ON CONFLICT (id) DO UPDATE do?',
        options: ['Updates the existing row instead of throwing a duplicate error', 'Deletes both rows', 'Ignores the whole table'],
        correctIndex: 0,
        explanation: 'UPSERT lets one query either insert a new row or update a matching one.',
      },
    },
  ],
};
