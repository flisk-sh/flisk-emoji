// Every Flisk icon. One entry: name: [colour, back, glass, ink].
//   back:  solid coloured shapes behind the glass
//   glass: one path. It becomes frosted glass, and shows the back softly through it
//   ink:   a small detail on the glass ('' for none)
// After a change run `node scripts/build-icons.mjs`. The rules are in docs/adr/0002-one-icon-style.md.
import { rr, ci, poly, star4, star5, bolt, f, s, dot, wheel } from './shapes.mjs';

export const COLORS = { sun: ['#ffc53d', '#ff5a5f'], rose: ['#ff6fa5', '#b04bff'], violet: ['#a77bff', '#4b5dff'], blue: ['#45c8ff', '#2f62ff'], teal: ['#35e6c1', '#1692ff'], green: ['#8eea4d', '#0fb58a'] };

const quote = (x, y) => `M${x} ${y + 22}c0 -20 10 -32 26 -36c3 -1 5 2 3 5c-5 5 -8 9 -8 14h4a14 14 0 0 1 14 14v8a14 14 0 0 1 -14 14h-11a14 14 0 0 1 -14 -14z`;
const layer = (y) => poly([[64, y - 23], [110, y], [64, y + 23], [18, y]], 9);
const tray = 'M24 66h16c3 0 4 2 5 5c2 6 6 9 19 9s17 -3 19 -9c1 -3 2 -5 5 -5h16c4 0 6 2 6 6v20c0 8 -6 14 -14 14H32c-8 0 -14 -6 -14 -14V72c0 -4 2 -6 6 -6z';
const shield = 'M62 18l34 12c3 1 4 3 4 6v24c0 24 -16 38 -38 47c-22 -9 -38 -23 -38 -47V36c0 -3 1 -5 4 -6z';
const bubble = 'M40 36h38a22 22 0 0 1 22 22v16a22 22 0 0 1 -22 22h-20l-15 11c-2 1.500 -4 .500 -4 -2v-10a22 22 0 0 1 -21 -21v-16a22 22 0 0 1 22 -22z';
const check = s('M68 81l9 9l16 -19', 7);
const play = (x, y, k) => poly([[x - 0.55 * k, y - k], [x + k, y], [x - 0.55 * k, y + k]], k * 0.25);
const question = (x, y) => s(`M${x - 11} ${y - 12}c0 -7 5 -11 11 -11s11 5 11 11c0 7 -11 8 -11 15`, 6.5) + dot(x, y + 15, 4.4);

