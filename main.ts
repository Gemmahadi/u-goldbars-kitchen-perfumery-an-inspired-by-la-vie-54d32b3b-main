// Kitchen Perfumery — inspired-by La Vie Est Belle, public notes only:
// blackcurrant+pear / iris+jasmine+orange blossom / praline+vanilla+
// patchouli+tonka. Gate: 1-800 chars, grams, mixing+maceration steps,
// patch-test note.
//
// Pass 1: drops-only recipe — beginners can't weigh drops reliably and
// the brief demands grams. Pass 2: a 10 g concentrate weighed on a
// kitchen scale, diluted to ~15% in perfumer's alcohol, with the
// sweet base heaviest because that is what the original smells like.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const recipe = [
  "Sweet Iris, inspired by La Vie Est Belle (10 mL, ~15%).",
  "Weigh into a clean glass vial: praline accord 0.45 g, vanilla 0.35 g, tonka 0.20 g, patchouli 0.15 g (base); iris butter 0.25 g, jasmine absolute 0.12 g, orange blossom 0.10 g (heart); blackcurrant bud 0.08 g, pear ester 0.15 g (top).",
  "Swirl 1 minute, rest 24 h, then top up with perfumer's alcohol to 10 mL. Shake daily; macerate 14 days in a dark cupboard, then blotter-test: sweet praline-vanilla first, powdery iris behind it. Too sharp? Rest another week.",
  "Patch-test inside the elbow for 24 h before wearing; stop if it itches. Original inspired-by blend, not the proprietary formula.",
].join("\n");

if (recipe.length > 800) {
  throw new Error(`recipe ${recipe.length} chars, gate is 800`);
}

const here = dirname(fileURLToPath(import.meta.url));
const envOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = envOut
  ? isAbsolute(envOut)
    ? envOut
    : resolve(here, envOut)
  : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} chars`);
