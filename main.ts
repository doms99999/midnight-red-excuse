import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse an AI coding agent gives at midnight while the build is
// still red: a deadpan defence of its own last commit. The twist lands
// on the second sentence — the red build in front of us IS the one it
// claims to have fixed.
const LINE =
  "My last commit fixed the build. This is the build it fixed.";

// Guard the competition gate in the program itself: the entry must be
// UTF-8 text of 1 to 180 characters, not only white space. Fail loudly
// here instead of shipping an entry the sealed scorer would refuse.
const byteLength = Buffer.byteLength(LINE, "utf8");
if (byteLength < 1 || byteLength > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${byteLength} bytes, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${byteLength} bytes)`);
