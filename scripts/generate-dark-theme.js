/**
 * Generates src/app/dark-theme.css: dark-mode overrides for every colour utility class used in src/.
 *
 * The UI uses hard-coded light colours (bg-white, text-[#21262D], border-slate-200, ...). Instead of
 * adding a dark: variant to thousands of classes, this script scans the source, keeps each colour's
 * hue and flips its lightness for dark surfaces, and emits rules scoped to `html.dark`.
 *
 * Re-run after adding new colour classes:  node scripts/generate-dark-theme.js
 */
const fs = require('fs');
const path = require('path');
const twColors = { ...require('tailwindcss/colors'), ...require('../src/lib/harmonyPalette.js') };

const SRC = path.join(__dirname, '..', 'src');
const OUT = path.join(SRC, 'app', 'dark-theme.css');

const PROPS = {
  bg: 'background-color',
  text: 'color',
  border: 'border-color',
  ring: '--tw-ring-color',
  divide: 'border-color',
  placeholder: 'color',
  fill: 'fill',
};
const VARIANTS = {
  '': (s) => `html.dark ${s}`,
  'hover:': (s) => `html.dark ${s}:hover`,
  'focus:': (s) => `html.dark ${s}:focus`,
  'group-hover:': (s) => `html.dark .group:hover ${s}`,
  'placeholder:': (s) => `html.dark ${s}::placeholder`,
};

const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx|ts)$/.test(name)) files.push(p);
  }
};
walk(SRC);

