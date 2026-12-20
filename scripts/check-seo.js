import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync('dist/' + file, 'utf8');
const urls = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]));
const titles = new Set();
const descriptions = new Map();
const links = new Set(['/']);
for (const url of urls) {
  const html = read(url.pathname === '/' ? 'index.html' : url.pathname.slice(1) + '.html');
  const head = html.split('</head>')[0];
  assert.equal(html.match(/<h1\b/g)?.length, 1, url.href);
  assert.equal(head.match(/rel="canonical"/g)?.length, 1, url.href);
  assert.ok(head.includes('rel="canonical" href="' + url.href + '"'), url.href);
  assert.ok(head.includes('property="og:image" content="https://'), url.href);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.ok(graph['@graph'].some(node => node.url === url.href));
  titles.add(head.match(/<title>(.+?)<\/title>/)[1]);
  const description = head.match(/name="description" content="(.+?)"/)[1];
  assert.ok(!descriptions.has(description), `Duplicate description on ${descriptions.get(description)} and ${url.pathname}`);
  descriptions.set(description, url.pathname);
  for (const [, path] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) links.add(path);
}
assert.ok(urls.length >= 7);
assert.equal(titles.size, urls.length);
const { redirects = [] } = JSON.parse(readFileSync('vercel.json', 'utf8'));
for (const { source, destination } of redirects.filter(r => r.source.startsWith('/product-categories/'))) {
  assert.ok(!links.has(source), `Retired category still linked: ${source}`);
  assert.ok(!urls.some(url => url.pathname === source), `Redirect in sitemap: ${source}`);
  assert.ok(urls.some(url => url.pathname === destination), `Missing category destination: ${destination}`);
}
for (const url of urls) assert.ok(links.has(url.pathname), url.href);
console.log('Checked headings, canonicals, metadata, JSON-LD and internal links for', urls.length, 'pages');
