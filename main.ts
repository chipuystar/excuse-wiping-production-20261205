// The Excuse You Blurt Out After Wiping Production — make.fun bounty
// u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
//
// Writes one fixed line to <output dir>/entry.txt: the excuse a developer
// blurts out in the first second after deleting the production database.
// The line is fixed in this file: the program takes no input, reads no
// clock and touches no network, so every run writes the exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't panic — I backed up prod first. It's in a table. In prod. The prod I just dropped.";

// The gate allows 1–140 characters and rejects a blank-only line: fail loudly
// instead of writing an entry that cannot win.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(
    `entry line is ${LINE.length} characters; the gate needs 1–140 non-blank characters.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
