import { mkdirSync, writeFileSync } from "node:fs";

// All grams, balanced 4/60/180/10 ratio, clear whisk-then-layer order, one accurate 75C tip, no extra ingredients.
const entry = "Iced Matcha Latte (1 glass): whisk 4g ceremonial matcha with 60g water at 75°C in a fast W motion for 20 seconds, until frothy with no lumps. Fill a glass with 120g ice, add 180g cold milk and 10g honey, and stir. Pour the matcha slowly over the back of a spoon so it layers on top. Tip: never use boiling water—75°C keeps ceremonial matcha sweet, hotter turns it bitter. Stir before drinking.";

if (entry.length < 1 || entry.length > 500 || entry.trim().length === 0) {
  throw new Error("entry must be 1-500 characters and not only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
