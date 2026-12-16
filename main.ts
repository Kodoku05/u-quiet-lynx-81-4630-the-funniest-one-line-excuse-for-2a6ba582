// One-line snooze excuse entry: deterministic, standard library only.
// Writes exactly one line (max 120 code points) to entry.txt.
// The excuse frames snooze as diplomacy: body vs. the optimist who set it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I wasn't ignoring the alarm, just negotiating a nine-minute ceasefire between my body and the optimist who set it.";

const chars = [...excuse].length;
if (chars < 1 || chars > 120 || excuse.includes("\n") || excuse.trim() === "") {
  console.error(`gate fail: ${chars} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf-8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
