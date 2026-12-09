// Best Excuse Wins.
// Deterministic: no network, no clock, no randomness.
// Writes one sentence to /output/entry.txt.
//
// Why this line: every stock excuse blames the world (traffic, wifi, dog).
// This one blames the writer's own brain, and it is true in a way anyone
// who has ever worked on a deadline recognizes instantly: the renaming
// spiral is real procrastination, and "final_FINAL_v2" is the exact filename
// sitting on a million desktops right now. Specific, sayable, self-inflicted.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I missed the deadline because I spent four hours renaming the file instead of finishing it, and then I named it final_FINAL_v2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
