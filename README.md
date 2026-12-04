# Advent of Code 2026

TypeScript solutions for [Advent of Code 2026](https://adventofcode.com/2026).

## Usage (Node 24)

```bash
npm run solve -- NN                   # run both parts against days/NN/input.txt
node --test days/NN/solution.test.ts   # run test opt  --test-name-pattern="day NN, part 2"
```

Each day lives in `days/NN/`:

- `solution.ts` exports `part1(input)` and `part2(input)`.
- `solution.test.ts` checks the puzzle's example input against given example
- `input.txt` holds my personal puzzle input. It's gitignored.
