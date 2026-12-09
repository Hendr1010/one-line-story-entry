// One Line, One Whole Story — a complete tiny story in a single line.
// A character (Yusuf), a turn (a year of one-sided waving, then a light
// answers), and an ending that reframes everything before it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Every morning for a year, Yusuf waved at the empty flat across the street; " +
  "the morning a light finally answered, he realised he was the one being waited for.";

// The gate requires 1-240 characters; fail loudly instead of shipping a bad line.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-240 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
