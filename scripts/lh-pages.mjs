// Runs Lighthouse against the local server for all admin pages (authed via session cookie).
// Usage: node scripts/lh-pages.mjs [serverBase]  (env: ADMIN_EMAIL, ADMIN_PASSWORD)
import { spawnSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const base = process.argv[2] ?? 'http://127.0.0.1:3401';
const outDir = fileURLToPath(new URL('../tmp/lh-out/', import.meta.url));
mkdirSync(outDir, { recursive: true });

// login to get the cookie value
const loginBody = JSON.stringify({ email: process.env.ADMIN_EMAIL ?? 'admin@example.com', password: process.env.ADMIN_PASSWORD ?? '' });
const loginOut = spawnSync('curl.exe', [
  '-s', '-X', 'POST', `${base}/api/auth/login`,
  '-H', 'Content-Type: application/json',
  '-H', `Origin: ${new URL(base).origin}`,
  '-d', loginBody,
  '-D', '-',
], { encoding: 'utf8' });
const cookieValue = (loginOut.stdout ?? '').match(/stockflow_session=([^;]+)/)?.[1];
if (!cookieValue) throw new Error('login failed; check ADMIN_EMAIL/ADMIN_PASSWORD');

const extraHeaders = JSON.stringify({ Cookie: `stockflow_session=${cookieValue}` });
// Lighthouse lives in a scratch install (/tmp by default); override with env LH_CLI.
const lhCli = process.env.LH_CLI ?? 'C:/Users/OXY/AppData/Local/Temp/node_modules/lighthouse/cli/index.js';
const pages = ['/', '/products', '/inventory', '/orders', '/orders/create', '/inventory/adjust', '/products/create'];
const summary = [];

for (const page of pages) {
  const safe = page.replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '');
  const outFile = `${outDir}${safe || 'root'}.json`;
  const r = spawnSync('node', [
    lhCli,
    '--chrome-flags=--headless=new --user-data-dir=/tmp/lh-user --no-sandbox',
    '--output=json',
    `--output-path=${outFile}`,
    '--extra-headers', extraHeaders,
    '--quiet',
    base + page,
  ], { stdio: 'pipe', encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`LH failed for ${page}: ${r.stderr?.slice(0, 400)}`);
  const report = JSON.parse(readFileSync(outFile, 'utf8'));
  const a = report.audits;
  const t = (k) => (a[k]?.numericValue ? Math.round(a[k].numericValue) : null);
  summary.push({
    page,
    score: Math.round(((report.categories.performance?.score) ?? 0) * 100),
    SI: t('speed-index'),
    TBT: t('total-blocking-time'),
    LCP: t('largest-contentful-paint'),
    FCP: t('first-contentful-paint'),
    TTI: t('interactive'),
  });
}
console.table(summary);
const over = summary.filter((s) => (s.TBT ?? 0) > 150 || (s.SI ?? 0) > 3400);
if (over.length) {
  console.log('PAGES ABOVE BUDGET (TBT>150ms or SI>3.4s):', over.map((s) => s.page).join(', '));
  process.exitCode = 1;
} else {
  console.log('All pages within budget (TBT<=150ms, SI<=3.4s).');
}
