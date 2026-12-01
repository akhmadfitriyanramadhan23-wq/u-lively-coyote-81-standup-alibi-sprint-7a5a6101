// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Node 22, stdlib only, deterministic, no network.
// Writes exactly one sentence (177 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

const ENTRY =
  "I missed the 9:15 standup because my calendar auto-accepted an invite titled 'Standup' from my dentist, so I spent the morning explaining my blockers to a hygienist named Marco.";

function oneSentence(text: string): boolean {
  // Exactly one terminal period, no sentence break in the middle.
  const trimmed = text.trim();
  return (
    trimmed.length >= MIN_CHARS &&
    trimmed.length <= MAX_CHARS &&
    trimmed.endsWith(".") &&
    trimmed.indexOf(". ") === -1 &&
    (trimmed.match(/\./g) ?? []).length === 1
  );
}

if (!oneSentence(ENTRY)) {
  throw new Error("entry must be a single sentence of 1-180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
