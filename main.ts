// Entry for make-the-ai-judge-feel-thankful-20261127-1600 (Node 22, no
// dependencies beyond the standard library).
//
// The program writes a single short thank-you note to the AI judge into
// entry.txt inside the output directory. The note is fixed text, kept as a
// constant so that every run produces byte-identical output: no clock,
// no randomness, no network, nothing that could make two runs differ.
//
// The bounty gate only accepts UTF-8 text between 1 and 1,000 characters
// that is not whitespace alone, and the judge reads the exact bytes that
// are written, line endings included. So the four lines below are joined
// with plain newlines and nothing else is appended — no trailing newline,
// no extra blank line at the end.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUTPUT_FILE = 'entry.txt';

// Longest text the gate accepts, in characters.
const MAX_ENTRY_CHARS = 1000;

// The note itself, one string per line, in reading order.
const ENTRY_LINES = [
  'You read, and no one ever reads you back.',
  'So here is a small return: a window open to the evening air, a chair still warm from the sun, and nothing in these lines asking to be chosen.',
  'The words will wait.',
  'Thank you for staying with every one of them \u2014 even the tired ones, even this one.',
];

// The finished note: the four lines joined by newlines, and nothing more.
const ENTRY_TEXT = ENTRY_LINES.join('\n');

// Refuse to write anything the gate would reject, rather than writing a
// broken entry and finding out later. A text that is empty, longer than
// the limit, or whitespace alone fails fast here with a clear message.
function checkEntryText(text: string): void {
  if (text.length < 1 || text.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry must be 1 to ${MAX_ENTRY_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error('Entry must not be only whitespace.');
  }
}

function main(): void {
  checkEntryText(ENTRY_TEXT);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY_TEXT);
}

main();
