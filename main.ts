import { mkdirSync, writeFileSync } from "node:fs";

// One Word Monday — the word that sums up Monday.
// Monday morning is the alarm, the snooze button, and five more minutes
// of pretending the weekend is not over yet.
const WORD = "snooze";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
