#!/usr/bin/env node
// Copies a repository's icons into a checkout of it, as GEL does by pull request (docs/adr/0003). For the first time, or to try an icon.
//   node scripts/deliver.mjs <repository> <its folder>
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const [repo, folder] = process.argv.slice(2);
const files = JSON.parse(readFileSync(join(root, 'out/deliver.json'), 'utf8'))[repo];
if (!files || !folder) { console.error('usage: node scripts/deliver.mjs <repository in consumers.json> <its folder>'); process.exit(1); }
for (const [to, { from }] of Object.entries(files)) { mkdirSync(dirname(join(folder, to)), { recursive: true }); copyFileSync(join(root, from), join(folder, to)); }
console.log(`${Object.keys(files).length} files copied to ${folder}`);
