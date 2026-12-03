// Fridge Raid Breakfast: writes one complete student recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `RED-EYE EGGS
Jammy eggs and sweet peas on cool garlic yogurt, with sizzling red chilli butter and toast to mop it up.
Serves 1 | 10 min | one pan | about 35 g protein

You need
- 3 eggs
- 150 g plain yogurt
- 2 slices bread
- 80 g frozen peas (a big handful)
- 1.5 tbsp butter
- 1/2 tsp paprika + a pinch of chilli flakes
- 1 small garlic clove, grated (or 1/4 tsp garlic powder)
- 2 pinches salt

Steps
1. Toast the bread in a dry frying pan, medium heat, 90 sec a side. Meanwhile, stir the garlic and 1 pinch of salt into the yogurt and spread it on a plate.
2. Take out the toast. Melt 1/2 tbsp butter, add the peas, fry 2 min.
3. Crack in the eggs, add 1 pinch of salt, cover with a lid. Cook 3 min, until the whites are set and the yolks wobble.
4. Slide it all onto the yogurt.
5. Low heat: melt the last 1 tbsp butter with the paprika and chilli, 30 sec, until it foams red. Pour it over.

Tear, dip, go to class.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE);
