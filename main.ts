// Held Hostage by the Spin Cycle — one line: the funniest reason
// for running late today. Keys in yesterday's jeans, jeans in the
// wash, and the wash is not negotiating.
// Writes the line to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "I'm late because my keys were in yesterday's jeans, yesterday's jeans were in the wash, and the wash held them hostage until the spin cycle ended.";

const CAP = 200;

function isValid(text: string): boolean {
  if ([...text].length < 1 || [...text].length > CAP) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  // Escalation in threes: keys, jeans, hostage situation.
  if (!text.startsWith("I'm late because")) return false;
  return text.includes("hostage") && text.endsWith("spin cycle ended.");
}

function main(): void {
  if (!isValid(line)) {
    throw new Error(`line must be 1-${CAP} characters, got ${[...line].length}`);
  }
  const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
