// Taste of Home: One Line, One Trick
// One home recipe line: a named dish and the single trick that makes
// it taste like home. Written for the make.fun bounty
// u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.
//
// The line names Mom's nasi goreng and her one move: running sweet
// kecap manis around the smoking wok edge so it caramelizes before
// the rice goes through it. That smoky char is the taste of home —
// and, per Dad, the wok perfume.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Mom's nasi goreng tastes like home: she runs sweet kecap manis around the smoking wok edge till it caramelizes smoky-dark, then tosses rice till it glistens — Dad calls the char 'wok perfume.'";

// The bounty gate accepts 1 to 200 characters of UTF-8 text that is
// not only white space. Fail loudly here rather than write an entry
// the gate would refuse.
if (entry.trim().length === 0 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} characters)`);
