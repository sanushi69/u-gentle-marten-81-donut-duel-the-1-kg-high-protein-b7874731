// Donut Duel entry 1 — Overnight Brioche Donuts (gate winner B).
// Writes the complete 1 kg high-protein-flour donut recipe to /output/entry.txt.
// Self-contained: no network, no environment secrets, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Overnight Brioche Donuts — 1 kg high-protein flour. Stir 1000 g flour, 10 g instant yeast, 100 g sugar, 18 g salt. Add 3 eggs (150 g) and 420 ml cold milk; knead 10 min until smooth. Knead in 120 g soft butter, 2 min. Cover and chill 8–12 hours — the slow ferment builds flavour and tames the strong flour. Next day, roll 1.5 cm thick, cut 8 cm rings, proof 45 min at room temperature until puffy. Fry at 178°C, 60 sec per side, until mahogany-golden. Drain on a rack. Toppings: (1) brown-butter glaze — brown 80 g butter, whisk with 200 g icing sugar + 3 tbsp milk; (2) cinnamon sugar — toss warm donuts in 100 g sugar + 2 tsp cinnamon. Tips: cold dough fries crisper and absorbs less oil; never fry straight from the fridge — proof first or the centres stay doughy; keep oil at 178°C and fry 4 at a time so the temperature never crashes.";

mkdirSync("/output", { recursive: true });

// Self-check before writing: the gate requires UTF-8 text of 1–1000 chars
// with exact amounts, timed steps, two toppings and three flour tips.
const REQUIRED = [
  "1000 g flour",
  "10 g instant yeast",
  "420 ml cold milk",
  "8–12 hours",
  "45 min",
  "178°C",
  "brown-butter glaze",
  "cinnamon sugar",
];
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} chars, gate needs 1-1000`);
}
for (const needle of REQUIRED) {
  if (!RECIPE.includes(needle)) throw new Error(`missing required text: ${needle}`);
}
const tipCount = RECIPE.split("Tips:")[1].split(";").length;
if (tipCount < 3) throw new Error(`only ${tipCount} tips, need 3`);

writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
