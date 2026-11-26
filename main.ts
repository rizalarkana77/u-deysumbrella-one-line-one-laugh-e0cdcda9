// Entry for the make.fun competition "One Line, One Laugh".
// Writes the one-line joke (max 140 characters, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback "out"), then verifies it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const MAX_LENGTH = 140;

function entryLine(): string {
  return "I set my alarm for 6 a.m. to become a morning person; at 6 a.m. a total stranger hit snooze.";
}

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Entry line is ${line.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line without newlines.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry line must not have leading or trailing whitespace.");
  }
  if (line.includes("\t")) {
    throw new Error("Entry line must not contain tab characters.");
  }
}

function main(): void {
  const line = entryLine();
  validateLine(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("Read-back verification failed: written content differs.");
  }

  const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
  console.log(`Entry written to ${outPath} (${written.length} characters).`);
  console.log(`sha256: ${sha256}`);
}

main();
