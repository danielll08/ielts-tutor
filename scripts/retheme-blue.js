/**
 * Wave R3 brand switch: Duolingo green -> blue.
 *
 * Walks src/**\/*.{ts,tsx,css,js} and replaces the playful green palette with
 * the blue brand palette, while moving the Reading tone from sky to teal.
 * Reports per-file replacement counts and the total.
 *
 * src/app/dark-theme.css is generated separately and src/lib/harmonyPalette.js
 * is excluded. Inside globals.css, any rule whose selector contains `.hl` is
 * preserved byte-for-byte (reading highlight colours).
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const EXCLUDED = new Set([
  path.join(SRC, 'app', 'dark-theme.css'),
  path.join(SRC, 'lib', 'harmonyPalette.js'),
]);

const MAP = [
  ['#58cc02', '#2563eb'],
  ['#46a302', '#1d4ed8'],
  ['#3e9102', '#1e40af'],
  ['#6fd12a', '#3b82f6'],
  ['#7ed957', '#60a5fa'],
  ['#a5e57a', '#93c5fd'],
  ['#eafbdc', '#eff6ff'],
  ['#e2f8cc', '#dbeafe'],
  ['#d7f5bd', '#dbeafe'],
  ['#c6eea0', '#bfdbfe'],
  ['#f2fce8', '#f5f9ff'],
  ['#2f6e02', '#1e3a8a'],
  ['#1c4201', '#172554'],
  ['#1cb0f6', '#14b8a6'],
  ['#1899d6', '#0d9488'],
  ['#ddf4ff', '#ccfbf1'],
  ['#84d8ff', '#5eead4'],
  ['#14a3e6', '#0fa597'],
  ['#eaf6ff', '#eff6ff'],
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const applyMap = (text, stats) => {
  let result = text;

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
