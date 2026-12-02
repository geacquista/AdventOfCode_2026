import { readFileSync } from "node:fs";

export function parseInput(text: string): string[] {
  const normalizedText = text.replaceAll("\r\n", "\n");
  
  let end = normalizedText.length;
  while (end > 0 && normalizedText[end - 1] === "\n") {
    end--;
  }

  return normalizedText.slice(0, end).split("\n");
}

export function getDayDirectory(day: number): string {
  return `days/${String(day).padStart(2, "0")}`;
}

export function readInputForDay(dayDir: string): string {
  return readFileSync(`${dayDir}/input.txt`, "utf8");
}
