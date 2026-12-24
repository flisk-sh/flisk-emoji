#!/usr/bin/env node
// Builds every file of every icon from the drawings in design/icons.mjs. Needs rsvg-convert (brew install librsvg).
//   node scripts/build-icons.mjs            write everything
//   node scripts/build-icons.mjs --check    write nothing, fail when a file is missing or old (no rsvg-convert needed)
// <folder>/<name>.svg on a white tile, <folder>/dark/<name>.svg on a black tile, <folder>/small/<name>.svg without a tile,
// <folder>/png/<name>-{512,128,64,32}.png, and in out/ each other file that consumers.json asks for, with the list GEL delivers from (docs/adr/0003).
import { execFile, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FOLDERS } from '../design/icons.mjs';
import { iconSvg } from './icon-svg.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const check = process.argv.includes('--check');
const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : null);
const put = (f, data) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data); };
const problems = [];

const svgs = {};
for (const [folder, icons] of Object.entries(FOLDERS)) for (const [name, icon] of Object.entries(icons)) {
  svgs[`${folder}/${name}.svg`] = iconSvg(name, icon);
  svgs[`${folder}/dark/${name}.svg`] = iconSvg(name, icon, 'dark');
  svgs[`${folder}/small/${name}.svg`] = iconSvg(name, icon, 'small');
}
for (const folder of Object.keys(FOLDERS)) for (const file of readdirSync(folder).filter((f) => f.endsWith('.svg'))) {
  if (!svgs[`${folder}/${file}`]) problems.push(`${folder}/${file} has no drawing in design/icons.mjs`);
}

