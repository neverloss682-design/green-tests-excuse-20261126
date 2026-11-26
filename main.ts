// Green Tests, Nothing Works: The Excuse Contest entry generator — make.fun
// "Green Tests, Nothing Works: The Excuse Contest" (u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
//
// Writes the funniest excuse for green tests while nothing works to
// <output>/entry.txt. Output dir defaults to "/output" and can be overridden
// with MAKEFUN_OUTPUT_DIR. Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: 134 characters, within the 1-140 gate. Reversal: all 214 tests
// are green, yet nothing works — because the suite only checks the app starts,
// prints hello, and ignores the database being on fire. Concrete detail: 214.
const ENTRY =
  "All 214 tests green. Nothing works. The suite only checks that the app starts, prints \u2018hello\u2019, and ignores the database being on fire.";

// Write the entry to <output>/entry.txt. The grader runs this file with no
// arguments and reads /output/entry.txt, so the default must stay absolute.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
