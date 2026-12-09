// Four Words, One Room: The Line You Said Out Loud
// Entry program. It writes one line to /output/entry.txt: at most one
// sentence of context, then one sentence of direct speech a person said
// out loud in a room and immediately regretted. The text is fixed, so
// every run produces the exact same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry. Context: a wedding, everyone clapping for the bride.
// The line: a prediction about the marriage, caught mid-sentence and
// corrected into a congratulation — the regret is legible from the line
// itself, and the false start is how speech actually sounds.
const ENTRY_TEXT =
  "Everyone was clapping for the bride. 'Six months \u2014 I mean, congratulations!'";

// The house gate: UTF-8 text of 1 to 140 characters, not only whitespace.
// Check our own text against the same rule before writing it out.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} characters, gate needs 1..140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

// Run: validate the text, then write it with no trailing newline, so the
// file holds exactly the entry and nothing else.
const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
assertGate(ENTRY_TEXT);
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
