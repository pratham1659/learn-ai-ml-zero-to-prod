import type { SeparatorSpec } from '../../types/rag';

const ESCAPE_MAP: Record<string, string> = {
  n: '\n',
  t: '\t',
  '\\': '\\',
};

/** Turns escaped literals like \n or \t into real whitespace characters. */
export function parseSeparatorInput(input: string): string {
  return input.replace(/\\([nt\\])/g, (_, ch: string) => ESCAPE_MAP[ch] ?? ch);
}

/** Renders invisible whitespace characters visibly inside separator chips. */
export function formatSeparator(char: string): string {
  if (char === '') return 'Every char';
  return char.replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/ /g, '␣');
}

export function createCustomSeparator(input: string): SeparatorSpec {
  const char = parseSeparatorInput(input);
  return {
    id: `custom-${encodeURIComponent(char)}-${Date.now()}`,
    charInput: input,
    char,
    display: formatSeparator(char),
    tone: 'stone',
  };
}

export const EVERY_CHARACTER_SEPARATOR: SeparatorSpec = {
  id: 'every-char',
  charInput: '',
  char: '',
  display: 'Every char',
  tone: 'lavender',
};

export const DEFAULT_RECURSIVE_SEPARATORS: SeparatorSpec[] = [
  {
    id: 'double-break',
    charInput: String.raw`\n\n`,
    char: '\n\n',
    display: String.raw`\n\n`,
    tone: 'amber',
  },
  {
    id: 'single-break',
    charInput: String.raw`\n`,
    char: '\n',
    display: String.raw`\n`,
    tone: 'sky',
  },
  {
    id: 'space',
    charInput: ' ',
    char: ' ',
    display: '␣',
    tone: 'sage',
  },
];

export const FIXED_SEPARATOR_PRESETS: SeparatorSpec[] = [
  EVERY_CHARACTER_SEPARATOR,
  ...DEFAULT_RECURSIVE_SEPARATORS,
];

export const DEFAULT_FIXED_SEPARATOR: SeparatorSpec = EVERY_CHARACTER_SEPARATOR;
