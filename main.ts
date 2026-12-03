// Seven-Day Desk-Break Plan: writes the plan to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PLAN = `7-DAY DESK BREAK: 3 minutes a workday, no equipment
Go slowly and gently. Stop if anything hurts.

EVERY DAY: do the day's move, then
- Eyes: look at something 6 m (20 ft) away for 20 sec, blink 10 times.
- Breath: sit tall, in through the nose for 4 counts, out for 6. 5 times.

DAY 1, 10:30, neck: shoulders down, tip right ear toward right shoulder, hold 15 sec. Swap. Do twice.
DAY 2, 11:00, shoulders: roll back 10 times. Squeeze shoulder blades together 5 sec, 8 times.
DAY 3, 12:00, chest: stand, hands on hips, ease elbows back, hold 10 sec, 4 times.
DAY 4, 14:00, wrists: arm out, palm forward, gently draw fingers back 15 sec. Swap. Do twice.
DAY 5, 15:00, back: sit, breathe out and round your back, breathe in and sit tall. 8 times.
DAY 6, 15:30, legs: hold the desk, rise onto your toes, lower slowly. 12 times.
DAY 7, 16:00, posture: stand with your back against a wall, chin level, 30 sec. Walk for 1 min.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PLAN);
