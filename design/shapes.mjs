// Shapes for design/icons.mjs, on a 128 x 128 grid.
export const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}z`;
export const ci = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0z`;
const n = (v) => +v.toFixed(2);
/** A polygon with round corners. */
export const poly = (pts, r) => pts.map((p, i) => {
  const near = (q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(r / d, 0.5); return `${n(p[0] + (q[0] - p[0]) * k)} ${n(p[1] + (q[1] - p[1]) * k)}`; };
  return `${i ? 'L' : 'M'}${near(pts.at(i - 1))}Q${p[0]} ${p[1]} ${near(pts[(i + 1) % pts.length])}`;
}).join('') + 'z';
export const star4 = (x, y, r) => { const k = r * 0.2; return `M${x} ${y - r}Q${n(x + k)} ${n(y - k)} ${x + r} ${y}Q${n(x + k)} ${n(y + k)} ${x} ${y + r}Q${n(x - k)} ${n(y + k)} ${x - r} ${y}Q${n(x - k)} ${n(y - k)} ${x} ${y - r}z`; };
export const star5 = (x, y, r) => poly(Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.5 : r; return [n(x + q * Math.cos(a)), n(y + q * Math.sin(a))]; }), r * 0.14);
/** The Flisk bolt, h high, centred on x, y. */
export const bolt = (x, y, h) => { const k = h / 96; return poly([[8, -48], [-26, 6], [-4, 6], [-10, 48], [28, -10], [4, -10]].map(([a, b]) => [n(x + a * k), n(y + b * k)]), 5 * k); };
/** Filled with a colour of the palette (design/icons.mjs COLORS), or a line, or a dot. INK is the colour of a detail on the glass. */
export const f = (d, c, t = '') => `<path d="${d}" fill="url(#${c})"${t ? ` transform="${t}"` : ''}/>`;
export const s = (d, w, c = 'INK') => `<path d="${d}" fill="none" stroke="${/^(INK|#)/.test(c) ? c : `url(#${c})`}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const dot = (x, y, r, c = 'INK') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${/^(INK|#)/.test(c) ? c : `url(#${c})`}"/>`;
const PETALS = ['#ffc53d', '#ff9a3d', '#ff6b5f', '#ff5f8f', '#f35bd0', '#b45cff', '#7a63ff', '#4b7dff', '#2fb4ff', '#25d9d0', '#3bdc87', '#a6e04a'];
/** The colour wheel of Flisk Browser and Flisk Control. */
export const wheel = () => PETALS.map((c, i) => `<path d="M62 44c-9 -7 -9 -22 7 -32c7 11 5 25 -7 32z" fill="${c}" transform="rotate(${i * 30} 64 64)"/>`).join('');
