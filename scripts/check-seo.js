import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync('dist/' + file, 'utf8');
const urls = Array.from(read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]));
const titles = new Set();
const descriptions = new Set();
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
  descriptions.add(head.match(/name="description" content="(.+?)"/)[1]);
  for (const [, path] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) links.add(path);
}
assert.ok(urls.length >= 7);
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
for (const url of urls) assert.ok(links.has(url.pathname), url.href);
console.log('Checked headings, canonicals, metadata, JSON-LD and internal links for', urls.length, 'pages');
