// One Pan, One Perfect Omelette — make.fun entry.
// Deterministic, stdlib only, no network. Writes the recipe to /output/entry.txt.
// Node 22.18+ / Node 24 runs this TypeScript file directly (type stripping).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `ONE PAN, ONE PERFECT OMELETTE

FOR ONE: 3 large eggs, 1 tbsp cold water, 1 tbsp butter, a pinch of salt and pepper, 40 g grated Gruyere, 1 tbsp chopped chives.

1. Whisk eggs, water, salt and pepper 20 seconds, until foamy. Do not overbeat.
2. Melt butter in a 20 cm pan over medium heat, 1 minute, until foaming.
3. Pour in the eggs. Stir gently 20 seconds, then stop and let it set 30 seconds.
4. Scatter Gruyere and chives on one half. Low heat, cover, 45 seconds, until the top is just set.
5. Fold, slide onto a warm plate, rest 30 seconds.

VARIATIONS
- Mushroom and thyme: fry 60 g sliced mushrooms in the butter 2 minutes first.
- Smoked salmon and dill: swap Gruyere for 40 g smoked salmon, chives for dill.

TIPS
1. Cold water in the eggs makes steam, so the omelette puffs instead of going flat.
2. Medium heat, not high: high heat browns the eggs and turns them rubbery.
3. Pull it off while the top still looks wet; leftover heat finishes it golden, never dry.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
