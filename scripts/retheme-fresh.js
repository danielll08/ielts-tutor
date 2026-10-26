/**
 * Wave R1 "Fresh & playful" retheme.
 *
 * Walks src/**\/*.{ts,tsx,css,js}, converts the old earthy palette to the vivid
 * green Tailwind palette, and reports per-file replacement counts.
 *
 * Text utilities get the darker readable green first; every remaining colour
 * use then goes through the exact map below.
 *
 * src/app/dark-theme.css (generated separately) and src/lib/harmonyPalette.js
 * (rewritten by hand) are excluded. Inside globals.css, any rule whose selector
 * contains `.hl` is preserved byte-for-byte (reading highlight colours).
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const EXCLUDED = new Set([
  path.join(SRC, 'app', 'dark-theme.css'),
  path.join(SRC, 'lib', 'harmonyPalette.js'),
]);

const MAP = [
  ['#b0643f', '#58cc02'],
  ['#8f4f31', '#46a302'],
  ['#7a4a33', '#3e9102'],
  ['#c47f5c', '#7ed957'],
  ['#d9a588', '#a5e57a'],
  ['#f6ece3', '#eafbdc'],
  ['#f0dccd', '#d7f5bd'],
  ['#e8c9b4', '#c6eea0'],
  ['#e3cdb9', '#c6eea0'],
  ['#fbf3ec', '#f2fce8'],
  ['#fffdf9', '#ffffff'],
  ['#f6f2eb', '#f7f9fc'],
  ['#f3eee6', '#f1f4f8'],
  ['#fbf8f4', '#fafbfc'],
  ['#f8f5f0', '#f5f7fa'],
  ['#faf4e8', '#fff7e6'],
  ['#2e2a27', '#3c3c3c'],
  ['#463f3a', '#4b4b4b'],
  ['#6a625b', '#6b6b6b'],
  ['#8e857d', '#8a8a8a'],
  ['#82776d', '#7a7a7a'],
  ['#a99e92', '#a6a6a6'],
  ['#ebe4da', '#e5e7eb'],
  ['#e5ddd2', '#e5e7eb'],
  ['#e6dfd5', '#e5e7eb'],
  ['#ddd5cb', '#dcdfe4'],
  ['#d3c9bc', '#cfd4da'],
  ['#c4b8aa', '#c2c7ce'],
  ['#d4a23f', '#ffc800'],
  ['#bf8a2c', '#e6a800'],
  ['#dfb960', '#ffd84d'],
  ['#7b8752', '#58a700'],
  ['#94a06a', '#7ed957'],
  ['#926279', '#a560e8'],
  ['#b58a3c', '#e6a800'],
  ['#6a5a40', '#7a5c00'],
  ['#efe2c6', '#ffe9a8'],
  ['#5a4a40', '#4b4b4b'],
  ['#e8893a', '#ff9600'],
  ['#ffb46b', '#ffb84d'],
];

const TEXT_ACCENT_RE = /text-\[#b0643f\]/gi;

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const applyMap = (text, stats) => {
  let result = text.replace(TEXT_ACCENT_RE, () => {
    stats.count += 1;
    return 'text-[#46a302]';
  });

  for (const [from, to] of MAP) {
    const re = new RegExp(`${escapeRegExp(from)}(?![0-9a-fA-F])`, 'gi');
    result = result.replace(re, () => {
      stats.count += 1;
      return to;
    });
  }

  return result;
};

/**
 * globals.css: only replace inside blocks whose selector does not contain `.hl`.
 * A small brace scanner keeps nested @media / @keyframes blocks correct.
 */
const rethemeCss = (text, stats) => {
  let output = '';
  let prelude = '';
  const skipStack = [];
  const isSkipped = () => skipStack.some(Boolean);

  const emitPrelude = (suffix) => {
    output += isSkipped() ? prelude : applyMap(prelude, stats);
    output += suffix;
    prelude = '';
  };

  for (const char of text) {
    if (char === '{') {
      const skip = isSkipped() || prelude.includes('.hl');
      output += isSkipped() ? prelude : applyMap(prelude, stats);
      output += '{';
      skipStack.push(skip);
      prelude = '';
    } else if (char === '}') {
      emitPrelude('}');
      skipStack.pop();
    } else if (char === ';') {
      emitPrelude(';');
    } else {
      prelude += char;
    }
  }

  output += isSkipped() ? prelude : applyMap(prelude, stats);
  return output;
};

const files = [];
const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|css|js)$/.test(name) && !EXCLUDED.has(full)) {
      files.push(full);
    }
  }
};
walk(SRC);
files.sort();

let total = 0;
for (const file of files) {
  const original = fs.readFileSync(file, 'utf8');
  const stats = { count: 0 };
  const next =
    path.basename(file) === 'globals.css' && path.dirname(file) === path.join(SRC, 'app')
      ? rethemeCss(original, stats)
      : applyMap(original, stats);

  if (next !== original) fs.writeFileSync(file, next);

  total += stats.count;
  const relative = path.relative(path.join(__dirname, '..'), file).replace(/\\/g, '/');
  console.log(`${relative}: ${stats.count} replacements`);
}

console.log(`\nTotal: ${total} replacements in ${files.length} files.`);
