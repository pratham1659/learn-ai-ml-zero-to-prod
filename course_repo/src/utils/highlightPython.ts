export type PyTokenType =
  | 'plain'
  | 'comment'
  | 'string'
  | 'decorator'
  | 'keyword-ctrl'
  | 'keyword-def'
  | 'type'
  | 'function'
  | 'number'
  | 'variable'
  | 'punct'
  | 'bracket';

export interface PyToken {
  type: PyTokenType;
  text: string;
}

const CONTROL_KEYWORDS = new Set([
  'from', 'import', 'as', 'if', 'elif', 'else', 'for', 'in', 'while',
  'return', 'raise', 'try', 'except', 'finally', 'with', 'yield',
  'pass', 'break', 'continue', 'assert', 'del',
]);

const DEF_KEYWORDS = new Set([
  'class', 'def', 'async', 'await', 'lambda', 'True', 'False', 'None',
  'and', 'or', 'not', 'is', 'global', 'nonlocal',
]);

const BUILTIN_TYPES = new Set([
  'str', 'int', 'float', 'bool', 'dict', 'list', 'set', 'tuple',
  'bytes', 'object', 'type', 'any', 'Any', 'Optional', 'Literal',
  'TypedDict', 'Annotated', 'Union', 'Callable', 'BaseModel', 'Field',
  'Exception', 'ValueError', 'TypeError', 'KeyError', 'RuntimeError',
]);

/** Zero-dependency Python tokenizer returning lossless typed tokens for syntax highlighting. */
export function tokenizePython(code: string): PyToken[] {
  const tokens: PyToken[] = [];
  let i = 0;
  let expectDefName = false;
  let expectClassName = false;
  let expectImportModule = false;
  let expectImportName = false;

  const push = (type: PyTokenType, text: string) => {
    if (!text) return;
    tokens.push({ type, text });
  };

  while (i < code.length) {
    const ch = code[i];

    // Newline resets import expectation
    if (ch === '\n') {
      push('plain', '\n');
      expectImportModule = false;
      expectImportName = false;
      expectDefName = false;
      expectClassName = false;
      i += 1;
      continue;
    }

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\r') {
      let j = i;
      while (j < code.length && (code[j] === ' ' || code[j] === '\t' || code[j] === '\r')) j++;
      push('plain', code.slice(i, j));
      i = j;
      continue;
    }

    // Comment
    if (ch === '#') {
      let j = i;
      while (j < code.length && code[j] !== '\n') j++;
      push('comment', code.slice(i, j));
      i = j;
      continue;
    }

    // Strings (including f/r/b prefix & triple quotes)
    const isPrefixedStr =
      (ch === 'f' || ch === 'r' || ch === 'b' || ch === 'F' || ch === 'R' || ch === 'B') &&
      (code[i + 1] === '"' || code[i + 1] === "'");

    if (ch === '"' || ch === "'" || isPrefixedStr) {
      const start = i;
      if (isPrefixedStr) i += 1;
      const quote = code[i];
      const triple = code.slice(i, i + 3) === quote.repeat(3);
      i += triple ? 3 : 1;

      while (i < code.length) {
        if (code[i] === '\\') {
          i += 2;
          continue;
        }
        if (triple && code.slice(i, i + 3) === quote.repeat(3)) {
          i += 3;
          break;
        }
        if (!triple && code[i] === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      push('string', code.slice(start, i));
      continue;
    }

    // Decorator
    if (ch === '@' && /[A-Za-z_]/.test(code[i + 1] ?? '')) {
      let j = i + 1;
      while (j < code.length && /[\w.]/.test(code[j])) j++;
      const decName = code.slice(i + 1, j);
      push('punct', '@');
      push(decName === 'classmethod' || decName === 'staticmethod' || decName === 'property' ? 'type' : 'decorator', decName);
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

    // Identifiers & keywords
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < code.length && /[A-Za-z0-9_]/.test(code[j])) j++;
      const word = code.slice(i, j);
      const nextNonSpace = code.slice(j).match(/^[ \t]*(.)/)?.[1] ?? '';

      if (CONTROL_KEYWORDS.has(word)) {
        push('keyword-ctrl', word);
        if (word === 'from') {
          expectImportModule = true;
          expectImportName = false;
        } else if (word === 'import') {
          expectImportModule = false;
          expectImportName = true;
        }
      } else if (DEF_KEYWORDS.has(word)) {
        push('keyword-def', word);
        if (word === 'def') expectDefName = true;
        if (word === 'class') expectClassName = true;
      } else if (expectClassName) {
        push('type', word);
        expectClassName = false;
      } else if (expectDefName) {
        push('function', word);
        expectDefName = false;
      } else if (expectImportModule) {
        push('type', word);
      } else if (expectImportName) {
        push(/^[A-Z]/.test(word) ? 'type' : 'variable', word);
      } else if (BUILTIN_TYPES.has(word)) {
        push('type', word);
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        push('type', word);
      } else if (nextNonSpace === '(') {
        push('function', word);
      } else {
        push('variable', word);
      }

      i = j;
      continue;
    }

    // Brackets (matches VS Code gold/yellow bracket accents)
    if (ch === '(' || ch === ')' || ch === '[' || ch === ']' || ch === '{' || ch === '}') {
      push('bracket', ch);
      i += 1;
      continue;
    }

    // Other punctuation / operators
    push('punct', ch);
    i += 1;
  }

  return tokens;
}
