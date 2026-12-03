// Group-chat name for the make.fun bounty
// "Name the Group Chat Between You and the Judge AI".
//
// The entry is one line, written byte-for-byte to
// <MAKEFUN_OUTPUT_DIR>/entry.txt with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAT_NAME = "The Judge, the Jury & the Guy Who Wrote the Prompt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CHAT_NAME, "utf8");

// Sanity check: the file must hold exactly the chat name, byte-for-byte.
if (readFileSync(outPath, "utf8") !== CHAT_NAME) {
  throw new Error("entry.txt does not match the chat name");
}
