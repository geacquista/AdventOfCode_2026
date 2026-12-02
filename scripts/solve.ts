import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { getDayDirectory as getDir, readInputForDay as readInput } from "../src/lib/input.ts";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("usage: npm run -s solve -- <day 1-25>");
  process.exit(1);
}

const todayDir = getDir(day);
if (!existsSync(`${todayDir}/solution.ts`)) {
  console.error(`No solution found at ${todayDir}/solution.ts`);
  process.exit(1);
}

if (!existsSync(`${todayDir}/input.txt`)) {
  console.error(`Missing ${todayDir}/input.txt.`);
  process.exit(1);
}

const { part1, part2 } = await import(pathToFileURL(`${process.cwd()}/${todayDir}/solution.ts`).href);

const input = readInput(todayDir);

for (const [name, fn] of [["Part 1", part1], ["Part 2", part2]] as const) {
  if (typeof fn !== "function") {
    console.log(`${name}: not implemented`);
    continue;
  }

  const answer = fn(input);
  console.log(name, "answer: ", answer);
}
