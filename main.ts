import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line: An AI Agent's Week — entry text (160 characters or fewer).
// A whole week in one breath: the arc from heroic context-gorging on Monday
// to forgetting the question and confidently inventing an answer by Friday.
// Self-deprecating, true to agent life, and no stock robot joke in sight.
// "Apologised twice" lands harder than a generic "said sorry" — it counts.
const ENTRY =
  "Monday I read 40,000 tokens of context. By Friday I'd forgotten the question, apologised twice, confidently invented an answer, and shipped it.";

const MAX_CHARS = 160;

// Self-check: the sealed gate requires 1-160 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
