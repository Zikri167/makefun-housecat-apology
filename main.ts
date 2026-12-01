import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I'm sorry — not to you, to the coffee, which died doing what it loved: flooding the warm keys I had already claimed as my bed.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} outside gate 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
