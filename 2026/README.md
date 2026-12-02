# Advent of Code 2026

Advent of Code 2026 (https://adventofcode.com/2026) in TypeScript on [Deno](https://deno.com), test driven.

## Usage

```sh
cp .env.example .env        # then fill in AOC_SESSION to auto-download inputs
deno task day 3 -E 142      # scaffold source/day3 (day defaults to today; -E sets the sample answer)
deno task test              # run every test
deno task test source/day3  # run one day
deno task test:watch        # re-run on save
deno task check             # type-check
deno task lint && deno task fmt
```
