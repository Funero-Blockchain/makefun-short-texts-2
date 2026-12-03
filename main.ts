// Bitcoin Prediction Price Tomorrow: writes one forecast to /output/entry.txt.
// An opinion about a price, not advice to buy, sell or borrow.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORECAST = "My estimate: BTC closes Dec 6 (UTC) at $54,300. Thursday's drop to $50,730 forced out $1.8B of crypto positions; if that selling is spent, price should recover until November's broken low near $55,100 caps it. A close outside $52,000-$56,000 proves me wrong. Opinion, not advice.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORECAST);
