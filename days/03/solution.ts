
/**
 * count the number of times that four trees ("#") occur exactly at
 * four corners of a grid-aligned square
 * 
 * one square: 
    #...#
    .....
    .....
    .....
    #...#

* two squares: 
    .##..
    .##.#
    .....
    #.##.
    ..##.
 */
export function part1(input: string): string | number {
  const treeGrid = input.trim().split("\n");
  const height = treeGrid.length;
  const width = treeGrid[0]?.length ?? 0;

  // console.log(treeGrid);
  
  let perfectSquares = 0;

  for (let row = 0; row < height - 1; row++) {
    for (let col = 0; col < width - 1; col++) {
      if (treeGrid[row]![col] !== "#") continue;

      let lim = Math.min(
        height - 1 - row, 
        width - 1 - col
      );

      for (let length = 1; length <= lim; length++) {
        if (
          treeGrid[row + length]![col] === "#" &&
          treeGrid[row]![col + length] === "#" &&
          treeGrid[row + length]![col + length] === "#") {
          perfectSquares++
        }
      }
    }
  }

  return perfectSquares;
}

/**
 * Your job is once again to count squares, but now, you'll need to include squares at any rotation. 
 * For example, these maps each contain one square:
    .#...
    ....#
    .....
    #....
    ...#.

    ..#.. 
    .....
    #...#
    .....
    ..#..
 */
export function part2(input: string): number | string {
  const treeGrid = input.trim().split("\n");
  const height = treeGrid.length;
  const width = treeGrid[0]?.length ?? 0;
  
  let perfectSquares = 0;

  for (let row = 0; row < height - 1; row++) {
    for (let col = 0; col < width - 1; col++) {
      if (treeGrid[row]![col] !== "#") continue;

      for (let down = 0; down + row < height; down++) {
        for (let right = 1; col + right < width; right++) {
          // tree 2
          if (treeGrid[row + down]![col + right] !== "#") continue;
          
          // tree 3
          let tree3Row = row + down + right;
          let tree3Col = col + right - down;

          // tree 4
          let tree4Row = row + right;
          let tree4Col = col - down;

          if (tree3Row >= height || tree3Col < 0 || tree4Row >= height || tree4Col < 0) continue;
          if (treeGrid[tree3Row]![tree3Col] === "#" && treeGrid[tree4Row]![tree4Col] === "#") {
            perfectSquares++
          }
        }
      }
    }
  }

  return perfectSquares;
}
