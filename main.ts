// phone-dies-at-1-joke
// Writes one original one-line joke about a phone dying at 1% battery
// to /output/entry.txt and prints it to stdout.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My phone died at 1% mid-text, so my last words were 'I'm almost\u2014' and my charger just stood there, three inches away, watching.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
