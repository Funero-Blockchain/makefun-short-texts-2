// One Pan, One Perfect Omelette: writes the full recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `BROWN-BUTTER CHEDDAR OMELETTE
Serves 1, 6 min, 24 cm non-stick pan

3 eggs
1 tbsp cold water
1 tbsp butter
40 g mature cheddar, grated
1 spring onion, sliced
1/8 tsp salt, pinch of pepper

1. Whisk eggs, water, salt, pepper 30 sec, until frothy.
2. Melt butter on medium heat, 2 min, until it foams and smells nutty.
3. Pour in eggs. For 1 min, pull set edges to the middle and tilt so runny egg fills the gaps.
4. While the top is still shiny, put cheese and onion on one half. Low heat, lid on, 45 sec.
5. Fold, slide out, eat hot.

VARIATIONS
Shakshuka pocket: use feta, 2 tbsp warm tomato sauce and a pinch of cumin instead.
Potato-chip tortilla: soak 25 g crushed salted potato chips in the eggs 3 min, skip the salt.

TIPS
Fluffy: the water turns to steam and puffs the eggs.
Golden: medium heat, never high.
Never rubbery: fold while the top shines; it finishes cooking on the plate.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), RECIPE);
