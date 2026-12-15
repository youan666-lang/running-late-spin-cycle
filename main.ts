// Held Hostage by the Spin Cycle
// The program writes its entry text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const entry = "I'm late because my keys were in yesterday's jeans, yesterday's jeans were in the wash, and the wash held them hostage until the spin cycle ended.";

function countChars(text: string): number {
  return [...text].length;
}

function isValid(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 200) return false;
  if (text.trim() !== text) return false;
  if (!/hostage/.test(text) || !/spin cycle/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isValid(entry)) {
    throw new Error(
      `entry must be 1-200 characters, got ${countChars(entry)} chars`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), entry, { encoding: "utf8", mode: 0o644 });
}

main();