// found by its full path, so another program with this name earlier in PATH is never run
const RSVG = ['/usr/local/bin/rsvg-convert', '/opt/homebrew/bin/rsvg-convert', '/usr/bin/rsvg-convert'].find((f) => existsSync(f));
if (!check && !RSVG) { console.error('rsvg-convert is needed: brew install librsvg'); process.exit(1); }
// at most 6 drawings at the same time
let free = 6;
const queue = [];
const turn = async (job) => {
  if (free) free--; else await new Promise((go) => queue.push(go));
  try { return await job(); } finally { if (queue.length) queue.shift()(); else free++; }
};
/** A PNG of an SVG text. pad: the art is this part of the canvas, in the middle. */
const png = (svg, size, pad = 1) => {
  const art = Math.round(size * pad), edge = Math.round((size - art) / 2);
  return turn(() => new Promise((done, fail) => {
    const run = execFile(RSVG, ['--width', art, '--height', art, '--page-width', size, '--page-height', size, '--left', edge, '--top', edge].map(String), { encoding: 'buffer', maxBuffer: 1e8 }, (e, out) => (e ? fail(e) : done(out)));
    run.stdin.end(svg);
  }));
};
const u32 = (n) => { const b = Buffer.alloc(4); b.writeUInt32BE(n); return b; };
/** A macOS .icns: PNGs in a container. The art is 824 of 1024, as Apple asks. */
const icns = async (svg) => {
  const parts = await Promise.all(Object.entries({ icp4: 16, icp5: 32, ic07: 128, ic08: 256, ic09: 512, ic10: 1024, ic11: 32, ic12: 64, ic13: 256, ic14: 512 })
    .map(async ([type, size]) => { const data = await png(svg, size, 824 / 1024); return Buffer.concat([Buffer.from(type), u32(data.length + 8), data]); }));
  const body = Buffer.concat(parts);
  return Buffer.concat([Buffer.from('icns'), u32(body.length + 8), body]);
};
/** A Windows .ico with the PNGs of the given sizes. */
const ico = async (svg, sizes) => {
  const images = await Promise.all(sizes.map((size) => png(svg, size)));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let at = head.length;
  sizes.forEach((size, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size % 256, e); head.writeUInt8(size % 256, e + 1);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); head.writeUInt32LE(images[i].length, e + 8); head.writeUInt32LE(at, e + 12);
    at += images[i].length;
  });
  return Buffer.concat([head, ...images]);
};
/** The icon as code, for a site that has no files, only a Worker. No dependencies, and the same text is valid JavaScript and TypeScript. */
const code = async (name, icon) => {
  const text = { ICON_SVG: iconSvg(name, icon, 'small').trim(), ICON_TILE_SVG: iconSvg(name, icon).trim() };
  const image = { FAVICON_ICO_BASE64: await ico(iconSvg(name, icon, 'small'), [16, 32, 48]), TOUCH_PNG_BASE64: await png(iconSvg(name, icon, 'touch'), 180) };
  return `// Delivered from flisk-sh/flisk-emoji (docs/adr/0003 there). Do not edit: change the drawing there.\n${Object.entries(text).map(([k, v]) => `export const ${k} = ${JSON.stringify(v)};\n`).join('')}${Object.entries(image).map(([k, v]) => `export const ${k} = '${v.toString('base64')}';\n`).join('')}`;
};
const code512 = async (name, icon) => `// Delivered from flisk-sh/flisk-emoji (docs/adr/0003 there). Do not edit: change the drawing there.\nexport const ICON_512_PNG_BASE64 = '${(await png(iconSvg(name, icon), 512)).toString('base64')}';\n`;
/** Every file a website serves for its icon, as one code file, for a site that embeds its files in the code. */
const codeSet = async (name, icon) => {
  const small = iconSvg(name, icon, 'small'), tile = iconSvg(name, icon), touch = iconSvg(name, icon, 'touch');
  const files = [
    ['favicon.ico', 'image/x-icon', await ico(small, [16, 32, 48])], ['icon.svg', 'image/svg+xml', Buffer.from(small)], ['apple-touch-icon.png', 'image/png', await png(touch, 180)],
    ['icon-192.png', 'image/png', await png(tile, 192)], ['icon-512.png', 'image/png', await png(tile, 512)], ['icon-maskable-512.png', 'image/png', await png(touch, 512)],
  ];
  return `// Delivered from flisk-sh/flisk-emoji (docs/adr/0003 there). Do not edit: change the drawing there.\nexport const ICONS: Record<string, { type: string; base64: string }> = {\n${files.map(([f, type, data]) => `\t${JSON.stringify(f)}: {\n\t\ttype: ${JSON.stringify(type)},\n\t\tbase64:\n\t\t\t"${data.toString('base64')}",\n\t},\n`).join('')}};\n`;
};
/** Several icons as code, { name there: SVG }, for a site that puts them into its page next to a label. So they have no name to read out. */
const codeList = (names) => `// Delivered from flisk-sh/flisk-emoji (docs/adr/0003 there). Do not edit: change the drawing there.\nexport const ICON_LIST = ${JSON.stringify(Object.fromEntries(Object.entries(names).map(([as, name]) => [as, iconSvg(name, everyIcon[name], 'small').trim().replace(/ role="img" aria-label="[^"]*"/, '')])), null, 2)};\n`;
// what a consumer may ask for as out/<name>.<kind>
const KINDS = {
  icns: (name, icon) => icns(iconSvg(name, icon, 'mac')),
  'app.ico': (name, icon) => ico(iconSvg(name, icon), [16, 32, 48, 256]),
  'favicon.ico': (name, icon) => ico(iconSvg(name, icon, 'small'), [16, 32, 48]),
  'touch.png': (name, icon) => png(iconSvg(name, icon, 'touch'), 180),
  '16.png': (name, icon) => png(iconSvg(name, icon, 'small'), 16),
  '32.png': (name, icon) => png(iconSvg(name, icon, 'small'), 32),
  '192.png': (name, icon) => png(iconSvg(name, icon), 192),
  'touch.svg': (name, icon) => iconSvg(name, icon, 'touch'), // a full square, for a repository that makes its own sizes
  'icon-set.ts': codeSet,
  'icon.js': code, 'icon.ts': code, 'icon-512.js': code512, 'icon-512.ts': code512,
};
const everyIcon = Object.assign({}, ...Object.values(FOLDERS));
// consumers.json, file by file: { repo: { path there: path here } }
const consumers = {}, lists = {};
for (const [repo, { files = {}, icons, list: codes }] of Object.entries(JSON.parse(readFileSync('consumers.json', 'utf8')))) {
  const list = { ...files };
  if (codes) {
    const unknown = Object.values(codes.names).filter((name) => !everyIcon[name]);
    if (unknown.length) problems.push(`consumers.json: ${repo} asks for ${unknown.join(', ')}, not in design/icons.mjs`);
    else { list[codes.path] = `out/${repo}.icon-list.js`; lists[list[codes.path]] = codeList(codes.names); }
  }
  for (const name of icons?.names ?? []) {
    const folder = Object.keys(FOLDERS).find((f) => FOLDERS[f][name]);
    if (folder) list[`${icons.folder}/${name}.svg`] = `${folder}/${icons.look === 'tile' ? '' : `${icons.look}/`}${name}.svg`;
    else problems.push(`consumers.json: ${repo} asks for the icon ${name}, which is not in design/icons.mjs`);
  }
  consumers[repo] = list;
}
const pngs = Object.keys(svgs).filter((f) => f.split('/').length === 2).flatMap((f) => [512, 128, 64, 32].map((size) => [f, size, f.replace('/', '/png/').replace('.svg', `-${size}.png`)]));
const wanted = new Set();
for (const [repo, files] of Object.entries(consumers)) for (const [to, from] of Object.entries(files)) {
  if (svgs[from] || lists[from] || pngs.some((p) => p[2] === from)) continue;
  const m = /^out\/([a-z0-9-]+)\.(.+)$/.exec(from);
  if (m && everyIcon[m[1]] && KINDS[m[2]]) wanted.add(from);
  else problems.push(`consumers.json: ${repo} ${to} asks for ${from}, which this script does not build`);
}
/** What GEL reads: consumers with the git blob id of each file, so it sees what is old without a download. */
const gitIds = (list) => execFileSync('/usr/bin/git', ['hash-object', '--no-filters', '--stdin-paths'], { input: list.join('\n'), encoding: 'utf8' }).trim().split('\n');
const deliver = () => {
  const list = [...new Set(Object.values(consumers).flatMap((files) => Object.values(files)))], ids = gitIds(list);
  const id = Object.fromEntries(list.map((f, i) => [f, ids[i]]));
  return `${JSON.stringify(Object.fromEntries(Object.entries(consumers).map(([repo, files]) => [repo, Object.fromEntries(Object.entries(files).map(([to, from]) => [to, { from, sha: id[from] }]))])), null, 1)}\n`;
};

