// A printer, caught mid-jam at the worst possible moment, explains itself.
// The whole entry is one first-person line: specific, petty, and unrepentant.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// The excuse, assembled from the grievances this particular machine keeps:
// the filename it was fed, the hour it was fed at, and the one orange
// light it blinks when it has decided not to cooperate.
const filename = "FINAL_v9_ACTUALLY_FINAL";
const hour = "2:47 a.m.";

// Revised after a first read: the panic is yours, the divorce is the light's.
const excuse =
  `I didn't jam on page one; I saw '${filename}' at ${hour}, ` +
  "smelled your deadline panic, and my one orange light filed for divorce.";

function assertEntryShape(line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, limit is ${MAX_CHARS}`);
  }
}

assertEntryShape(excuse);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, excuse + "\n", "utf8");

console.log(excuse);
console.log(`(${excuse.length}/${MAX_CHARS} chars)`);
