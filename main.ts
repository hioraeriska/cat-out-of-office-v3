// Cat's Out-of-Office — the goldfish saw everything.
// The whole entry is a single 98-character auto-reply line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "For emergencies, ask the goldfish. He saw me hide her passport Tuesday and has said nothing since.";

// Write the entry into the grader output directory, creating it first.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
