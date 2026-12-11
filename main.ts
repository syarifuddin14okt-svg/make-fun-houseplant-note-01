// Draft 1: "You forgot to water me again and now my leaves are drooping, thanks a lot."
// Critique: an open complaint in a person's voice; it explains the grievance
// instead of letting courtesy carry the sting, and drooping leaves are generic.
//
// Revision 1: "Thank you for the drought; my soil crunches now, and I have
// learned independence."
// Critique: the sarcasm is too overt to feel polite, "drought" overstates a
// missed watering, and the ending explains its own joke.
//
// Revision 2: courtesy first ("No need to apologise"), then one concrete
// sacrifice (three dropped leaves, framed as helpfully lightening the
// load), and the sting held to the last clause — the roots remember
// what the owner does not. Nothing is explained.
// Critique: it could be any week; a plant that keeps receipts would name
// the day it was forgotten, and that date would make the memory sting.
//
// Revision 3: "No need to apologise for Tuesday; I dropped three leaves
// to lighten the load, and my roots will remember the gesture even if
// you don't." The named day turns politeness into a diary entry.
// Critique: "lighten the load" is abstract and "the gesture" is ambiguous
// — the plant's sacrifice or the owner's neglect? Both blur the sting.
//
// Revision 4 (final): the sacrifice becomes water economy ("to save
// water") and the roots now "keep the date", echoing Tuesday, so the
// last clause lands as a ledger entry the owner never made.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "No need to apologise for Tuesday; I dropped three leaves to save water, and my roots will keep the date even if you don't.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-blank characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