/** out/old.json: the git blob id of every icon file that was replaced, and the path that replaced it. GEL finds forgotten copies with it (docs/adr/0004). */
const published = [...Object.keys(svgs), ...pngs.map((p) => p[2])].filter((f) => existsSync(f));
const before = check ? {} : Object.fromEntries(gitIds(published).map((id, i) => [published[i], id]));
const retire = () => {
  const old = JSON.parse(read('out/old.json') ?? '{}'), now = gitIds(published);
  published.forEach((f, i) => { if (before[f] !== now[i]) old[before[f]] = f; });
  for (const id of now) delete old[id]; // a drawing that came back is current
  return `${JSON.stringify(Object.fromEntries(Object.entries(old).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1)}\n`;
};

// The PNG, .icns and .ico files depend on the version of rsvg-convert, so --check compares the drawings they were made from.
const stamp = `${createHash('sha256').update(JSON.stringify(svgs) + [...wanted].sort((a, b) => a.localeCompare(b))).digest('hex')}\n`;
if (check) {
  for (const [f, text] of Object.entries(svgs)) if (read(f) !== text) problems.push(`${f} is missing or old`);
  for (const [f, text] of Object.entries(lists)) if (read(f) !== text) problems.push(`${f} is missing or old`);
  for (const f of [...pngs.map((p) => p[2]), ...wanted]) if (!existsSync(f)) problems.push(`${f} is missing`);
  if (read('design/built.sha256') !== stamp) problems.push('the PNG, .icns and .ico files are older than the drawings');
  if (!problems.length && read('out/deliver.json') !== deliver()) problems.push('out/deliver.json is old');
  for (const [id, f] of Object.entries(JSON.parse(read('out/old.json') ?? '{}'))) if (!existsSync(f)) problems.push(`out/old.json: ${id} points to ${f}, which is gone`);
  if (problems.length) problems.push('run: node scripts/build-icons.mjs');
} else if (!problems.length) {
  for (const [f, text] of Object.entries({ ...svgs, ...lists })) put(f, text);
  await Promise.all([
    ...pngs.map(async ([f, size, to]) => put(to, await png(svgs[f], size))),
    ...[...wanted].map(async (f) => { const [, name, kind] = /^out\/([a-z0-9-]+)\.(.+)$/.exec(f); put(f, await KINDS[kind](name, everyIcon[name])); }),
  ]);
  put('design/built.sha256', stamp);
  put('out/deliver.json', deliver());
  put('out/old.json', retire());
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${Object.keys(everyIcon).length} icons, ${wanted.size} files for other repositories: ${check ? 'all current' : 'built'}`);
