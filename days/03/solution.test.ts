import assert from "node:assert/strict";
import { test } from "node:test";
import { part1, part2 } from "./solution.ts";

const example1 = `
#...#
.....
.....
.....
#...#
`;

const example2 = `
.#..#
.....
.....
.#..#
.....
`;

const example3 = `
.....
.....
.##..
.##..
.....
`;

const example4 = `
#.###
.##.#
##.##
.#.#.
.##.#
`;

const example5 = `
#..#
.##.
.##.
#..#
`;

const example6 = `
#...#
.....
..#.#
.....
#.#.#
`;

const example7 = `
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`;

const example8 = `
.##..
.##.#
.....
#.##.
..##.
`;

const example9 = `
#.#.#
.....
#.#.#
.....
#.#.#
`;

const example10 = `
#####
#####
#####
#####
#####
`;

const example21 = `
#...#
.....
.....
.....
#...#
`;

const example22 = `
.#...
....#
.....
#....
...#.
`;

const example23 = `
..#..
.....
#...#
.....
..#..
`;

const example24 = `
....#..
.......
#......
.......
......#
.......
..#....
`;

const example25 = `
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
`;

const example26 = `
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`;

const example27 = `
#.###
.##.#
##.##
.#.#.
.##.#
`;

const example28 = `
#######
#######
#######
#######
#######
#######
#######
`;

test("day 2, part 1 examples", () => {
  assert.equal(part1(example1), 1);
  assert.equal(part1(example2), 1);
  assert.equal(part1(example3), 1);
  assert.equal(part1(example4), 1);

  assert.equal(part1(example5), 2);
  assert.equal(part1(example6), 2);
  assert.equal(part1(example7), 2);
  assert.equal(part1(example8), 2);

  assert.equal(part1(example9), 5);
  assert.equal(part1(example10), 30);
});

test("day 2, part 2 examples", () => {
  assert.equal(part2(example21), 1);
  assert.equal(part2(example22), 1);
  assert.equal(part2(example23), 1);
  assert.equal(part2(example24), 1);

  assert.equal(part2(example25), 6);
  assert.equal(part2(example26), 6);

  assert.equal(part2(example27), 5);
  assert.equal(part2(example28), 196);
});
