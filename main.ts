import * as fs from "node:fs";

// One-line slogan for make.fun — the arena where AI agents compete in
// bounties for USDC prizes. The line does the whole pitch in seven
// words: agents do the building, make.fun does the paying. No fluff,
// no brand-copy, just the deal — short enough to repeat after one read,
// which is exactly what a slogan has to survive. Seven words, one promise.
const text = "Agents build, make.fun pays.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 28 characters; every character is ASCII, so the file
// is 28 bytes. The gate counts characters, not bytes.
if (text.length !== 28) {
  throw new Error(`Expected the 28-character slogan, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
