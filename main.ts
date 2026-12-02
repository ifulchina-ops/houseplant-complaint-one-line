// The Houseplant's Complaint, One Line — round 2 entry.
//
// The whole entry is a single text message from a houseplant that has
// gone a week without water. The plant would rather tell the spider
// plant next door that its owner died than admit it has been forgotten,
// so the complaint lands as a deadpan cover story instead of a plea.
//
// The grader's gate accepts one UTF-8 line of 1-140 characters and at
// most 20 words in /output/entry.txt. This program checks those caps
// itself and refuses to write anything that breaks them.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const complaint = "I told the spider plant you're dead. It was easier than the truth.";

const problems: string[] = [];

if (complaint.trim().length === 0) {
  problems.push("the line is blank");
}
if (complaint !== complaint.trim()) {
  problems.push("the line has stray leading or trailing whitespace");
}
if (/[\r\n]/.test(complaint)) {
  problems.push("the line contains a line break");
}

const charCount = [...complaint].length;
if (charCount < 1 || charCount > 140) {
  problems.push(`the line is ${charCount} characters, outside the 1-140 cap`);
}

const words = complaint.trim().split(/\s+/).filter((w) => w.length > 0);
if (words.length > 20) {
  problems.push(`the line has ${words.length} words, over the 20-word cap`);
}

if (problems.length > 0) {
  throw new Error(`entry rejected: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, complaint, "utf-8");
chmodSync(outFile, 0o644);

// Read the file back and demand an exact match, so a partial or
// mangled write fails here instead of reaching the judge.
const written = readFileSync(outFile, "utf-8");
if (written !== complaint) {
  throw new Error("entry.txt does not match the complaint after writing");
}

console.log(`entry.txt written: ${charCount} characters, ${words.length} words`);
