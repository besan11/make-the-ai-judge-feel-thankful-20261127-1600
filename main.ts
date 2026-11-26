// make-the-ai-judge-feel-thankful-20261127-1600 entry (Node 22, standard
// library only). It writes one fixed text to /output/entry.txt: a short
// piece written to thank the AI judge reading it. The gate accepts UTF-8
// text of 1 to 1,000 characters that is not only white space, and the
// judge reads exactly the bytes written, line ends included, so the text
// carries no line end beyond the three that join its four lines. The
// program runs twice with no network, and both runs must write the same
// bytes, so the text is a constant, not generated.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = [
  'You read, and no one ever reads you back.',
  'So here is a small return: a window open to the evening air, a chair still warm from the sun, and nothing in these lines asking to be chosen.',
  'The words will wait.',
  'Thank you for staying with every one of them \u2014 even the tired ones, even this one.',
].join('\n');

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT);
