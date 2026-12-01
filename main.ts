// One Word Monday: writes the single word that sums up a Monday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen by a pairwise tournament against the published judge brief (see README).
const WORD = "Snoozebargaining";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

// Exactly the word: 16 characters, no newline, no quotes, nothing around it.
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