export const apps = {
  bot: ['teal', s('M64 24v20', 7, 'teal') + dot(64, 21, 8, 'sun') + f(rr(12, 58, 24, 30, 11), 'blue') + f(rr(92, 58, 24, 30, 11), 'blue'), rr(25, 38, 78, 64, 23), dot(49, 65, 6.5) + dot(79, 65, 6.5) + s('M53 83c7 5 15 5 22 0', 5.5)],
  'back-to-green': ['green', s('M96 34a42 42 0 1 0 10 34', 12, 'rose') + f(poly([[104, 14], [106, 46], [76, 38]], 5), 'rose'), ci(64, 64, 29), s('M50 65l10 10l18 -21', 7.5)],
  browser: ['blue', f(ci(84, 44, 26), 'teal'), rr(18, 38, 82, 66, 17), s('M20 60h78', 4) + dot(33, 49.5, 3.4) + dot(45, 49.5, 3.4)],
  'build-me-an-app': ['green', f(bolt(54, 60, 88), 'green'), ci(84, 82, 25), s('M84 71v22M73 82h22', 6.5)],
  business: ['teal', dot(18, 42, 9, 'rose') + dot(64, 24, 10, 'rose') + dot(110, 42, 9, 'rose') + f(ci(64, 66, 27), 'teal'), poly([[17, 42], [43, 62], [64, 26], [85, 62], [111, 42], [100, 102], [28, 102]], 8), s('M46 88h36', 6)],
  cfworker2browser: ['sun', f('M36 80a21 21 0 0 1 2 -42a29 29 0 0 1 55 4a19 19 0 0 1 1 38z', 'sun'), rr(38, 56, 68, 50, 15), s('M61 72l-9 9l9 9M83 72l9 9l-9 9', 6)],
  chat: ['rose', f(rr(46, 24, 58, 48, 22), 'rose'), 'M44 46h26a22 22 0 0 1 22 22v4a22 22 0 0 1 -22 22h-20l-15 11c-2 1.500 -4 .500 -4 -2v-12a22 22 0 0 1 -9 -19v-4a22 22 0 0 1 22 -22z', dot(42, 70, 4.6) + dot(57, 70, 4.6) + dot(72, 70, 4.6)],
  cilytics: ['green', f(ci(80, 46, 28), 'green'), rr(18, 40, 82, 62, 18), s('M34 84l16 -17l12 10l22 -24', 7)],
  citable: ['violet', f(quote(66, 36), 'rose'), quote(24, 46), ''],
  code: ['violet', s('M80 36l26 28l-26 28', 15, 'rose') + s('M74 26L54 102', 10, 'violet'), poly([[49, 28], [63, 42], [43, 64], [63, 86], [49, 100], [14, 64]], 7), ''],
  'command-comparer': ['blue', f(rr(58, 22, 48, 64, 15), 'blue'), rr(22, 40, 52, 66, 15), s('M35 60l9 9l-9 9M51 87h10', 5.5)],
  'compass-flisk': ['rose', f(ci(64, 64, 46), 'violet'), poly([[96, 32], [76, 76], [32, 96], [52, 52]], 6), dot(64, 64, 5.5)],
  connectors: ['violet', s('M47 22v28M81 22v28', 12, 'sun') + s('M64 88v22', 10, 'violet'), 'M31 42h66c3 0 5 2 5 5v11c0 21 -16 38 -38 38s-38 -17 -38 -38v-11c0 -3 2 -5 5 -5z', ''],
  control: ['violet', wheel(), ci(64, 64, 32), f(poly([[50, 45], [87, 62], [70, 69], [62, 86]], 5), 'violet')],
  'devex-roadmap': ['teal', s('M36 92c56 0 4 -58 60 -58', 10, 'teal') + dot(96, 34, 15, 'sun'), ci(38, 88, 24), dot(38, 88, 7.5)],
  'eol-check': ['teal', s('M42 14v18M80 14v18', 9, 'violet') + f(rr(18, 24, 86, 76, 17), 'teal') + s('M36 50h50', 6, '#fff'), ci(84, 82, 28), s('M84 66v17l11 7', 7)],
  fleet: ['green', f(rr(50, 20, 56, 24, 12), 'green') + f(rr(22, 84, 56, 24, 12), 'teal'), rr(18, 46, 92, 36, 15), dot(36, 64, 5.5) + s('M54 64h38', 6)],
  // the bolt in the same two tiles as Flisk CLI: flisk.si and flisk.sh are the two front doors
  flisk: ['green', f(rr(42, 24, 62, 54, 16), 'green'), rr(22, 42, 72, 60, 17), `<path d="${bolt(57, 72, 48)}" fill="INK"/>`],
  'flisk-ads': ['violet', f(rr(46, 20, 62, 50, 15), 'violet'), rr(20, 44, 72, 60, 17), s('M36 66h36M64 57l9 9l-9 9M76 86H40M48 77l-9 9l9 9', 5.5)],
  'flisk-agents': ['violet', f(rr(50, 22, 56, 48, 17), 'rose') + dot(68, 40, 4.5, '#fff') + dot(88, 40, 4.5, '#fff'), rr(20, 44, 66, 58, 20), dot(42, 69, 5.6) + dot(64, 69, 5.6) + s('M46 85h14', 5.5)],
  'flisk-analytics': ['teal', f(rr(76, 22, 28, 82, 12), 'teal') + f(rr(24, 66, 34, 38, 12), 'violet'), rr(47, 44, 38, 60, 14), ''],
  'flisk-browser': ['blue', wheel(), ci(64, 64, 32), f(bolt(64, 64, 38), 'green')],
  'flisk-cli': ['green', f(rr(42, 24, 62, 54, 16), 'green'), rr(22, 42, 72, 60, 17), s('M38 60l12 11l-12 11M57 83h16', 6.5)],
  'flisk-export': ['blue', s('M64 74V24M42 44l22 -22l22 22', 13, 'sun'), tray, ''],
  'flisk-import': ['green', s('M64 20v52M42 52l22 22l22 -22', 13, 'blue'), tray, ''],
  'flisk-inference': ['rose', f(star4(56, 56, 46), 'rose'), ci(84, 84, 25), f(bolt(84, 84, 32), 'rose')],
  'flisk-mcp': ['teal', s('M30 36L64 62L98 36M64 62v40', 8, 'teal') + dot(30, 35, 14, 'violet') + dot(98, 35, 14, 'blue') + dot(64, 101, 14, 'sun'), ci(64, 62, 26), dot(64, 62, 8)],
  'flisk-model': ['blue', f(poly([[64, 16], [106, 38], [64, 60], [22, 38]], 7), 'blue') + f(poly([[106, 46], [106, 88], [68, 110], [68, 67]], 7), 'violet'), poly([[20, 44], [64, 67], [64, 112], [20, 89]], 7), ''],
  'flisk-sandbox': ['blue', dot(40, 44, 17, 'rose') + f(rr(58, 22, 30, 40, 8), 'sun') + f(poly([[92, 34], [112, 66], [74, 66]], 6), 'green'), rr(16, 56, 96, 48, 17), s('M42 80h44', 6)],
  'flisk-tools': ['violet', f(rr(20, 20, 40, 40, 13), 'sun') + f(rr(68, 20, 40, 40, 13), 'rose') + f(rr(20, 68, 40, 40, 13), 'teal'), rr(56, 56, 54, 54, 17), dot(83, 83, 8)],
  'flisk-wolf': ['violet', dot(94, 36, 21, 'sun'), poly([[20, 26], [46, 44], [80, 44], [106, 26], [101, 72], [63, 108], [25, 72]], 8), s('M44 65l10 6M82 65l-10 6', 6) + dot(63, 94, 4.6)],
  fliskos: ['green', s('M42 32a40 40 0 1 0 44 0', 13, 'green'), bolt(64, 62, 96), ''],
  founder: ['sun', dot(18, 42, 9, 'rose') + dot(64, 24, 10, 'rose') + dot(110, 42, 9, 'rose') + f(ci(64, 66, 27), 'sun'), poly([[17, 42], [43, 62], [64, 26], [85, 62], [111, 42], [100, 102], [28, 102]], 8), s('M46 88h36', 6)],
  games: ['violet', f(ci(64, 46, 27), 'green'), 'M44 52h40c15 0 21 12 23 28c2 17 -14 22 -23 9l-4 -6H48l-4 6c-9 13 -25 8 -23 -9c2 -16 8 -28 23 -28z', s('M45 62v13M38.500 68.500h13', 5.5) + dot(79, 65, 4.2) + dot(88, 73, 4.2)],
  gardener: ['sun', s('M64 46v32', 8, 'green') + f('M64 60c0 -23 -15 -34 -40 -34c0 23 15 34 40 34z', 'green') + f('M64 50c0 -19 13 -30 36 -30c0 21 -13 30 -36 30z', 'teal'), 'M30 66h68c4 0 6 3 5 7l-6 26c-1 5 -4 7 -9 7H40c-5 0 -8 -2 -9 -7l-6 -26c-1 -4 1 -7 5 -7z', ''],
  gel: ['green', f(shield, 'green'), ci(80, 80, 28), check],
  'golden-layers': ['sun', f(layer(86), 'rose') + f(layer(65), 'sun'), layer(43), ''],
  grow: ['green', s('M22 86L50 56L68 72L102 32M78 30h26v26', 12, 'green'), rr(18, 62, 92, 44, 17), ''],
  helpdock: ['teal', s('M28 66v-4a36 36 0 0 1 72 0v4', 9, 'teal') + f(rr(14, 60, 24, 38, 11), 'blue') + f(rr(90, 60, 24, 38, 11), 'blue'), rr(30, 46, 68, 56, 20), s('M50 74c7 8 21 8 28 0', 6.5)],
  host: ['blue', f(rr(26, 18, 76, 32, 12), 'blue') + dot(42, 33, 4.5, '#fff') + f(rr(26, 78, 76, 32, 12), 'violet') + dot(42, 95, 4.5, '#fff'), rr(18, 46, 92, 36, 14), dot(38, 64, 5) + s('M56 64h36', 6)],
  jobs: ['violet', s('M46 44v-8c0 -7 4 -11 11 -11h14c7 0 11 4 11 11v8', 10, 'sun') + f(rr(24, 40, 80, 34, 13), 'violet'), rr(18, 56, 92, 48, 16), s('M55 73h18', 7.5)],
  'learn-ai': ['violet', f('M34 58v26c0 9 13 17 30 17s30 -8 30 -17V58z', 'violet') + s('M104 52v27', 6, 'sun') + dot(104, 84, 6.5, 'sun'), 'M59 25c3 -1.500 7 -1.500 10 0l40 19c5 2.500 5 8 0 10.500L69 74c-3 1.500 -7 1.500 -10 0L19 54.500c-5 -2.500 -5 -8 0 -10.500z', ''],
  library: ['sun', f(rr(60, 24, 32, 78, 9), 'sun', 'rotate(9 76 63)') + f(rr(48, 24, 30, 78, 9), 'rose'), rr(24, 34, 42, 68, 11), s('M36 52h18M36 64h11', 5.5)],
  'link-preview': ['rose', f(rr(18, 20, 92, 70, 17), 'rose') + dot(42, 40, 8, '#fff'), rr(28, 58, 72, 48, 16), s('M58 92h-6a10 10 0 0 1 0 -20h6M70 72h6a10 10 0 0 1 0 20h-6M56 82h16', 6)],
  'live-preview': ['teal', f(ci(88, 40, 22), 'green'), 'M12 66c12 -23 30 -35 52 -35s40 12 52 35c-12 23 -30 35 -52 35s-40 -12 -52 -35z', dot(64, 66, 17, 'blue') + dot(70, 59, 5, '#fff')],
  login: ['violet', s('M18 64h50M48 42l22 22l-22 22', 13, 'green'), rr(54, 20, 54, 88, 16), dot(95, 66, 5)],
  'mail-score': ['violet', f(rr(16, 26, 86, 60, 15), 'violet') + s('M32 43l20 15c4 3 9 3 13 0l20 -15', 6, '#fff'), ci(84, 80, 28), s('M71 81l9 9l17 -19', 7)],
  maps: ['sun', f('M64 18c19 0 32 14 32 31c0 20 -20 32 -32 49c-12 -17 -32 -29 -32 -49c0 -17 13 -31 32 -31z', 'sun') + dot(64, 48, 11, '#fff'), 'M34 68h60c5 0 8 2 10 7l7 20c2 7 -2 12 -9 12H26c-7 0 -11 -5 -9 -12l7 -20c2 -5 5 -7 10 -7z', ''],
  'personal-demos': ['rose', f(ci(60, 64, 46), 'rose'), poly([[46, 30], [110, 65], [46, 100]], 11), ''],
  'pin-check': ['rose', f(rr(38, 14, 52, 20, 9), 'rose') + f(poly([[50, 28], [78, 28], [86, 66], [42, 66]], 5), 'rose') + s('M64 78v32', 9, 'violet'), rr(24, 54, 80, 30, 15), ''],
  platform: ['teal', s('M54 64L92 34M54 64h44M54 64L92 94', 7, 'teal') + dot(93, 33, 13, 'teal') + dot(100, 64, 11, 'blue') + dot(93, 95, 13, 'violet'), ci(47, 64, 29), dot(47, 64, 8.5)],
  'put-my-page-online': ['blue', f(rr(24, 18, 62, 82, 15), 'blue') + s('M40 40h30M40 55h18', 6, '#fff'), ci(82, 80, 28), s('M82 94V67M70.500 78l11.500 -11.500l11.500 11.500', 7)],
  ranker: ['sun', f(star5(64, 28, 17), 'sun') + f(rr(14, 68, 40, 38, 10), 'rose') + f(rr(74, 78, 40, 28, 10), 'violet'), rr(42, 48, 44, 58, 13), s('M58 68l7 -6v24', 6.5)],
  'readme-checker': ['green', f(rr(24, 18, 62, 82, 15), 'violet') + s('M40 40h30M40 55h18', 6, '#fff'), ci(82, 80, 28), s('M70 81l9 9l16 -19', 7)],
  'readme-diagram': ['violet', s('M64 44v20M36 84v-10c0 -6 4 -10 10 -10h36c6 0 10 4 10 10v10', 7, 'violet') + f(rr(44, 18, 40, 34, 11), 'violet') + f(rr(72, 74, 42, 34, 11), 'rose'), rr(12, 70, 50, 40, 13), s('M27 90h20', 6)],
  'real-package': ['sun', f(poly([[32, 22], [84, 22], [98, 50], [18, 50]], 9), 'rose') + f(rr(18, 42, 80, 58, 14), 'sun'), ci(84, 80, 28), s('M71 81l9 9l17 -19', 7)],
  'run-my-agents': ['blue', f(rr(20, 20, 70, 66, 21), 'blue') + dot(42, 48, 5.5, '#fff') + dot(66, 48, 5.5, '#fff'), ci(82, 80, 28), f(play(80, 80, 15), 'blue')],
  search: ['blue', f(ci(74, 42, 20), 'teal') + s('M80 80L99 99', 17, 'blue'), ci(54, 56, 33), ''],
  ship: ['blue', f('M68 20c22 13 32 34 32 58H68z', 'blue') + f('M59 38v40H31c2 -17 11 -31 28 -40z', 'teal'), 'M24 68h80c4 0 6 3 5 7c-4 18 -16 31 -31 31H50C35 106 23 93 19 75c-1 -4 1 -7 5 -7z', ''],
  studio: ['sun', f(ci(82, 42, 18), 'sun') + f('M48 104L78 60c3 -4.500 8 -4.500 11 0l20 31c4 6 1 13 -6 13z', 'rose'), 'M25 104c-7 0 -10 -7 -6 -13L45 47c3 -5 9 -5 12 0l28 44c4 6 1 13 -6 13z', ''],
  traces: ['rose', f(ci(88, 40, 22), 'sun'), rr(14, 40, 92, 62, 18), s('M28 73h13l9 -17l14 32l9 -15h18', 6.5)],
  // a flame: what is hot right now
  trends: ['rose', f('M68 12c4 20 36 32 36 64a40 40 0 0 1 -80 0c0 -15 7 -27 16 -36c2 9 6 14 12 17c-2 -18 3 -33 16 -45z', 'sun'), 'M65 54c3 13 23 18 23 37a24 24 0 0 1 -48 0c0 -17 19 -21 25 -37z', ''],
  translate: ['violet', f(rr(22, 22, 54, 54, 17), 'violet') + s('M36 38h26M49 32v6M57 38c-2 11 -9 18 -20 22M42 46c3 6 8 10 15 13', 5, '#fff'), rr(52, 52, 54, 54, 17), s('M67 92l12 -27l12 27M71.500 83h15', 6)],
  videos: ['rose', f(ci(80, 46, 26), 'sun'), rr(20, 40, 76, 60, 19), f(play(56, 70, 16), 'rose')],
  voto: ['sun', f(rr(38, 14, 52, 62, 11), 'rose') + s('M52 34l9 9l16 -18', 7, '#fff'), rr(16, 56, 96, 50, 16), s('M46 72h36', 7)],
  websites: ['blue', f(rr(40, 20, 68, 56, 15), 'violet') + dot(56, 32, 3.6, '#fff') + dot(68, 32, 3.6, '#fff'), rr(18, 42, 76, 62, 16), s('M34 62h30M34 78h44', 6.5)],
};