const CLASS_RE =
  /(?<![\w-])((?:hover:|focus:|group-hover:|placeholder:)?)(bg|text|border|ring|divide|placeholder|fill)-((?:\[#[0-9a-fA-F]{3,8}\])|white|black|(?:[a-z]+)-(?:50|100|200|300|400|500|600|700|800|900|950))(?:\/(\[[0-9.]+\]|\d{1,3}))?(?![\w-])/g;

const hexToRgb = (hex) => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const rgbToHsl = ([r, g, b]) => {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
};
const hsl = (h, s, l, a) => {
  const v = `${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(1)}%`;
  return a === undefined || a >= 1 ? `hsl(${v})` : `hsl(${v} / ${a})`;
};

const resolveColor = (token) => {
  if (token.startsWith('[#')) return token.slice(1, -1);
  if (token === 'white') return '#ffffff';
  if (token === 'black') return '#000000';
  const [name, shade] = token.split(/-(?=\d+$)/);
  return twColors[name]?.[shade] || null;
};

// Map a light-theme colour to its dark-theme counterpart for the given role.
// Low-chroma colours follow the warm charcoal-and-paper system; saturated accents keep their hue.
const PAGE_BG = '#f7f2e9';
const toDark = (role, hex, alpha) => {
  if (role === 'bg' && hex.toLowerCase() === PAGE_BG) return alpha === undefined ? '#201c1a' : `hsl(20 9% 11% / ${alpha})`;
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  const chroma = s * (1 - Math.abs(2 * l - 1));
  const sat = chroma < 0.09 ? 0 : s;
  if (role === 'bg') {
    if (alpha !== undefined && alpha <= 0.3 && l > 0.9) return null; // subtle white overlays stay as-is
    if (hex.toLowerCase() === '#ffffff') return alpha === undefined ? '#2b2521' : `hsl(24 14% 15% / ${alpha})`;
    if (l >= 0.8) return hsl(h, sat * 0.45, Math.max(0.08, 0.16 - (1 - l) * 0.5), alpha);
    if (l <= 0.2) return hsl(h, sat * 0.5, 0.22, alpha); // dark chips/buttons -> lifted just enough to stay visible
    return null; // saturated accents keep their colour
  }
  if (role === 'text' || role === 'placeholder' || role === 'fill') {
    if (l <= 0.5) return hsl(h, chroma < 0.15 ? 0 : Math.min(s, 0.85), Math.min(0.92, 1 - l * 0.7), alpha);
    return null;
  }
  // border / ring / divide
  if (l >= 0.7) return hsl(h, sat * 0.3, 0.17 + (1 - l) * 0.5, alpha);
  return null;
};

const escapeClass = (c) => c.replace(/[^a-zA-Z0-9_-]/g, (ch) => `\\${ch}`);

const seen = new Set();
const rules = { '': [], 'hover:': [], 'focus:': [], 'group-hover:': [], 'placeholder:': [] };
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  for (const m of src.matchAll(CLASS_RE)) {
    const [full, variant, role, token, opacity] = m;
    if (seen.has(full)) continue;
    seen.add(full);
    const hex = resolveColor(token);
    if (!hex) continue;
    const alpha = opacity ? Number(opacity.replace(/[[\]]/g, '')) / (opacity.startsWith('[') ? 1 : 100) : undefined;
    const value = toDark(role, hex, alpha);
    if (!value) continue;
    const selector = VARIANTS[variant](`.${escapeClass(full)}`);
    const decl =
      role === 'divide'
        ? `${selector} > :not([hidden]) ~ :not([hidden]) { border-color: ${value}; }`
        : `${selector} { ${PROPS[role]}: ${value}; }`;
    rules[variant].push(decl);
  }
}

const header = `/* AUTO-GENERATED by scripts/generate-dark-theme.js - do not edit by hand. */\n`;
const base = `
html.dark { color-scheme: dark; }
/* Warm editorial dark palette: charcoal-brown surfaces, paper text and a restrained brick accent. */
html.dark {
  --background: #201c1a;
  --foreground: #eee6db;
  --ui-heading: #f8efe4;
  --ui-muted: #c0b4a8;
  --ui-danger: #ef9a9c;
  --ui-caution: #e7c17b;
  --ui-brand-panel: #e18a78;
  --ui-accent: var(--ui-brand-panel);
  --ui-accent-hover: #efa08e;
  --ui-on-accent: #2a1713;
  --ui-tint: #382b27;
  --ui-surface: #2b2521;
  --ui-subtle: #342c27;
  --ui-line: #494038;
  --ui-field-line: #716358;
  --ui-accent-deep: #f0aa99;
  --ui-selected: #50342e;
  --ui-selected-text: #ffd8cc;
  --ui-success: #9dc7a4;
  --ui-success-tint: #2d3c30;
  --ui-shadow: 0 1px 2px rgb(0 0 0 / 30%), 0 10px 28px -16px rgb(0 0 0 / 55%);
  --ui-shadow-lift: 0 2px 6px rgb(0 0 0 / 34%), 0 16px 40px -16px rgb(0 0 0 / 62%);
  --ui-shadow-dialog: 0 24px 72px -18px rgb(0 0 0 / 72%);
}
html.dark body { background: var(--background) !important; color: var(--foreground); }
html.dark ::selection { background-color: #70463d; color: #fff5ed; }
html.dark ::-webkit-scrollbar-thumb { background: #685c51; }
html.dark img { filter: brightness(0.95); }
/* Chart SVGs use colour attributes rather than classes */
html.dark svg [stroke="#f1f5f9"] { stroke: #342c27; }
html.dark svg [stroke="#cbd5e1"] { stroke: #4b4239; }
html.dark svg [stroke="#ffffff"] { stroke: #2b2521; }
html.dark svg [fill="#ffffff"] { fill: #2b2521; }
html.dark svg [fill="#0f172a"] { fill: #eee6db; }
html.dark svg [fill="#334155"] { fill: #c0b4a8; }
html.dark svg [fill="#64748b"] { fill: #a99a8d; }
`;
const body = ['', 'group-hover:', 'hover:', 'focus:', 'placeholder:'].map((v) => rules[v].join('\n')).join('\n');
fs.writeFileSync(OUT, header + base + body + '\n');
console.log(`Wrote ${OUT}: ${Object.values(rules).reduce((n, r) => n + r.length, 0)} rules from ${files.length} files`);
