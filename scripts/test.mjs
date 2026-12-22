import fs from 'node:fs';
import assert from 'node:assert';
import { createHighlighter } from 'shiki';

const theme = JSON.parse(fs.readFileSync('themes/afterglow-color-theme.json'));
const palette = (await import('../src/palette.js')).default;
let failures = 0;

// 1. every color is valid hex
for (const [k, v] of Object.entries(theme.colors))
  if (!/^#([0-9A-F]{6}|[0-9A-F]{8})$/i.test(v)) { console.log('Bad color', k, v); failures++; }

// 2. WCAG contrast
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  .map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (x, y) => { const [h, l] = [lum(x), lum(y)].sort((m, n) => n - m); return (h + 0.05) / (l + 0.05); };
const text = ['fg','muted','comment','lavender','purple','pink','cyan','mint','blue','peach','butter','teal','rose','blush','coral'];
console.log('Contrast on editor / selection');
for (const n of text) {
  const onBg = ratio(palette[n], palette.bg), onSel = ratio(palette[n], palette.selection);
  console.log(`  ${n.padEnd(9)} ${onBg.toFixed(2)}  ${onSel.toFixed(2)}`);
  if (onBg < 4.5) failures++;
}
console.log('  original comment #6C7086:', ratio('#6C7086', palette.bg).toFixed(2));

// 3. real TextMate grammars resolve to the intended colors
const langs = ['tsx', 'python', 'html', 'css', 'json', 'markdown'];
const hl = await createHighlighter({ themes: [theme], langs });
const expect = {
  tsx: { import: 'purple', useState: 'fg', reduce: 'blue', '2 AM': 'comment', MAX_TRACKS: 'fg', null: 'peach', Track: 'blush', string: 'blush',
         '0': 'butter', '===': 'teal', log: 'blue', ul: 'rose', className: 'lavender', playlist: 'mint', sum: 'coral' },
  python: { class: 'purple', Session: 'blush', is_late: 'blue', hour: 'coral', print: 'cyan', '90': 'butter', 'night owl': 'comment' },
  html: { main: 'rose', id: 'lavender', app: 'mint' },
  css: { card: 'blush', 'border-radius': 'blue', '12px': 'butter', flex: 'peach' },
  json: { theme: 'blue', Afterglow: 'mint', '2': 'butter', true: 'peach' },
  markdown: { Afterglow: 'lavender', 'Code late': 'peach', 'npm test': 'mint' }
};
const ext = { tsx: 'tsx', python: 'py', html: 'html', css: 'css', json: 'json', markdown: 'md' };
let checked = 0;
for (const lang of langs) {
  const code = fs.readFileSync(`samples/demo.${ext[lang]}`, 'utf8');
  const tokens = hl.codeToTokensBase(code, { lang, theme: 'Afterglow', includeExplanation: false }).flat();
  for (const [word, name] of Object.entries(expect[lang])) {
    const tok = tokens.find(t => t.content.trim() === word) ??
      tokens.find(t => new RegExp(`(^|\\W)${word.replace(/[=]/g, '\\$&')}($|\\W)`).test(t.content));
    checked++;
    if (tok?.color?.toUpperCase() !== palette[name]) {
      console.log(`  ${lang} "${word}": got ${tok?.color}, wanted ${name}`); failures++;
    }
  }
}
console.log(`Checked ${checked} syntax tokens`);
assert.strictEqual(failures, 0, `${failures} failure(s)`);
console.log('All checks passed');
