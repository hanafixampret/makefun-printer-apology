import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Sorry about the jam. You fed me staples, cheap paper, and a 400-page PDF at 5pm — then blamed the blinking light.";

// Gate from the kit: /output/entry.txt must be UTF-8 text of 1 to 120
// characters, one line, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-120`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
