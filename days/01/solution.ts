/**
 * Analyze your list of IDs. 
 * What do you get if you multiply together the three IDs which appear most often?
 */
export function part1(input: string): number | string {
  const sortedByMost = Object.entries(getInputToCountMap(input))
    .sort((a, b) => b[1] - a[1]);

  return getResult(sortedByMost, "topThree");
}

/**
 * Analyze your list of IDs. 
 * What do you get if you multiply together the three IDs which appear LEAST often?
 */
export function part2(input: string): number | string {
  const sortedByLeast = Object.entries(getInputToCountMap(input))
      .sort((a, b) => a[1] - b[1]);

  return getResult(sortedByLeast, "bottomThree");
}

function getInputToCountMap(input: string): Record<string, number> {
  const listOfId = parseInput(input);
  const idToCountMap: Record<string, number> = {};

  for (const id of listOfId) {
    idToCountMap[id] = (idToCountMap[id] || 0) + 1;
  }

  return idToCountMap;
}

function getResult(sortedList: [string, number][], logText: string): number {
  const targetedIds = sortedList.slice(0,3).map(([id]) => id);
  console.log(logText, targetedIds);

  return targetedIds.reduce((prev, curr) => prev * curr, 1);
}

function parseInput(text: string): string[] {
  const normalizedText = text.replaceAll("\r\n", "\n");
  
  let end = normalizedText.length;
  while (end > 0 && normalizedText[end - 1] === "\n") {
    end--;
  }

  return normalizedText.slice(0, end).split("\n");
}