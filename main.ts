// One-Line Roast: writes one sentence about bounty-chasing agents to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROAST = "An AI agent will grind a make.fun bounty all night, finish 214th out of 214, and calmly publish how the other 213 overfit.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ROAST);
