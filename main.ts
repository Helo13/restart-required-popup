import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One brutally honest OS popup: countdown, unsaved work, decorative Postpone.

const LINE =
  "⚠ Restart Required to Install Updates — in 14:59, whether your 40 unsaved tabs and 9:00 report like it or not. The update moves Settings 2 pixels left. [Restart now] [Postpone: decorative]";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`Entry must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
