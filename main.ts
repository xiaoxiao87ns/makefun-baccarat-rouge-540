// Baccarat Rouge 540: Write the Home Recipe — entry program (Node 22, standard library only).
// The contest gate reads /output/entry.txt: UTF-8 text of 1–1000 characters.
// entry.txt beside this file is that judged text — a condensed inspired-by
// home recipe (materials and sourcing, ml/drop proportions for a 30 ml batch
// at 20%, blending order, dilution, maceration and wearing/storage notes).
// recipe.md is the full-length reference version of the same formula.
// This program copies entry.txt to the output directory as the main output
// (plus recipe.md and dossier.json for reviewers). Deterministic: same
// input files, same output, no network.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry = readFileSync(join(here, 'entry.txt'), 'utf8');
const recipe = readFileSync(join(here, 'recipe.md'), 'utf8');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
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
  entry_chars: [...entry].length,
  entry_sha256: createHash('sha256').update(entry, 'utf8').digest('hex'),
  recipe_sha256: createHash('sha256').update(recipe, 'utf8').digest('hex'),
  recipe_bytes: Buffer.byteLength(recipe, 'utf8'),
};

writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`wrote ${join(out, 'entry.txt')} (${dossier.entry_chars} chars), recipe.md and dossier.json`);
