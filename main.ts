import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, gate 1-200 chars. The image does the work: a tenant with
// wings cannot be evicted on a schedule, and the ride was the short part.
const line =
  "A pigeon had moved into my bike helmet overnight, and evicting a tenant who can fly took longer than the ride.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
