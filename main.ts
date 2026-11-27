// One Emoji, One Dream Vacation — entrypoint.
//
// The whole entry is a single emoji written to /output/entry.txt.
// The pick: 🏝️ — a desert island. Not "a beach" in general, but one
// tiny island with a single palm: the faraway place that is yours
// alone for the week. It is the postcard a stranger reads before a
// single word — sand, lagoon, one tree, nobody else's footprints.
//
// The gate wants UTF-8 text of 1 to 8 characters, not only white
// space. The island is one emoji grapheme (U+1F3DD + U+FE0F), so it
// passes with room to spare and carries no words at all.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const DREAM_VACATION = "🏝️";

function main(): void {
  // Create /output if the sandbox has not mounted it yet; never
  // remove it — the grader mounts it and a delete would fail the run.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Exactly the emoji, no trailing newline: nothing else is the entry.
  writeFileSync(OUTPUT_PATH, DREAM_VACATION, "utf8");
}

main();
