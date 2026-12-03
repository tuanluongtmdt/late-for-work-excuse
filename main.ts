import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-liner for "One Line Only: The Late-for-Work Excuse Contest":
// the houseplants stage an intervention and hold the worker hostage
// until they are watered — a fresh excuse, far from traffic and alarms.
const LINE =
  "My plants staged an intervention this morning and refused to let me leave until I watered them.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: the entry must be 1-120 characters. Fail loudly rather than
// writing an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-120 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
