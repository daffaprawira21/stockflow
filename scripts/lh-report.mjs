import { readFileSync } from 'node:fs';

const file = process.argv[2];
const r = JSON.parse(readFileSync(file, 'utf8'));
const m = r.categories.performance;
const a = r.audits;

console.log('Perf score:', Math.round((m.score ?? 0) * 100));
for (const key of ['speed-index', 'total-blocking-time', 'largest-contentful-paint', 'first-contentful-paint', 'interactive', 'bootup-time']) {
  const audit = a[key];
  if (!audit) continue;
  console.log(`${key}: ${audit.numericValue ? Math.round(audit.numericValue) + ' ms' : audit.displayValue} (${audit.displayValue ?? ''})`);
}

const main = a['mainthread-work-breakdown']?.details?.items?.slice().sort((x, y) => y.duration - x.duration)?.slice(0, 8);
if (main) {
  console.log('\nMain-thread work (top):');
  for (const i of main) console.log(`  ${i.label}: ${Math.round(i.duration)} ms`);
}

const scripts = a['unused-javascript']?.details?.items?.slice().sort((x, y) => (y.wastedBytes ?? 0) - (x.wastedBytes ?? 0));
if (scripts?.length) {
  console.log('\nUnused JS (top):');
  for (const i of scripts.slice(0, 8)) console.log(`  ${i.url?.split('/').pop()}: ${(i.wastedBytes / 1024).toFixed(0)} KB wasted`);
}

const reqs = a['network-requests']?.details?.items?.filter((i) => i.transferSize)?.sort((x, y) => y.transferSize - x.transferSize)?.slice(0, 10);
if (reqs?.length) {
  console.log('\nLargest network transfers:');
  for (const i of reqs) {
    const item = i.url?.replace(/^http:\/\/127\.0\.0\.1:\d+/, '') ?? i.url ?? '';
    console.log(`  ${item}: ${(i.transferSize / 1024).toFixed(0)} KB`);
  }
}
