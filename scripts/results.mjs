import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { poaPoly, anarchyTaxPct } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.degrees.map(d => ({ ...d, poa: poaPoly(d.p), tax: anarchyTaxPct(d.p) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['latency,p,poa,tax_pct', ...rows.map(r => `"${r.name}",${r.p},${r.poa.toFixed(4)},${r.tax.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Price of Anarchy: The 4/3 Traffic Tax', '',
  `Tight polynomial bounds yield **${rows[0].poa.toFixed(3)}×** for linear latency and **${rows[3].poa.toFixed(3)}×** for BPR quartic highways (p=4).`, '',
  '## What This Calculation Cannot Say',
  '- Worst-case theorem; typical real-world networks experience smaller gaps than the tight upper bound.', ''
].join('\n'));
console.log('Wrote price of anarchy results');
