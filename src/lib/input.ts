import { readFileSync } from "node:fs";

export function getDayDirectory(day: number): string {
  return `days/${String(day).padStart(2, "0")}`;
}

export function readInputForDay(dayDir: string): string {
  return readFileSync(`${dayDir}/input.txt`, "utf8");
}
