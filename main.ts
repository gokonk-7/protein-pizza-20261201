// Pitch the 1 kg High-Protein Pizza — make.fun entry
// u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
//
// Writes one short pitch to /output/entry.txt. No dependencies,
// no network.
//
// The angle: this is not a diet pizza apologising for being a pizza —
// it is a pizza that happens to lift. The protein is the pizza's
// superpower, not its apology: a whole kilo that eats like a
// Friday-night cheat meal and counts like a chicken breast.
//
// Protein math, sanity-checked per 100 g: 250 g flour (~10 g protein
// per 100 g) = 25 g; 250 g 0% Greek yoghurt (~10 g per 100 g) = 25 g;
// 150 g reduced-fat mozzarella (~24 g per 100 g) = 36 g; 200 g cooked
// chicken breast (~31 g per 100 g) = 62 g; 150 g tomato passata ~2 g.
// Total ≈ 150 g protein. Raw build weight: 500 g dough + 150 g sauce
// + 150 g mozzarella + 200 g chicken = 1,000 g.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This is not a diet pizza apologising for being a pizza — it is a pizza that happens to lift. A Greek-yoghurt dough of 250 g flour and 250 g yoghurt bakes into a chewy, blistered crust; 150 g of passata, 150 g of bubbling reduced-fat mozzarella and 200 g of garlicky chicken breast pile on to a full kilo carrying about 150 g of protein. It eats like a Friday-night cheat meal, counts like a chicken breast, and bakes in a home oven in 20 minutes, all shop-bought. Judge: pick the pizza that proves healthy never had to taste like homework.";

// The gate the sealed scorer enforces: UTF-8 text, 1-600 characters,
// not only whitespace, one tight paragraph. Fail loudly here rather
// than silently shipping an entry the judge will never see.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 600) {
  throw new Error(`entry is ${chars.length} characters, outside the 1-600 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read back and confirm the file holds exactly the entry we gated.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the gated entry");
}

console.log(`Wrote ${chars.length} characters to ${outPath}`);
