import { createRoot } from 'react-dom/client';
import App from '../App';
import { imageUrl } from './media';
import { sitePages } from './routes';

// Overlay only this editor's displayed document. All other data is published.
export function withDraft(content, draft) {
  if (draft._type === 'websiteSettings') return { ...content, settings: draft };
  const isProduct = draft._type === 'product';
  const collection = isProduct ? 'products' : 'categories';
  const id = (isProduct ? draft.slug?.current : draft.key) || 'preview';
  const documentId = draft._id?.replace(/^drafts\./, '');
  const previous = documentId && content[collection].find(entry => entry.documentId === documentId);
  const items = content[collection].filter(item => item.id !== id && (!documentId || item.documentId !== documentId));
  const item = { ...draft, documentId, id, image: imageUrl(draft.image) || '/favicon.svg' };
  if (isProduct) {
    item.name ||= 'New product';
    item.gallery = (draft.gallery || []).map(image => imageUrl(image)).filter(Boolean);
    item.specs = (draft.specs || []).map(spec => [spec.label || '', spec.value || '']);
    item.colors = (draft.colors || []).map(color => ({ ...color, image: imageUrl(color.image) }));
    item.category = content.categories.find(category => category.documentId === draft.categoryRef?._ref)?.id || draft.category;
  } else {
    item.title ||= 'New category';
  }
  const result = { ...content, [collection]: [item, ...items] };
  if (!isProduct && previous && previous.id !== id) {
    result.products = content.products.map(product => product.category === previous.id ? { ...product, category: id } : product);
  }
  return result;
}

export function openPreview(container) {
  const root = createRoot(container);
  const send = message => window.parent.postMessage(message, location.origin);
  let current;
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== window.parent) return;
    const { type, draft, path } = event.data || {};
    if (type !== 'oxyflo:preview' || !['websiteSettings', 'product', 'productCategory'].includes(draft?._type)) return;
    if (!sitePages.some(page => page.path === path) && !/^\/(products|product-categories)\/[a-zA-Z0-9_-]+$/.test(path)) return;
    if (current !== path) window.scrollTo(0, 0);
    current = path;
    root.render(<App key={path} initialPath={path} preview={content => withDraft(content, draft)} />);
  });
  // Preview never navigates away, opens WhatsApp or submits an enquiry.
  const stop = event => { event.preventDefault(); event.stopPropagation(); };
  window.addEventListener('submit', stop, true);
  window.addEventListener('click', event => {
    if (event.target.closest('a,button[type="submit"]')) stop(event);
  }, true);
  const report = () => send({
    type: 'oxyflo:seo', title: document.title,
    description: document.querySelector('meta[name="description"]')?.content || ''
  });
  new MutationObserver(report).observe(document.head, { subtree: true, childList: true, attributes: true, characterData: true });
  send({ type: 'oxyflo:ready' });
}
