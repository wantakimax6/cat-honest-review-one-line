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
//
// Validation is a pipeline of small named checks, each enforcing one
// rule of the gate, composed by validateLine so a failure names the
// exact rule that was broken instead of a single opaque guard.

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

// Invisible format characters that a control-character scan misses:
// zero-width space (U+200B), zero-width non-joiner (U+200C) and
// joiner (U+200D), left-to-right/right-to-left marks (U+200E–U+200F),
// soft hyphen (U+00AD), byte-order mark (U+FEFF), word joiner
// (U+2060), and the isolate/embed/override controls (U+202A–U+202E,
// U+2066–U+2069). None of them is visible in an editor, yet each one
// is counted by the gate and would be shown to the judge as part of
// the line — a review that looks 118 characters long could silently
// be 119. Reject the whole line if any of them is present.
const INVISIBLE_CHAR =
  /[\u00AD\u200B-\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/;

// The gate counts characters, not bytes, and refuses whitespace-only
// text, so validate exactly those conditions here.
function validateLength(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Review is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
}

function validateNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
}

// A leading or trailing space is not caught by the whitespace-only
// check above, yet it would still be written to the entry file:
// the gate counts it toward the 120-character cap and the judge
// reads it as part of the line. Reject it here so a stray space
// can never slip into the submitted text.
function validateNoEdgeWhitespace(line: string): void {
  if (line !== line.trim()) {
    throw new Error(
      "Review must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
}

function validateSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
}

// Control characters are invisible in most editors, so a bad byte
// could slip in unnoticed and corrupt the judged text. Reject the
// whole line if any control or non-printable character is present.
function validateNoControlChars(line: string): void {
  if (CONTROL_CHAR.test(line)) {
    throw new Error(
      "Review must not contain control or non-printable characters: they would corrupt the judged text.",
    );
  }
}

// Zero-width and other invisible format characters pass the control
// scan above, so they need their own check: they are counted by the
// gate and would be shown to the judge as part of the line, while
// remaining invisible to anyone reading the review.
function validateNoInvisibleChars(line: string): void {
  if (INVISIBLE_CHAR.test(line)) {
    throw new Error(
      "Review must not contain invisible format characters (zero-width space, byte-order mark, soft hyphen, directional marks): they would be counted by the gate while remaining invisible to the judge.",
    );
  }
}

// Run every gate rule in order; the first broken rule throws with a
// message naming that rule, so a bad line can never reach the file.
function validateLine(line: string): void {
  validateLength(line);
  validateNotBlank(line);
  validateNoEdgeWhitespace(line);
  validateSingleLine(line);
  validateNoControlChars(line);
  validateNoInvisibleChars(line);
}

async function main(): Promise<void> {
  validateLine(REVIEW);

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
