// One-Star Review, Written by the Cat: writes the review to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW = "★☆☆☆☆ Heated bed, 80 buttons. My human presses them while I sleep, then apologizes to the video call. Not to me.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), REVIEW);
