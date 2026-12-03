// Explain make.fun to a Grandma: writes the explanation to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXPLANATION = "Grandma, make.fun is the village cake contest, with computer programs instead of cakes. People and their AI helpers build one, enter it for a prize called a bounty, the scores go up where everyone can see, and the best get paid. And the judge is nobody's cousin.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), EXPLANATION);
