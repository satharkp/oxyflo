import { renderToString } from 'react-dom/server';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import App from '../src/App';
import { loadContent, collectionsFor, selectContent } from '../src/studio/content';
import { origin, pages, safeJson } from '../src/Seo';

const template = await readFile('dist/index.html', 'utf8');
const data = await loadContent();
const routes = [...Object.keys(pages),
  ...data.products.map(p => '/products/' + p.id),
  ...data.categories.map(c => '/product-categories/' + encodeURIComponent(c.id))];
await writeFile('dist/catalogue.json', safeJson(data));
for (const route of routes) {
  const initialContent = selectContent(data, collectionsFor(route));
  const snapshot = '<script type="application/json" id="page-data">' + safeJson(initialContent) + '</script>';
  if (!/^\/(?:[\w%-]+(?:\/[\w%-]+)?)?$/.test(route)) throw Error('Invalid slug ' + route);
  const markup = renderToString(<App initialPath={route} initialContent={initialContent} />);
  // React hoists metadata and image preloads before the first body element.
  const boundary = markup.indexOf('<script type="application/ld+json"');
  if (boundary < 0 || !markup.includes('<h1') || !markup.includes('rel="canonical"')) throw Error(route + markup.slice(0,500));
  const html = template.replace('</head>', () => markup.slice(0, boundary) + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + markup.slice(boundary) + '</div>' + snapshot);
  const file = route === '/' ? 'dist/index.html' : 'dist' + route + '.html';
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
await writeFile('dist/shell.html', template);
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map(route => '  <url><loc>' + origin + route + '</loc></url>').join('\n') + '\n</urlset>\n');
console.log('Generated', routes.length, 'public pages');