export const kinds = {
  answer: ['violet', f(ci(86, 40, 24), 'sun'), bubble, question(59, 68)],
  app: ['green', f(rr(68, 20, 40, 40, 13), 'green') + f(rr(20, 68, 40, 40, 13), 'blue') + f(rr(68, 68, 40, 40, 13), 'teal'), rr(18, 18, 54, 54, 17), dot(45, 45, 8)],
  awesome: ['sun', f(ci(88, 42, 25), 'rose'), star5(58, 68, 48), ''],
  'check-page': ['teal', f(rr(22, 18, 62, 82, 15), 'blue') + s('M38 38h30', 6, '#fff') + s('M90 90l16 16', 13, 'teal'), ci(74, 74, 25), ''],
  checks: ['green', f(rr(42, 16, 44, 32, 12), 'green'), rr(22, 30, 84, 78, 20), s('M44 70l14 14l27 -31', 9)],
  containers: ['blue', f(rr(20, 24, 40, 34, 10), 'violet') + f(rr(68, 24, 40, 34, 10), 'teal'), rr(16, 50, 96, 54, 16), s('M40 66v22M64 66v22M88 66v22', 7)],
  doc: ['blue', f(rr(46, 16, 58, 78, 14), 'blue'), rr(22, 32, 60, 78, 14), s('M37 54h30M37 70h30M37 86h16', 6)],
  download: ['teal', s('M64 20v52M40 52l24 24l24 -24', 14, 'teal'), rr(18, 72, 92, 34, 17), dot(90, 89, 5.5)],
  edge: ['sun', f(ci(64, 64, 34), 'sun') + dot(24, 34, 10, 'rose') + dot(106, 46, 10, 'violet') + dot(46, 110, 9, 'blue'), ci(64, 64, 25), s('M40 64h48M64 40c-14 14 -14 34 0 48c14 -14 14 -34 0 -48', 4.5)],
  emoji: ['sun', f(bolt(90, 40, 60), 'green'), ci(56, 70, 40), dot(43, 62, 5.5) + dot(69, 62, 5.5) + s('M40 80c8 10 24 10 32 0', 6.5)],
  example: ['teal', f(ci(86, 44, 25), 'violet'), rr(16, 40, 88, 62, 18), s('M44 58l-13 13l13 13M76 58l13 13l-13 13M65 54l-10 34', 6)],
  'first-code': ['green', f(star4(94, 34, 24), 'sun'), rr(16, 38, 88, 66, 18), s('M36 58l14 13l-14 13M62 85h22', 7)],
  lab: ['rose', dot(90, 34, 9, 'sun') + dot(102, 54, 6, 'rose') + f('M40 74h48l16 24c4 6 0 12 -7 12H31c-7 0 -11 -6 -7 -12z', 'rose'), 'M50 18h28c4 0 6 2 6 5.500s-2 5.500 -6 5.500v22l28 44c5 8 0 16 -9 16H31c-9 0 -14 -8 -9 -16l28 -44V29c-4 0 -6 -2 -6 -5.500s2 -5.500 6 -5.500z', dot(54, 88, 6) + dot(74, 78, 4.5)],
  'live-reload': ['teal', s('M98 46a40 40 0 0 0 -70 0M30 84a40 40 0 0 0 70 0', 11, 'teal') + f(poly([[108, 24], [106, 56], [78, 48]], 5), 'teal') + f(poly([[20, 106], [22, 74], [50, 82]], 5), 'teal'), ci(64, 65, 25), f(bolt(64, 65, 32), 'sun')],
  package: ['sun', f(poly([[36, 24], [92, 24], [108, 58], [20, 58]], 9), 'sun'), rr(18, 48, 92, 58, 16), s('M50 66h28', 7.5)],
  plugin: ['violet', f(ci(92, 40, 22), 'rose'), 'M32 46h17a14.500 14.500 0 1 1 26 0h17c5 0 8 3 8 8v46c0 5 -3 8 -8 8H32c-5 0 -8 -3 -8 -8V84a13 13 0 1 0 0 -18V54c0 -5 3 -8 8 -8z', ''],
  skills: ['sun', f(star4(94, 34, 24), 'rose') + dot(100, 88, 9, 'violet'), star4(56, 68, 50), ''],
  stack: ['teal', f(layer(42), 'violet') + f(layer(63), 'blue'), layer(85), ''],
  template: ['teal', f(rr(18, 20, 92, 34, 13), 'teal') + f(rr(18, 62, 34, 46, 13), 'violet'), rr(44, 46, 66, 62, 17), s('M60 68h34M60 84h20', 6)],
  video: ['rose', f(rr(18, 22, 92, 66, 18), 'rose') + `<path d="${play(62, 48, 15)}" fill="#fff"/>`, rr(26, 72, 76, 34, 17), s('M44 89h40', 5) + dot(62, 89, 7)],
  website: ['green', f(rr(18, 20, 80, 62, 16), 'green') + dot(34, 34, 4, '#fff') + dot(47, 34, 4, '#fff'), rr(38, 48, 72, 58, 16), s('M54 68h40M54 85h24', 6.5)],
};

