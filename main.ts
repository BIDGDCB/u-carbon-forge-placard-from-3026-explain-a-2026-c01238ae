// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Writes one single-sentence museum wall card (<=280 chars) from the year
// 3026 explaining an ordinary 2026 household object: the microwave oven.
// Deadpan and straight-faced, the joke is the object's real habit: it was
// used chiefly to warm one mug of tea that was then forgotten, reheated,
// and forgotten again.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'Microwave oven, c. 2026: a metal box that heated food by agitating its water molecules, used chiefly to warm a single mug of tea that was then forgotten, reheated, and forgotten again.';

if ([...ENTRY].length > 280) throw new Error('entry over 280 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
