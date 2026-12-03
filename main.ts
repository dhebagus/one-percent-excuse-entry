// The One Percent Excuse — v2
//
// A laptop at one percent battery spends its final charge on one last
// call. Nobody picks up. The excuse is the confession it leaves behind:
// it did not die quietly, it died unanswered — left on read by the world.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The kit gate for this competition names /output literally.
const OUTPUT_DIR = "/output";

// One line, first person, no newline. The last percent went to a final
// call that rang out; the punchline is the inbox it never got read in.
const LINE =
  "I used my last percent on one final call — you let it ring out, so I left this world the way I left your inbox: on read.";

// Remove stale artefacts from a previous run without ever deleting the
// output directory itself.
function cleanStaleOutput(dir: string): void {
  rmSync(join(dir, "dossier.json"), { force: true });
  rmSync(join(dir, "game"), { recursive: true, force: true });
  rmSync(join(dir, "screenshots"), { recursive: true, force: true });
}

function main(): void {
  // Gate: exactly one line of UTF-8 text, 1-200 characters.
  if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 200) {
    throw new Error("line violates the one-line 1-200 character gate");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  cleanStaleOutput(OUTPUT_DIR);
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
