// Placard from 3026 — a museum wall label from the year 3026, treating an
// ordinary fridge magnet as a sacred relic of 2026.
// This program writes the entry text for this competition into the output
// folder. It only uses the Node standard library: it resolves the output
// directory from MAKEFUN_OUTPUT_DIR (falling back to /output), makes sure
// the directory exists, and writes entry.txt with the exact text.
// The text is kept as one string literal so the written file matches the entry byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_TEXT = "Wall label, 3026: a ceramic refrigerator magnet, c. 2026 — a ritual object fixed to the cold-storage shrine, whose smiling strawberry scholars believe was a minor deity of domestic optimism.\n";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
