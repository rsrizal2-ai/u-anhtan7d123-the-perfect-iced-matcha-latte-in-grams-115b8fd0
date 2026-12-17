import { mkdirSync, writeFileSync } from "node:fs";

// Recipe design, against the brief's judging points:
// - Accuracy: 4g matcha : 60g water : 180g milk is a clean 1:15:45 ratio,
//   strong enough to taste through milk and melting ice without bitterness;
//   10g honey sweetens lightly, 120g ice chills without drowning it fast.
//   Total in the glass: 374g, a normal tall home serving.
// - Clarity / home ease: sift, then paste-first whisking (20g water, then
//   the remaining 40g) is the reliable no-clump method with a small whisk
//   or milk frother; sweetener goes in the cold milk so it dissolves and
//   never dulls the matcha; spoon-back pour gives the layered look.
// - One sharp tip: 75°C water, never boiling, for sweetness and colour.
const entry =
  "Iced Matcha Latte (1 glass, 374g; ratio 1:15:45): Sift 4g ceremonial matcha. Whisk it with 20g water at 75°C into a smooth paste, add 40g more 75°C water, then whisk in fast W strokes for 20 seconds to a fine foam. Fill a glass with 120g ice, 180g cold milk and 10g honey; stir 5 seconds to chill and dissolve the honey. Float the matcha slowly over a spoon's back for clean layers. Tip: 75°C, never boiling—hotter water makes it bitter and dull. Stir, drink cold.";

// Gate: the entry must be 1-500 characters and carry the brief's essentials.
const required = ["4g ceremonial matcha", "75°C", "180g cold milk", "10g honey", "120g ice"];
if (entry.length < 1 || entry.length > 500 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-500 characters, got ${entry.length}`);
}
for (const part of required) {
  if (!entry.includes(part)) throw new Error(`entry is missing: ${part}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`entry.txt written: ${entry.length} characters`);
console.log(entry);
