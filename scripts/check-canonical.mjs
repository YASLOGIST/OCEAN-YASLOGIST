import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(path.join(root, p), 'utf8');
const html = read('index.html');
const suite = read('src/lib/suite.ts');
const sitemap = read('public/sitemap.xml');
const robots = read('public/robots.txt');

assert.match(html, /<link rel="canonical" href="https:\/\/ocean\.yaslogist\.com\/"/);
assert.match(html, /<meta property="og:url" content="https:\/\/ocean\.yaslogist\.com\/"/);
assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
assert.match(html, /"url": "https:\/\/www\.yaslogist\.com"/);
assert.ok(sitemap.includes('<loc>https://ocean.yaslogist.com/</loc>'));
assert.ok(robots.includes('Sitemap: https://ocean.yaslogist.com/sitemap.xml'));
for (const domain of ['https://www.yaslogist.com', 'https://land.yaslogist.com', 'https://ocean.yaslogist.com', 'https://air.yaslogist.com']) {
  assert.ok(suite.includes(domain), 'Missing current suite destination: ' + domain);
}
for (const [name, content] of Object.entries({html,suite,sitemap,robots})) {
  assert.ok(!content.includes('https://yaslogist.me') && !content.includes('.yaslogist.me'), name + ' still has legacy production URL');
}
console.log('PASS Ocean SEO: .com canonical, og URL, organisation, sitemap, robots and four suite links.');
