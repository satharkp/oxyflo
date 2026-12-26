// Run against an isolated Vite renderer. These checks never fetch or save a Sanity document.
import { strict as assert } from 'node:assert';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { websiteSettings } from '../src/design/settingsSchema.js';
import { sitePages } from '../src/design/routes.js';
import { safeHref } from '../src/design/media.js';
import { policyFor, policyPages } from '../src/design/policies.js';
import { policies } from '../src/data/policies.js';

const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom', optimizeDeps: { noDiscovery: true }
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const { withDraft } = await server.ssrLoadModule('/src/design/preview.jsx');
  const { collectionsFor } = await server.ssrLoadModule('/src/studio/content.jsx');
  const render = (initialPath, initialContent = {}, draft) => renderToString(createElement(App, {
    initialPath, initialContent, preview: draft && (content => withDraft(content, draft))
  }));
  const testimonial = videoUrl => render('/', { testimonials: [{ customerName: 'Test customer', quote: 'Test quote', videoUrl }] });
  for (const [url, label] of [
    ['https://www.instagram.com/reel/demo/?igsh=abc', 'Watch on Instagram'],
    ['https://www.instagram.com/p/demo/', 'View on Instagram'],
    ['https://youtu.be/example', 'Watch on YouTube'],
    ['https://www.facebook.com/example/posts/123', 'View on Facebook'],
    ['https://reviews.example.org/roof', 'View on reviews.example.org'],
    ['http://example.org/customer', 'View on example.org']
  ]) {
    const html = testimonial(url);
    assert(html.includes('href="' + url + '" target="_blank" rel="noopener noreferrer"'), url);
    assert(html.includes(label), label);
  }
  for (const invalid of [undefined, 'javascript:alert(1)', 'https://name:password@example.org/', 'invalid']) {
    const html = testimonial(invalid);
    assert(html.includes('Test quote') && !html.includes('Test customer (opens in a new tab)'));
  }
  const defaults = websiteSettings.initialValue;
  const draft = { ...defaults, _type: 'websiteSettings', theme: { headingFont: 'georgia', accentColor: '#005577' } };
  assert.equal(defaults.slides.length, 3);
  assert.equal(defaults.sections.length, 10);
  assert.deepEqual(collectionsFor('/studio/structure/websiteSettings'), []);
  assert(!collectionsFor('/contact').includes('homeDesign'));
  assert(!collectionsFor('/').includes('legalDesign'));
  for (const { path, key } of policyPages) {
    const policy = policyFor(path, defaults);
    assert.deepEqual(policy.body.map(block => block.children[0].text), policies[path].sections.flat());
    const legal = { [key]: { ...policy, title: 'Revised policy' } };
    assert.match(render(path, { legalDesign: { legal } }), /<title>Revised policy \| OxyFlo<\/title>/);
  }
  for (const { path, key } of sitePages) {
    const seo = { [key]: { title: 'Page ' + key, description: 'Custom search description' } };
    const html = render(path, { settings: { seo } });
    assert(html.includes('<title>Page ' + key + ' | OxyFlo</title>'), path);
    assert(html.includes('property="og:description" content="Custom search description"'), path);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
  }
  const body = [{ _key: 'one', _type: 'block', style: 'normal', markDefs: [],
    children: [{ _key: 'text', _type: 'span', text: 'Custom text', marks: ['strong'] }] }];
  const design = {
    slides: [{ ...defaults.slides[0], title: 'Draft banner' }],
    sections: [
      { _key: 'test', _type: 'customSection', title: 'Test section', body },
      defaults.sections[0],
      { _key: 'hide', _type: 'customSection', title: 'Invisible section', visibility: 'hidden' }
    ]
  };
  const preview = render('/', {}, { ...draft, ...design });
  assert(preview.includes('--of-accent:#005577'));
  assert(preview.includes('Georgia'));
  assert(preview.includes('<strong>Custom text</strong>'));
  assert(preview.includes('Draft banner') && preview.indexOf('Test section') < preview.indexOf('Draft banner'));
  assert(!preview.includes('Invisible section'));
  assert(!render('/').includes('Draft banner'));
  assert(render('/', { homeDesign: design }).includes('Draft banner'));
  for (const [path, doc] of [
    ['/products/test', { _type: 'product', name: 'New roof', slug: { current: 'test' } }],
    ['/product-categories/test', { _type: 'productCategory', title: 'New range', key: 'test' }]
  ]) {
    const html = render(path, {}, { ...doc, seo: { title: 'New page', description: 'New description' } });
    assert(html.includes('<title>New page | OxyFlo</title>'), path);
    assert(html.includes('rel="canonical" href="https://www.oxyflo.in' + path + '"'));
  }
  for (const href of ['javascript:alert(1)', '//host', '/\\host', 'data:text/html,test']) assert.equal(safeHref(href), '');
  assert.equal(safeHref('/products'), '/products');
  console.log('Verified website defaults, page SEO, legal text, banners, rich text, safe links and isolated previews.');
} finally {
  await server.close();
}