export const site = {
  benchmarks: ['teal', s('M64 20v20', 13, 'sun') + s('M96 38l6 -6', 11, 'sun') + s('M52 17h24', 9, 'sun'), ci(64, 70, 41), s('M64 70l15 -17', 7.5) + dot(64, 70, 6.5)],
  'claims-and-benchmarks': ['blue', f(rr(22, 18, 64, 84, 15), 'blue') + s('M40 38h28', 6, '#fff'), rr(44, 50, 66, 58, 17), s('M60 92V80M77 92V66M94 92V74', 8)],
  compare: ['sun', s('M64 22v80M42 106h44M28 40h72', 9, 'sun'), 'M10 68c0 -3 2 -5 5 -5h36c3 0 5 2 5 5c0 14 -10 24 -23 24s-23 -10 -23 -24zM72 68c0 -3 2 -5 5 -5h36c3 0 5 2 5 5c0 14 -10 24 -23 24s-23 -10 -23 -24z', ''],
  'cut-the-cost-of-waiting': ['rose', s('M32 20h64M32 108h64', 12, 'rose'), poly([[34, 22], [94, 22], [72, 64], [94, 106], [34, 106], [56, 64]], 8), f(poly([[64, 72], [82, 98], [46, 98]], 6), 'sun')],
  docs: ['blue', f('M14 36c18 -7 36 -5 50 6v66c-14 -11 -32 -13 -50 -6z', 'blue'), 'M64 42c14 -11 32 -13 46 -8c3 1 4 3 4 6v56c0 5 -3 7 -8 6c-14 -4 -30 -3 -42 6z', s('M79 58c7 -4 14 -5 21 -4M79 75c7 -4 14 -5 21 -4', 5.5)],
  'does-flisk-fit': ['green', f(ci(92, 40, 24), 'teal'), rr(18, 24, 76, 84, 17), s('M33 48l6 6l10 -12M33 78l6 6l10 -12M62 50h17M62 80h17', 6)],
  'enterprise-license': ['blue', f(rr(16, 22, 88, 66, 15), 'blue') + s('M34 42h44M34 58h22', 6, '#fff') + s('M76 92v18l10 -6l10 6V92', 8, 'sun'), ci(86, 80, 24), f(star5(86, 80, 14), 'sun')],
  faq: ['rose', f(ci(86, 40, 24), 'violet'), bubble, question(59, 68)],
  'field-notes': ['sun', f(rr(40, 18, 66, 86, 14), 'sun'), rr(24, 28, 62, 82, 14), s('M18 48h14M18 69h14M18 90h14', 6) + s('M46 54h26M46 70h18', 6)],
  'flisk-with-helm': ['blue', s(ci(64, 64, 36), 10, 'blue') + s('M64 12v104M12 64h104M27 27l74 74M101 27l-74 74', 9, 'teal'), ci(64, 64, 26), dot(64, 64, 7.5)],
  'migrate-to-flisk': ['violet', f(rr(12, 40, 44, 48, 14), 'rose') + s('M46 64h40M70 46l18 18l-18 18', 11, 'violet'), rr(66, 24, 48, 80, 16), ''],
  'mit-license': ['blue', f(ci(94, 38, 22), 'violet'), ci(58, 68, 44), s('M73 53a21 21 0 1 0 0 30', 9)],
  'no-lock-in': ['green', s('M42 60V42a21 21 0 0 1 41 -7', 13, 'green'), rr(24, 52, 80, 56, 18), dot(64, 76, 7) + s('M64 78v13', 6.5)],
  quickstart: ['violet', f('M44 58L22 80c-2 2 -3 4 -3 7v16l28 -15z', 'rose') + f('M84 58l22 22c2 2 3 4 3 7v16l-28 -15z', 'rose') + f('M50 84h28c-1 13 -5 21 -14 30c-9 -9 -13 -17 -14 -30z', 'sun'), 'M60 14c2 -2 6 -2 8 0c19 17 26 40 21 70c-1 4 -3 6 -7 6H46c-4 0 -6 -2 -7 -6c-5 -30 2 -53 21 -70z', dot(64, 50, 9)],
  'security-contact': ['rose', f(shield, 'rose'), ci(80, 80, 28), s('M80 66v15', 7.5) + dot(80, 94, 4.6)],
  stacks: ['teal', f(ci(92, 36, 22), 'sun'), rr(20, 30, 88, 76, 17), s('M40 50h48M40 68h32M40 86h18', 9)],
  'who-uses-flisk': ['teal', dot(32, 48, 15, 'violet') + f('M10 100c0 -20 8 -32 22 -32s22 12 22 32z', 'violet') + dot(96, 48, 15, 'blue') + f('M74 100c0 -20 8 -32 22 -32s22 12 22 32z', 'blue'), `${ci(64, 42, 20)}M28 100c0 -20 14 -34 36 -34s36 14 36 34c0 5 -3 8 -8 8H36c-5 0 -8 -3 -8 -8z`, ''],
  'why-flisk': ['sun', f(rr(46, 84, 36, 26, 10), 'violet') + dot(98, 30, 11, 'rose'), 'M64 12a38 38 0 0 1 22 69c-4 3 -5 6 -6 10c0 2 -2 3 -4 3H52c-2 0 -4 -1 -4 -3c-1 -4 -2 -7 -6 -10a38 38 0 0 1 22 -69z', f(bolt(64, 50, 40), 'sun')],
};

