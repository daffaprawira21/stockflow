// Prints the long tasks (>50ms) that drive TBT for a given Lighthouse report.
// Usage: node scripts/lh-longtasks.mjs <report.json>
import { readFileSync } from 'node:fs';

const r = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const a = r.audits;

// 'long-task' audit
const longTask = a['long-task'];
if (longTask?.details?.items?.length) {
  console.log('Long tasks (>200ms):');
  for (const t of longTask.details.items.slice(0, 12)) {
    console.log(`  ${t.startTime?.toFixed(0)}-${t.startTime?.toFixed(0) + t.duration?.toFixed(0)}ms (${t.duration?.toFixed(0)}ms) ${t.url?.split('/').pop() ?? ''}`);
  }
}

// 'largest-contentful-paint-element' for context
const lcpEl = a['largest-contentful-paint-element']?.elements?.[0];
if (lcpEl) console.log('\nLCP element:', JSON.stringify(lcpEl, null, 2));

// unused-JS waste
const unused = a['unused-javascript']?.details?.items?.slice().sort((x, y) => (y.wastedBytes ?? 0) - (x.wastedBytes ?? 0));
if (unused?.length) {
  console.log('\nUnused JS (top 5):');
  for (const i of unused.slice(0, 5)) {
    console.log(`  ${(i.url?.split('/').pop())}: ${((i.wastedBytes ?? 0) / 1024).toFixed(0)} KB wasted of ${((i.totalBytes ?? 0) / 1024).toFixed(0)} KB`);
  }
}
