import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My apologies go to the coffee, not the keyboard — it gave its life so my whiskers could nap on the warmest keys, and the spill was simply gravity doing my bidding.";

if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} outside gate 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
