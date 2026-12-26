import { mkdirSync, writeFileSync } from "node:fs";

// Angle: bitter dark-roast coffee leads 2:1 over vanilla, so it reads as
// deep gourmand perfume rather than a sweet café drink. Kitchen tinctures
// carry the coffee/vanilla; low-dose oils sketch the floral-woody notes.
const recipe = `Midnight Kitchen (30 g), inspired by Black Opium's public notes—not its formula.
All grams: coffee tincture* 6; vanilla extract 3; cosmetic-grade jasmine oil 0.6, orange-blossom oil 0.6, pear oil 0.45; pink-pepper EO 0.15; patchouli EO 0.3; cedarwood EO 0.45; perfumer's alcohol/190-proof vodka 18.45.
*Steep 10 g coarse dark-roast coffee in 50 g alcohol 7 days; strain twice.
Mix patchouli, cedar, vanilla; add florals, pear, pepper; stir in coffee, then alcohol. Coffee:vanilla 2:1 keeps bitter roast ahead, vanilla only rounding it into deep gourmand—not a café drink. Pear/pepper lift; jasmine/orange blossom warm; patchouli/cedar dry the base.
Seal; macerate 14 days dark/cool, shaking daily week 1; cure 7 days, coffee-filter, bottle. ~8.5% oils plus tinctures: light eau de toilette.
Patch-test inner elbow 24 h; obey supplier skin-safe limits. Avoid broken/sensitive skin and eyes; stop if irritated. Flammable—keep from flame.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", recipe + "\n");
} catch {}

console.log(recipe);
