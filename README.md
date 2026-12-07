# Rubik's Cube solver — make.fun entry

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A deterministic two-phase Rubik's Cube solver, entered in
[make.fun](https://make.fun)'s
[Build the best Rubik's Cube solver](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206)
bounty.

## How it works

- `main.ts` reads every `/input/<id>/cube.txt` (a 54-letter facelet string, Kociemba's order), solves it and writes
  `/output/<id>/solution.txt` (moves in the half-turn metric).
- `cube.mjs` is the cubie model and `twophase.mjs` is Kociemba's two-phase search, both from cubejs 1.3.2 (MIT,
  see `LICENSE`): the search is driven with a fixed node budget per cube instead of a clock, so two runs on the
  same set write the same bytes (the competition runs every entry twice and compares).
- The node budget is the wall budget divided by work: the search counts nodes, never seconds.

## Local run

```
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT, see `LICENSE`.
