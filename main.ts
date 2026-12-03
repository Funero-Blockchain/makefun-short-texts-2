// Name the Group Chat Between You and the Judge AI: writes the name to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const CHAT_NAME = "Entry B Support Group (the judge is in here)";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), CHAT_NAME);
