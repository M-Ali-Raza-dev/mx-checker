import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import { readFileSync, writeFileSync } from 'fs';
import { resolveMx } from 'dns/promises';

const [input='input.csv', output='output.csv', col='email'] = process.argv.slice(2);
const rows = parse(readFileSync(input), { columns: true, skip_empty_lines: true });
const cache = {};
for (const r of rows) {
  const d = ((r[col]||'').split('@')[1]||'').trim().toLowerCase();
  if (!d) { r.mx_valid = ''; r.mx_record = ''; continue; }
  if (!(d in cache)) {
    try { const mx = (await resolveMx(d)).sort((a,b)=>a.priority-b.priority); cache[d] = mx[0]?.exchange || ''; }
    catch { cache[d] = ''; }
  }
  r.mx_record = cache[d];
  r.mx_valid = cache[d] ? 'true' : 'false';
}
writeFileSync(output, stringify(rows, { header: true }));
console.log(`OK MX checked for ${Object.keys(cache).length} unique domains`);