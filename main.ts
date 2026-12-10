// Funniest Error Message for Real Life Wins
// One deterministic sentence: a real HTTP-style error code mapped onto
// the bedroom chair that has quietly become a second wardrobe.
// Writes the line to /output/entry.txt and echoes it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const message =
  "Error 413 Payload Too Large: the bedroom chair holds nine shirts, three hoodies, and all your intentions to fold laundry tonight.";

if (message.length > 170) {
  throw new Error(`message is ${message.length} characters, over the 170 guard`);
}

const wordCount = message.trim().split(/\s+/).length;
if (wordCount > 25) {
  throw new Error(`message is ${wordCount} words, over the 25-word cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
