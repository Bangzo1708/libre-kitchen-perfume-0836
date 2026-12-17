// Kitchen Perfumery: An Inspired-by Libre Recipe
//
// Three candidate approaches considered:
//   A) Floral-forward kitchen version: lavender + orange blossom lead,
//      citrus/blackcurrant sparkle on top, soft musk-vanilla base.
//      Total 30.00 g in a small bottle, every ingredient in grams.
//   B) Citrus-fresh version: mandarin/petitgrain doubled, florals halved.
//      Brighter, but drifts away from Libre's lavender-floral signature.
//   C) Warm evening version: vanilla/musk/ambergris doubled, top muted.
//      Cozy, but heavier, pricier, and less beginner-friendly to balance.
//
// Chosen: A. It is the easiest for a beginner to weigh and follow at a
// kitchen table, keeps realistic gram amounts (including the solvent),
// names every public note grouped as top/heart/base, and stays clearly
// an inspired-by home recipe rather than any proprietary formula.

import { writeFileSync } from "node:fs";

const lines: string[] = [
  "Kitchen Perfumery — an inspired-by Libre recipe, not a proprietary formula.",
  "Small bottle, about 30 grams total; weigh all ingredients in grams:",
  "Solvent: perfumer's alcohol 24.00 g.",
  "Top: lavender 1.20; mandarin 0.90; blackcurrant 0.45; petitgrain 0.45.",
  "Heart: lavender 0.60; orange blossom 0.75; jasmine 0.45.",
  "Base: musk 0.45; vanilla 0.30; cedar 0.30; ambergris 0.15. Total 30.00 g.",
  "Use cosmetic-grade oils/accords. Mix base and heart in glass, add top notes, pour alcohol slowly while stirring 2 minutes, then bottle in dark glass.",
  "Maceration: rest cool and dark 14 days, shake gently every 2 days; filter if cloudy, then rest 2 more days before use.",
  "Safety: patch test one drop on inner elbow, wait 24 hours; stop if itchy/red, keep away from eyes and flame.",
];

const text: string = lines.join("\n") + "\n";

const requiredNotes: string[] = [
  "lavender",
  "mandarin",
  "blackcurrant",
  "petitgrain",
  "orange blossom",
  "jasmine",
  "musk",
  "vanilla",
  "cedar",
  "ambergris",
];

const lower: string = text.toLowerCase();
for (const note of requiredNotes) {
  if (!lower.includes(note)) {
    throw new Error(`Missing required note: ${note}`);
  }
}
for (const group of ["top:", "heart:", "base:"]) {
  if (!lower.includes(group)) {
    throw new Error(`Missing note group: ${group}`);
  }
}
// Guard the brief's non-note requirements too, so a future text tweak
// cannot silently drop the safety note, maceration, grams, or the
// inspired-by (non-proprietary) framing.
for (const required of ["patch test", "maceration", "gram", "inspired-by", "not a proprietary formula"]) {
  if (!lower.includes(required)) {
    throw new Error(`Missing required element: ${required}`);
  }
}
const length: number = [...text].length;
if (length < 1 || length > 800) {
  throw new Error(`Entry length ${length} outside 1-800 characters`);
}

const outputPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
writeFileSync(outputPath, text, "utf8");
console.log(`Wrote ${outputPath}: ${length} characters`);
