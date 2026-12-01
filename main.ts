// donut-duel-1kg-recipe: one complete donut recipe for 1 kg of
// high-protein flour, judged pairwise on deliciousness, beginner
// clarity and measurement accuracy.
//
// The recipe is written by hand, in baker's percentages against
// 1 kg of flour (100%): milk 50%, eggs 15%, sugar 10%, butter 8%,
// instant yeast 1.5%, salt 1.8% — 65% total hydration, the sweet
// spot for a soft enriched donut dough that still holds its shape
// in hot oil. One batch makes about 30 donuts at ~60 g each.
//
// The program writes the recipe to /output/entry.txt and self-checks
// it against the gate: UTF-8 text, 1 to 1000 characters, containing
// every element the brief requires (exact amounts of all seven
// ingredients, kneading/proofing/frying steps with times and
// temperatures, two topping variations, three fail-proof tips).
// After writing, it reads the file back and compares it byte for byte
// with the checked text, so what the judge reads is provably what
// passed the checks — never a truncated or re-encoded copy.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `Cloud-Soft 1 kg High-Protein Donuts

DOUGH: 1000 g bread flour, 500 g warm milk (35°C), 3 eggs (150 g), 100 g sugar, 80 g butter, 15 g instant yeast, 18 g salt.

1. Dissolve yeast + sugar in the milk; rest 5 min until foamy. Add eggs, flour, salt; knead 8 min. Add butter; knead 10 min more till smooth, stretchy (windowpane).
2. Cover; proof 60–75 min at 26–28°C until doubled. Roll 1.5 cm thick, cut 8 cm rings; proof 30–40 min until puffy — a poke springs back slowly.
3. Fry at 175°C, 60–75 s a side, till deep golden; drain on a rack.

TOPPINGS: Vanilla glaze — 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. Cinnamon sugar — toss in melted butter, then 100 g sugar + 2 tsp cinnamon.

TIPS: (1) Hold oil at 175°C (thermometer!) and fry 3 at a time — cooler oil = greasy donuts; hotter burns the outside, raw inside. (2) Never over-proof: dough that collapses when poked drinks oil and won't rise. (3) Cool on a rack, never stacked, so steam escapes and crumb stays soft.`;

// Every element the brief requires, so a missing one fails loudly
// here instead of silently losing to the judge.
const REQUIRED: [string, string][] = [
  ["flour amount", "1000 g bread flour"],
  ["milk amount", "500 g warm milk (35°C)"],
  ["egg amount", "3 eggs (150 g)"],
  ["sugar amount", "100 g sugar"],
  ["butter amount", "80 g butter"],
  ["yeast amount", "15 g instant yeast"],
  ["salt amount", "18 g salt"],
  ["kneading step", "knead 8 min"],
  ["butter knead", "knead 10 min more"],
  ["bulk proof", "proof 60–75 min at 26–28°C"],
  ["second proof", "proof 30–40 min"],
  ["frying step", "Fry at 175°C, 60–75 s a side"],
  ["first topping", "Vanilla glaze"],
  ["second topping", "Cinnamon sugar"],
  ["tip: oil temperature", "Hold oil at 175°C"],
  ["tip: over-proofing", "Never over-proof"],
  ["tip: cooling", "Cool on a rack, never stacked"],
];

const MAX_CHARS = 1000;

function check(recipe: string): void {
  if (recipe.length === 0 || recipe.trim().length === 0) {
    throw new Error("recipe is empty");
  }
  if (recipe.length > MAX_CHARS) {
    throw new Error(
      `recipe is ${recipe.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (recipe !== recipe.trim()) {
    throw new Error("recipe has leading or trailing whitespace");
  }
  if (recipe.includes("\t")) {
    throw new Error("recipe contains a tab character");
  }
  for (const [name, fragment] of REQUIRED) {
    if (!recipe.includes(fragment)) {
      throw new Error(`recipe is missing ${name}: ${JSON.stringify(fragment)}`);
    }
  }
}

check(RECIPE);

const OUT = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");

// Read back and confirm the file on disk is exactly the checked text.
const written = readFileSync(OUT, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt on disk does not match the checked recipe");
}
console.log(`ok: wrote ${OUT}, ${RECIPE.length}/${MAX_CHARS} characters`);
