import assert from "node:assert/strict";
import { test } from "node:test";
import { part1, part2 } from "./solution.ts";

const example1 = `obbvb`;
const example2 = `roygbv`;
const example3 = `vbgyor`;
const example4 = `vvvvvv`;

const part2E1 = `rybryb`;
const part2E2 = `vrvbvg`; 
const part2E3 = `groovyyoyo`;
const part2E4 = `roygbvroygbvroygbv`;

test("day 2, part 1 examples", () => {
  assert.equal(part1(example1), 16);
  assert.equal(part1(example2), 11);
  assert.equal(part1(example3), 30);
  assert.equal(part1(example4), 35);
});

test("day 2, part 2 examples", () => {
  assert.equal(part2(part2E1), 32);
  assert.equal(part2(part2E2), 33);
  assert.equal(part2(part2E3), 55);
  assert.equal(part2(part2E4), 103);
});
