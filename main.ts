// Baccarat Rouge 540: Write the Home Recipe — entry program (Node 22, standard library only).
// The entry is the recipe text in recipe.md beside this file: an original inspired-by
// home formula recreating the scent's public notes (saffron and jasmine on top,
// amberwood and ambergris in the heart, fir balsam, cedar, sugar cane, ambroxan
// and oakmoss in the base) with materials, proportions, blending order, dilution,
// maceration and wearing/storage notes. This program hands it in: it copies
// recipe.md to the output directory and writes dossier.json, the summary the
// judge reads. Deterministic: same input files, same output, no network.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const recipePath = join(here, 'recipe.md');
const recipe = readFileSync(recipePath, 'utf8');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'recipe.md'), recipe);

const dossier = {
  title: 'Baccarat Rouge 540 at Home — an Inspired-By Recipe',
  bounty: 'u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670',
  kind: 'home-perfumery-recipe',
  batch_ml: 30,
  concentration_percent: 20,
  public_notes: {
    top: ['saffron', 'jasmine'],
    heart: ['amberwood', 'ambergris'],
    base: ['fir balsam', 'cedar', 'sugar cane', 'ambroxan', 'oakmoss'],
  },
  materials_ml: {
    perfumers_alcohol: 24.0,
    amberwood_accord_oil: 1.5,
    cedarwood_oil: 0.9,
    jasmine_sambac_oil: 0.75,
    saffron_accord_oil: 0.6,
    ambergris_accord_oil: 0.6,
    sugar_cane_accord_oil: 0.6,
    ambroxan_10pct_solution: 0.45,
    fir_balsam_oil: 0.45,
    oakmoss_absolute: 0.15,
  },
  maceration_weeks: '2-3, dark and cool, shaken daily in week one',
  recipe_sha256: createHash('sha256').update(recipe, 'utf8').digest('hex'),
  recipe_bytes: Buffer.byteLength(recipe, 'utf8'),
};

writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`wrote ${join(out, 'recipe.md')} and ${join(out, 'dossier.json')}`);
