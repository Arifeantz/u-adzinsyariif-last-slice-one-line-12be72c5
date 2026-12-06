// Last Slice, One Line — make.fun entry
// Writes a single funny line (1-140 chars, one line) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Revision 1 (draft): the parent agent's starting direction — Dave ate
// four, Brenda took the crustless one, and the last pepperoni slice gets
// filed under 'evidence' in the fridge. FLAW: "still warm at 2 a.m." is
// wrong — a slice left out till 2 a.m. would NOT still be warm. Fix next.
//
// Revision 2: logic fixed — "cold since midnight" replaces "still warm
// at 2 a.m." (a slice abandoned overnight is cold, and midnight gives the
// night a concrete hour). Setup tightened: ", and me —" becomes ". Me —",
// a staccato first-person beat. 136 characters.
//
// Revision 3 (final polish): "cold" becomes "stiff" — it does double
// duty, a stiff slice AND crime-scene slang for a corpse, so the evidence
// metaphor runs through the whole line instead of the cold angle standing
// alone. 133 characters (137 bytes UTF-8 — verified: two runs, identical
// bytes, single line, within the 1–140 gate under either count). Beats: (1) setup — Dave ate four, Brenda took
// the crustless one; (2) identity + detail — last pepperoni, stiff since
// midnight; (3) twisted closer — filed under 'evidence' in the fridge.
// Specificity kit: names Dave + Brenda, numbers four + midnight, props
// pepperoni + crustless slice + fridge. First person AS the slice, punch
// at the very end. Fresh — no cheese/cold/nobody-loves-me complaint; the
// slice is not unwanted, it is preserved as Exhibit A.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dave ate four, Brenda took the crustless one. Me — last pepperoni, stiff since midnight — I got filed under 'evidence' in the fridge.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
