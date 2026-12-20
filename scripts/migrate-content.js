import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { getCliClient } from 'sanity/cli';
import { products } from '../src/data/products.js';
import { projects, projectGallery } from '../src/data/projects.js';
import { faqs } from '../src/data/faqs.js';
import { categoryCards } from '../src/data/productCategoryCards.js';

const projectId = process.env.VITE_SANITY_PROJECT_ID;
const dataset = process.env.VITE_SANITY_DATASET || 'production';
const apply = process.argv.includes('--apply');
const seedProjects = projectGallery.map((item) => {
  const existing = projects.find((project) => project.id === item.id);
  const splitTitle = existing?.title.split('•').map((part) => part.trim());
  const title = splitTitle ? splitTitle[0] : item.title;
  const location = splitTitle?.[1] || '';
  return { ...item, title, location, system: existing?.system || item.system, image: existing?.image || item.image };
});

if (!projectId) throw new Error('Set VITE_SANITY_PROJECT_ID in .env.local first.');

if (!apply) {
  console.log('Preview only — nothing has been uploaded or published.');
  console.log('Target: ' + projectId + ' / ' + dataset);
  console.log('Products: ' + products.length);
  console.log('Projects: ' + seedProjects.length);
  console.log('FAQs: ' + faqs.length);
  console.log('Product category cards: ' + categoryCards.length);
  console.log('Real customer testimonials: 0 (none were imported or invented).');
  console.log('To perform the import with your signed-in Sanity account, run: npm run sanity:migrate -- --apply');
  process.exit(0);
}

const client = getCliClient({ projectId, dataset, apiVersion: '2026-12-11', useCdn: false });
const docs = [
  ...categoryCards.map((item) => ({ _id: item.documentId, _type: 'productCategory', ...item })),
  ...products.map((item) => ({ _id: 'product-' + item.id, _type: 'product', ...item })),
  ...seedProjects.map((item) => ({ _id: 'project-' + item.id, _type: 'project', ...item })),
  ...faqs.map((item, index) => ({ _id: 'faq-' + (index + 1), _type: 'faq', ...item }))
];
const existingIds = new Set(await client.fetch('*[_id in $ids]._id', { ids: docs.map((doc) => doc._id) }));
const assets = new Map();
const categoryIds = new Map(categoryCards.map(item => [item.id, item.documentId]));

function categoryReferences(product) {
  const refs = {};
  const primaryId = categoryIds.get(product.category);
  if (primaryId) refs.categoryRef = { _type: 'reference', _ref: primaryId };
  const additional = (product.additionalCategories || [])
    .filter(key => categoryIds.has(key))
    .map(key => ({ _type: 'reference', _ref: categoryIds.get(key) }));
  if (additional.length) refs.additionalCategoryRefs = additional;
  return refs;
}

async function uploadImage(url) {
  if (!url) return undefined;
  if (!assets.has(url)) {
    const filePath = path.join(process.cwd(), 'public', url.replace('/', ''));
    const bytes = await readFile(filePath);
    const asset = await client.assets.upload('image', bytes, { filename: path.basename(filePath) });
    assets.set(url, asset._id);
  }
  return assets.get(url);
}

async function imageField(url) {
  const assetId = await uploadImage(url);
  return assetId ? { _type: 'image', asset: { _type: 'reference', _ref: assetId } } : undefined;
}

for (const doc of docs) {
  if (existingIds.has(doc._id)) {
    if (doc._type === 'product') {
      const categoryRefs = categoryReferences(doc);
      if (Object.keys(categoryRefs).length) {
        await client.patch(doc._id).setIfMissing(categoryRefs).commit();
      }
    }
    console.log('Kept existing ' + doc._type + ': ' + doc._id);
    continue;
  }

  const record = { _type: doc._type, _id: doc._id, isVisible: true, order: doc.order || 100 };
  if (doc._type === 'product') {
    Object.assign(record, {
      name: doc.name,
      slug: { _type: 'slug', current: doc.id },
      category: doc.category,
      additionalCategories: doc.additionalCategories,
      ...categoryReferences(doc),
      tag: doc.tag,
      subtitle: doc.subtitle,
      badge: doc.badge,
      overview: doc.overview,
      image: await imageField(doc.image),
      gallery: await Promise.all((doc.gallery || []).map(imageField)),
      imageFit: doc.imageFit,
      imageBackground: doc.imageBackground,
      specs: (doc.specs || []).map(([label, value]) => ({ _key: randomUUID(), label, value })),
      colors: await Promise.all((doc.colors || []).map(async (color) => ({
        _key: randomUUID(), name: color.name, hex: color.hex, image: await imageField(color.image)
      }))),
      idealFor: doc.idealFor
    });
  } else if (doc._type === 'productCategory') {
    Object.assign(record, {
      key: doc.id,
      title: doc.title,
      subtitle: doc.subtitle,
      description: doc.description,
      image: await imageField(doc.image)
    });
  } else if (doc._type === 'project') {
    Object.assign(record, {
      slug: { _type: 'slug', current: doc.id },
      title: doc.title,
      location: doc.location,
      system: doc.system,
      image: await imageField(doc.image),
      badge: doc.badge,
      metric: doc.metric,
      description: doc.description
    });
  } else {
    record.question = doc.q;
    record.answer = doc.a;
  }

  await client.createIfNotExists(record);
  console.log('Imported ' + doc._type + ': ' + doc._id);
}

console.log('Import complete. Review each record in Sanity Studio before publishing it.');
