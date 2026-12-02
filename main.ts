import { mkdirSync, writeFileSync } from "node:fs";

const line = "Day 7 dry: you watered the fake plant beside me twice. I counted.";

const trimmed = line.trim();
if (trimmed.length === 0) {
  throw new Error("entry must not be blank");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside 1-140 characters`);
}
const wordCount = trimmed.split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`entry has ${wordCount} words, over the 20-word limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");

console.log(`Wrote ${line.length} chars, ${wordCount} words to /output/entry.txt`);
