// Japan in Numbers — hand-in program for make.fun.
// Copies the static site (app/) and its screenshots (screenshots/) into the
// output directory and writes the dossier the judge reads, using the kit's
// own dossier library so the bytes match the grader's rebuild exactly.
// Runs with the Node standard library only, no network, and writes the same
// bytes on every run: the copy order is sorted and nothing is timestamped.

import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'app'), join(outDir, 'app'), { recursive: true });
cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

const appFiles = readdirSync(join(outDir, 'app'), { recursive: true }).length;
const shotFiles = readdirSync(join(outDir, 'screenshots')).length;
console.log(`Japan in Numbers handed in: ${appFiles} app files, ${shotFiles} screenshots, dossier ${dossier.length} bytes -> ${outDir}`);
