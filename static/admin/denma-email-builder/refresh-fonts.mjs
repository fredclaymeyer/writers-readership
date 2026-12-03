// Run with the unpacked fontDirectory.json from @expo-google-fonts/font-directory.
// Save only public family names, categories, and available styles, never font binaries.
import { readFileSync, writeFileSync } from 'node:fs';
const catalog = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const categories = ['sans-serif', 'serif', 'monospace', 'display', 'handwriting'];
const names = new Set();
const entries = catalog.items.map(({ family, variants, category }) => {
  if (!/^[a-z0-9 ]+$/i.test(family) || names.has(family) || !categories.includes(category)) throw Error(family);
  names.add(family);
  const styles = ['regular','700','italic','700italic'].filter(v => variants.includes(v));
  // A few decorative faces have only a single non-default weight.
  if (!styles.includes('regular') && !styles.includes('italic')) styles.unshift(variants[0]);
  const axes = [...new Set(styles.map(v => (v.includes('italic') ? '1,' : '0,') + (parseInt(v,10) || 400)))].sort();
  return [family,category,axes.join(';')];
}).sort(([a],[b]) => a.localeCompare(b,'en'));
writeFileSync(new URL('./src/documents/blocks/helpers/googleFonts.json',import.meta.url),
  '[\n'+entries.map(row=>'  '+JSON.stringify(row)).join(',\n')+'\n]\n');
