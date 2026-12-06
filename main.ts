import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const price = "$45,300";
const reason =
  "Friday's flush to $40,833 cleared $4.4 billion of leveraged longs, and the snap-back through $44,000 shows dip buyers defending the level, so the relief bounce grinds on toward the $45,800 resistance overhead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${price}\n${reason}\n`);
// Call made 2026-12-06 from live prices: BTC ~$45,000 after the $40,833 flush.
