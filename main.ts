// One Sentence, One Unpopular Truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// A deterministic program: it writes exactly one sentence, a brutally
// honest, slightly unpopular truth about everyday life, to
// /output/entry.txt. The same input always produces the same bytes,
// so two runs of this program are byte-identical.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, holding a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";

// The one sentence. It opens by acquitting the phone outright —
// nobody stole anything — and then turns the blame on the reader:
// the attention was handed over willingly, because an unfilled
// moment alone with their own thoughts feels unbearable. That
// reversal is what makes it sting.
const SENTENCE =
  "Nobody stole your attention; you handed it to your phone because sitting alone with your own thoughts is the most boring part of your day.";

// One sentence, and only one: no line breaks, a single terminal
// full stop, and inside the 1-200 character gate.
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!SENTENCE.trim().endsWith(".")) {
  throw new Error("entry must end with a full stop");
}
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(`entry is ${SENTENCE.length} characters, outside 1-200`);
}
if ((SENTENCE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must contain exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

console.log(`wrote ${SENTENCE.length} characters to /output/entry.txt`);
