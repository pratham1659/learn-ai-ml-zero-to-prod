export interface SplitCodeResult {
  mainSnippet: string;
  hiddenOutput: string;
}

const OUTPUT_MARKER_RE = /^#\s*(?:Sample Output|Sample Run|Expected Output|Run directly)\b/i;

/**
 * Splits trailing commented output sections out of a Python snippet so the
 * learner can click to expand output separately. Enabled for Generative AI only.
 */
export function splitCodeOutput(snippet: string, enabled: boolean): SplitCodeResult {
  if (!enabled || !snippet) {
    return { mainSnippet: snippet, hiddenOutput: '' };
  }
  const lines = snippet.split('\n');
  const splitIdx = lines.findIndex((line) => OUTPUT_MARKER_RE.test(line.trim()));
  if (splitIdx <= 0) {
    return { mainSnippet: snippet, hiddenOutput: '' };
  }
  const mainSnippet = lines.slice(0, splitIdx).join('\n').trimEnd();
  const hiddenOutput = lines
    .slice(splitIdx)
    .map((l) => l.replace(/^#\s?/, ''))
    .join('\n')
    .trim();
  return { mainSnippet, hiddenOutput };
}
