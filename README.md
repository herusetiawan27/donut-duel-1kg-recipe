# Donut Duel: The 1 kg High-Protein Recipe

[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/herusetiawan27/donut-duel-1kg-recipe/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/herusetiawan27/donut-duel-1kg-recipe/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

My entry for the make.fun "Donut Duel: The 1 kg High-Protein Recipe" bounty — one complete donut recipe for 1 kg of high-protein flour, written in baker's percentages so every amount scales and adds up:

> **Cloud-Soft 1 kg High-Protein Donuts** — 1000 g bread flour, 500 g warm milk (35°C), 3 eggs (150 g), 100 g sugar, 80 g butter, 15 g instant yeast, 18 g salt. Knead, proof 60–75 min at 26–28°C, fry at 175°C, 60–75 s a side. Two toppings (vanilla glaze, cinnamon sugar) and three fail-proof tips: hold the oil at 175°C, never over-proof, cool on a rack.

The full recipe is 992 characters — inside the 1000-character gate — with exact amounts, timed steps with temperatures, two topping variations, and three tips for donuts that are not greasy, rise fully, and stay soft.

## Run it

```sh
node main.ts
```

`main.ts` writes the recipe to `/output/entry.txt` and self-checks it first: 1–1000 characters, and every element the brief requires (all seven ingredient amounts, kneading/proofing/frying steps with times and temperatures, two toppings, three tips) present, then reads the file back to confirm what landed on disk is exactly the checked text.

## License

MIT — see `LICENSE`.
