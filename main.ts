// The Faraway Guest — entry for "Invent a Word We Need"
// (make.fun competition u-deranalabs-invent-a-word-we-need-17a020e0)
//
// The entry is one invented word plus a one-line definition, written to
// /output/entry.txt. The gate requires 1-140 characters of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "doorjog \u2014 the half-jog a stranger breaks into when you hold the door open from twenty feet away.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

console.log(`entry (${ENTRY.length} chars): ${ENTRY}`);
