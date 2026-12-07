// A deterministic two-phase Rubik's cube solver: Kociemba's algorithm as cubejs 1.3.2 implements it (the house
// baseline), driven with a fixed node budget per cube instead of its first-solution stop, so every cube gets the
// same search and the same answer on every execution. Nodes, never the clock: the run is reproducible.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
/** Nodes the search may spend on one cube: the wall budget (60 s for the whole set) divided by work, not time. */
const NODES = 25000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: NODES });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
