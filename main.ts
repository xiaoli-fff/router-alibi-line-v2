import { mkdirSync, writeFileSync } from "node:fs";

// The router's alibi, assembled from its two beats: the excuse, then the
// grudging respect. Joining the parts keeps the line a single sentence.
const beats = [
  "Your cat sat on my reset button during your proposal,",
  "and honestly, I respect the timing.",
];
const entry = beats.join(" ");

function checkEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (new TextEncoder().encode(text).length !== text.length) {
    throw new Error("entry must be plain ASCII text");
  }
}

checkEntry(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
