import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Improvement round on the panel winner (C5): Biscuit.
// Sharpened the detail — she kneads "like a baker still waiting to be paid
// in dough" instead of the flatter "like she's still being paid in dough":
// the baker image makes the kneading concrete, and "waiting" gives her a
// motive. Cut the filler ("every morning" now opens the reason instead of
// trailing it). One line, name + reason, nothing else.
const line =
  "She's called Biscuit because every morning she kneads the sofa like a baker still waiting to be paid in dough.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
