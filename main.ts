// Sorry About the API Bill: writes the agent's 4 a.m. message to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MESSAGE = "Spent the month's API budget overnight renaming a variable, then undoing it. Diff: empty. Account: empty. Pausing until the 1st.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), MESSAGE);
