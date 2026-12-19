import type { PyToken } from './highlightPython';

const SQL_CLAUSE_KEYWORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS',
  'ON', 'AS', 'AND', 'OR', 'NOT', 'IN', 'BETWEEN', 'LIKE', 'ILIKE', 'IS', 'ORDER', 'BY',
  'ASC', 'DESC', 'LIMIT', 'OFFSET', 'GROUP', 'HAVING', 'DISTINCT', 'UNION', 'ALL',
  'RETURNING', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'FILTER', 'WITH', 'RECURSIVE',
  'EXISTS', 'CONFLICT', 'DO', 'NOTHING', 'VALUES', 'SET', 'INTO', 'OVER', 'PARTITION',
  'EXPLAIN', 'ANALYZE', 'INCLUDE', 'FOR', 'USING',
]);

const SQL_DEF_KEYWORDS = new Set([
  'CREATE', 'TABLE', 'ALTER', 'DROP', 'INDEX', 'INSERT', 'UPDATE', 'DELETE',
  'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'UNIQUE', 'DEFAULT', 'CHECK',
  'CONSTRAINT', 'NOT', 'NULL', 'TRUE', 'FALSE', 'BEGIN', 'COMMIT', 'ROLLBACK',
  'CASCADE', 'RESTRICT', 'SERIAL', 'GENERATED', 'ALWAYS', 'IDENTITY',
]);

const SQL_TYPES = new Set([
  'INT', 'INTEGER', 'BIGINT', 'SMALLINT', 'TEXT', 'VARCHAR', 'CHAR', 'BOOLEAN',
  'BOOL', 'NUMERIC', 'DECIMAL', 'REAL', 'FLOAT', 'DOUBLE', 'DATE', 'TIME',
  'TIMESTAMP', 'TIMESTAMPTZ', 'UUID', 'JSON', 'JSONB', 'VECTOR',
]);

const SQL_FUNCTIONS = new Set([
  'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'COALESCE', 'NULLIF', 'LOWER', 'UPPER',
  'TRIM', 'LENGTH', 'CONCAT', 'ROUND', 'NOW', 'DATE_TRUNC', 'EXTRACT',
  'ROW_NUMBER', 'RANK', 'DENSE_RANK', 'LAG', 'LEAD', 'ARRAY_AGG', 'STRING_AGG',
]);

/** Lossless zero-dependency SQL tokenizer sharing the unified .tok-* CSS palette. */
export function tokenizeSql(code: string): PyToken[] {
  const tokens: PyToken[] = [];
  let i = 0;

  const push = (type: PyToken['type'], text: string) => {
    if (text) tokens.push({ type, text });
  };

  while (i < code.length) {
    const ch = code[i];

    // Newline / whitespace
    if (ch === '\n' || ch === ' ' || ch === '\t' || ch === '\r') {
      let j = i;
      while (j < code.length && /[ \t\r\n]/.test(code[j])) j++;
      push('plain', code.slice(i, j));
      i = j;
      continue;
    }

    // Line comment --
    if (ch === '-' && code[i + 1] === '-') {
      let j = i;
      while (j < code.length && code[j] !== '\n') j++;
      push('comment', code.slice(i, j));
      i = j;
      continue;
    }

    // Single or double-quoted strings
    if (ch === "'" || ch === '"') {
      const quote = ch;
      let j = i + 1;
      while (j < code.length) {
        if (code[j] === quote && code[j + 1] === quote) {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      push('string', code.slice(i, j));
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < code.length && /[0-9._]/.test(code[j])) j++;
      push('number', code.slice(i, j));
      i = j;
      continue;
    }

    // Identifiers & SQL keywords
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < code.length && /[A-Za-z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      const upper = word.toUpperCase();
      const nextChar = code.slice(j).match(/^[ \t]*(.)/)?.[1] ?? '';

      if (SQL_DEF_KEYWORDS.has(upper) && (upper === word || upper === 'NULL' || upper === 'TRUE' || upper === 'FALSE')) {
        push('keyword-def', word);
      } else if (SQL_CLAUSE_KEYWORDS.has(upper) && upper === word) {
        push('keyword-ctrl', word);
      } else if (SQL_TYPES.has(upper) && upper === word) {
        push('type', word);
      } else if (SQL_FUNCTIONS.has(upper) && nextChar === '(') {
        push('function', word);
      } else {
        push('variable', word);
      }
      i = j;
      continue;
    }

    if (ch === '(' || ch === ')' || ch === '[' || ch === ']' || ch === '{' || ch === '}') {
      push('bracket', ch);
      i += 1;
      continue;
    }

    push('punct', ch);
    i += 1;
  }

  return tokens;
}
