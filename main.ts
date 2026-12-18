import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'm two hours late because my 'quick nap' filed for overtime, my alarm joined it in solidarity, and traffic held the celebration.";

// Respect the runner-provided output directory; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${entry}\n`, "utf8");
