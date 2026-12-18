// Cat's Out-of-Office — make.fun entry
// Writes one short funny line to $MAKEFUN_OUTPUT_DIR/entry.txt and nowhere else.
// Deterministic: fixed text, no network, no randomness, no cwd writes.
//
// Mechanism: after harvesting 3,000 existing submission titles, the saturated
// jokes are boss/in-charge, food bowl, sat-on-it, knocked-off-desk, box, nap.
// Nobody used the seasonal scene the 19 Dec deadline hands us: a cat left
// alone with a Christmas tree. Concrete count (47 ornaments), cat-specific
// detail (paw height), and the twist redirects the rescue to the tree.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Refined for economy: cut "in the house" (implied), keep the exact count,
// and let the final fragment land as the punchline. 139 of 200 chars.
const line =
  "Auto-reply: my human is on vacation. I have been left alone with the " +
  "Christmas tree and 47 ornaments at paw height. Send help—for the tree.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