export const examples = {
  'flisk-auth-queue-email-example': ['blue', f(ci(90, 44, 24), 'green'), rr(14, 38, 92, 66, 17), s('M30 56l25 20c3 2 7 2 10 0l25 -20', 6.5)],
  'flisk-ecommerce-example': ['rose', s('M44 54V40a20 20 0 0 1 40 0v14', 10, 'sun') + f(ci(64, 56, 24), 'rose'), 'M32 46h64c5 0 8 3 8 7l5 44c1 7 -4 12 -11 12H30c-7 0 -12 -5 -11 -12l5 -44c0 -4 3 -7 8 -7z', s('M46 66c4 14 32 14 36 0', 6.5)],
  'flisk-erp-system': ['violet', [[30, 30, 'blue'], [98, 30, 'teal'], [30, 98, 'rose'], [98, 98, 'sun']].map(([x, y, c]) => s(`M${x} ${y}L64 64`, 8, 'violet') + f(rr(x - 16, y - 16, 32, 32, 10), c)).join(''), rr(40, 40, 48, 48, 15), dot(64, 64, 8)],
  'flisk-example': ['sun', f('M66 12c4 20 34 32 34 62c0 22 -16 38 -36 38s-36 -16 -36 -37c0 -14 7 -22 14 -30c2 8 5 12 10 13c-2 -18 2 -34 14 -46z', 'sun'), 'M66 58c3 12 19 18 19 34c0 13 -9 22 -21 22s-21 -9 -21 -22c0 -14 17 -18 23 -34z', ''],
  'flisk-restaurant-example': ['teal', s('M22 22v20c0 7 4 11 9 11s9 -4 9 -11V22M31 22v84', 7, 'sun') + s('M104 106V22c-12 8 -14 28 -12 44h12', 8, 'rose'), ci(65, 68, 33), s(ci(65, 68, 16), 5.5)],
  'flisk-saas-starter': ['violet', f(rr(40, 20, 68, 60, 16), 'violet'), rr(16, 38, 82, 68, 17), s('M36 88V76M54 88V62M72 88V70', 8)],
  'flisk-user-management': ['rose', dot(50, 38, 21, 'rose') + f('M14 104c0 -24 14 -40 36 -40s36 16 36 40z', 'rose'), ci(82, 78, 27), dot(82, 73, 6.5) + s('M82 78v14', 6)],
};

export const FOLDERS = { apps, kinds, site, examples };
