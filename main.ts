import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Tangzhong Pillow Donuts \u2014 1 kg strong flour. Tangzhong: whisk 100 g flour with 500 ml milk, cook 3 min on medium until thick, cool 30 min. Dough: 900 g flour, 12 g instant yeast, 100 g sugar, 18 g salt, 2 eggs (100 g), the tangzhong, 80 g soft butter. Knead 12 min until smooth and elastic; rest 20 min. Roll 1.5 cm thick, cut 24 rings, proof 45 min at 28\u00b0C until doubled. Fry at 175\u00b0C, 90 sec per side, until deep gold; drain 2 min on a rack. Topping 1: yuzu-honey glaze \u2014 150 g icing sugar, 3 tbsp yuzu juice, 1 tbsp honey; dip warm donuts. Topping 2: black-sesame sugar \u2014 80 g caster sugar, 2 tbsp toasted black sesame, ground; toss. Tips: 1) Tangzhong pre-gelatinises starch so strong flour stays soft for days. 2) Rest 20 min before shaping \u2014 relaxed gluten stops spring-back. 3) Hold oil at 175\u00b0C: cooler oil soaks in greasy, hotter browns before the centre cooks.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);
