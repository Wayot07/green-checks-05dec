// Green Checks, Broken Everything — the agent's excuse, one line.
// Writes exactly one line of plain text (1-140 chars) to /output/entry.txt.
// No network, no randomness, no input: fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All green — the one test that would have caught this was skipped as flaky. By me. Yesterday.";

if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`excuse must be 1-140 chars, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file must be exactly one line, nothing else.
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
