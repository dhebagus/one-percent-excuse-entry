// The One Percent Excuse — entry program.
//
// Writes exactly one line to /output/entry.txt: the excuse this laptop
// gives for dying at one percent battery, in its own words.
//
// The line is a single breath, 107 characters, inside the gate's
// 1–200 character window, with no trailing blank lines.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I spent my last one percent writing this excuse, so if you're reading it, I died a poet, not a paperweight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
