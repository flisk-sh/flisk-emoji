import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COLORS, FOLDERS } from '../design/icons.mjs';
import names from '../design/names.json' with { type: 'json' };
import { iconSvg } from './icon-svg.mjs';

const all = Object.values(FOLDERS).flatMap((icons) => Object.entries(icons));

test('no two folders have an icon with the same name, and each icon has a name to read out', () => {
  assert.equal(new Set(all.map(([name]) => name)).size, all.length);
  assert.deepEqual(all.map(([name]) => name).sort(), Object.keys(names).sort());
});

test('every icon has a palette colour, a solid part and one glass part', () => {
  for (const [name, [color, back, glass, ink]] of all) {
    assert.ok(COLORS[color], name);
    assert.ok(back.includes('<') && /^M[\d.]/.test(glass) && typeof ink === 'string', name);
  }
});

test('every colour, filter and clip an icon uses is defined in it, under its own name', () => {
  for (const [name, icon] of all) for (const mode of ['light', 'dark', 'small', 'mac', 'touch']) {
    const svg = iconSvg(name, icon, mode), ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(id) && id.startsWith(`${name}-`), `${name} ${mode}: ${id}`);
    assert.doesNotMatch(svg, /NaN|undefined|INK/, `${name} ${mode}`);
  }
});

test('the macOS file is an .icns container with every size', () => {
  for (const app of ['fliskos', 'code', 'flisk-browser', 'control']) {
    const file = readFileSync(new URL(`../out/${app}.icns`, import.meta.url));
    assert.equal(file.toString('latin1', 0, 4), 'icns');
    assert.equal(file.readUInt32BE(4), file.length);
    const types = [];
    for (let at = 8; at < file.length; at += file.readUInt32BE(at + 4)) types.push(file.toString('latin1', at, at + 4));
    assert.deepEqual(types, ['icp4', 'icp5', 'ic07', 'ic08', 'ic09', 'ic10', 'ic11', 'ic12', 'ic13', 'ic14']);
  }
});
