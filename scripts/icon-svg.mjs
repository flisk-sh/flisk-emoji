// Draws one icon of design/icons.mjs as SVG text. mode: 'light' (white tile), 'dark' (black tile), 'small' (no tile, for 32 px and less),
// 'mac' (light, with the tile shape of a macOS app icon), 'touch' (light, a full square: iOS cuts the corners itself).
import { COLORS } from '../design/icons.mjs';
import { rr } from '../design/shapes.mjs';
import names from '../design/names.json' with { type: 'json' };

const SOFT = 'M64 0C117 0 128 11 128 64S117 128 64 128S0 117 0 64S11 0 64 0z';
const TILES = { mac: rr(0, 0, 128, 128, 28.75), touch: 'M0 0h128v128H0z' };
const LOOK = {
  light: { bg: ['#ffffff', '#eceff6'], tint: 0.5, shine: [0.5, 0.12], rim: [1, 0.5, 0.9], shadow: 0.3 },
  dark: { bg: ['#2a2b35', '#101118'], tint: 0.34, shine: [0.34, 0.1], rim: [0.85, 0.15, 0.45], shadow: 0.45 },
  small: { bg: ['#ffffff', '#ffffff'], tint: 0.62, shine: [0.4, 0.05], rim: [0.9, 0.5, 0.8], shadow: 0 },
};
const line = (id, x1, y1, x2, y2, stops) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;

export function iconSvg(name, [color, back, glass, ink], mode = 'light') {
  const look = LOOK[mode] ?? LOOK.light, TILE = TILES[mode] ?? SOFT, dark = mode === 'dark', small = mode === 'small', deep = COLORS[color][1];
  const detail = ink.replaceAll('INK', dark ? '#ffffff' : deep);
  const used = Object.keys(COLORS).filter((c) => c === color || (back + detail).includes(`url(#${c})`));
  const white = (a) => ['#ffffff', a];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${names[name]}" viewBox="${small ? '8 8 112 112' : '0 0 128 128'}"><defs>${used.map((c) => line(c, 24, 20, 104, 108, [[0, COLORS[c][0]], [1, COLORS[c][1]]])).join('')}`
    + `${line('bg', 0, 0, 0, 128, [[0, look.bg[0]], [1, look.bg[1]]])}${line('shine', 20, 30, 100, 110, [[0, ...white(look.shine[0])], [1, ...white(look.shine[1])]])}${line('rim', 20, 30, 100, 110, [[0, ...white(look.rim[0])], [0.5, ...white(look.rim[1])], [1, ...white(look.rim[2])]])}`
    + `<filter id="frost" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${small ? 5 : 7}"/></filter>${small ? '' : '<filter id="shadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>'}<clipPath id="glass"><path d="${glass}"/></clipPath>${small ? '' : `<clipPath id="tile"><path d="${TILE}"/></clipPath>`}</defs>`
    + `${small ? '<g>' : `<path d="${TILE}" fill="url(#bg)"/><g clip-path="url(#tile)">`}${back}`
    + (small ? '' : `<path d="${glass}" fill="${dark ? '#000000' : deep}" opacity="${look.shadow}" filter="url(#shadow)" transform="translate(0 6)"/>`)
    + `<g clip-path="url(#glass)"><path d="M0 0h128v128H0z" fill="url(#bg)"/><path d="${glass}" fill="url(#${color})" opacity="${look.tint}"/><g filter="url(#frost)">${back}</g><path d="${glass}" fill="url(#shine)"/><path d="${glass}" fill="none" stroke="url(#rim)" stroke-width="3.6"/></g>${detail}</g></svg>\n`;
  // ids carry the icon's name, so two icons pasted into one page do not mix their colours
  return svg.replaceAll(/ id="([a-z]+)"/g, ` id="${name}-$1"`).replaceAll(/url\(#([a-z]+)\)/g, `url(#${name}-$1)`);
}
