// One Line Only: Your Cat's Honest Review of You — entry for the
// make.fun bounty "One Line Only: Your Cat's Honest Review of You"
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
//
// The program writes one honest review, in the cat's own voice, to
// /output/entry.txt: the human is a work in progress — the food
// service runs late, the doors stay shut, the laptop has been claimed
// as the cat's bed, and the 3am zoomies are the rent the cat charges
// for purring. The gate requires UTF-8 text of 1 to 120 characters,
// not only white space, so the program checks its own output against
// those limits before it writes anything — including that the line is
// exactly one line with no leading or trailing white space and no
// control or non-printable characters that would corrupt the judged
// text. The review is deliberately framed as a progress report rather
// than a star rating, because more than a hundred entries in the field
// already open with "One star" or "Two stars".

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const REVIEW =
  "He's a work in progress: food's late, doors shut, laptop's my bed — and 3am zoomies are the rent I charge for purring.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

// Control and non-printable characters (U+0000–U+001F and U+007F DEL)
// would corrupt the judged text: the gate counts characters, a stray
// control byte could break the UTF-8 decode, and an invisible character
// would be shown to the judge as part of the line. Reject any of them.
const CONTROL_CHAR = /[\u0000-\u001F\u007F]/;

function checkLine(line: string): void {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-line rule the judge's brief asks for.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Review is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 120-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (line !== line.trim()) {
    throw new Error(
      "Review must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
  // Control characters are invisible in most editors, so a bad byte
  // could slip in unnoticed and corrupt the judged text. Reject the
  // whole line if any control or non-printable character is present.
  if (CONTROL_CHAR.test(line)) {
    throw new Error(
      "Review must not contain control or non-printable characters: they would corrupt the judged text.",
    );
  }
}

async function main(): Promise<void> {
  checkLine(REVIEW);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, REVIEW, "utf8");
  console.log(
    `Wrote ${REVIEW.length} characters to ${outputPath}`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
