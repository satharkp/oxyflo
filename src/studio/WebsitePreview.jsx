import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useClient } from 'sanity';
import { Monitor, Smartphone } from 'lucide-react';
import { sitePages } from '../design/routes';

export default function WebsitePreview({ document: { displayed: draft } }) {
  const client = useClient({ apiVersion: '2026-12-11' });
  const [catalogue, setCatalogue] = useState([]);
  const frame = useRef(null);
  const stage = useRef(null);
  const [ready, setReady] = useState(false);
  const [seo, setSeo] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [page, setPage] = useState('/');
  const product = draft?._type === 'product';
  const category = draft?._type === 'productCategory';
  const path = product ? '/products/' + encodeURIComponent(draft.slug?.current || 'preview')
    : category ? '/product-categories/' + encodeURIComponent(draft.key || 'preview') : page;
  const width = mobile ? 390 : 1366;
  const scale = Math.min(1, size.width / width) || 1;
  const height = Math.min(mobile ? 844 : 1080, Math.floor(size.height / scale) || 768);

  useEffect(() => {
    if (draft?._type !== 'websiteSettings') return;
    const controller = new AbortController();
    client.fetch(`*[_type in ["product", "productCategory"] && isVisible != false] | order(order asc) {
      _type, "id": coalesce(slug.current, key), "label": coalesce(name, title)
    }`, {}, { perspective: 'published', signal: controller.signal })
      .then(items => {
        if (!controller.signal.aborted) setCatalogue(items.filter(item => item?.id && item.label));
      })
      .catch(() => { /* The static pages are still available offline. */ });
    return () => controller.abort();
  }, [client, draft?._type]);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect));
    observer.observe(stage.current);
    const receive = event => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === 'oxyflo:ready') setReady(true);
      if (event.data?.type === 'oxyflo:seo') setSeo(event.data);
    };
    window.addEventListener('message', receive);
    return () => {
      observer.disconnect();
      window.removeEventListener('message', receive);
    };
  }, []);

  useEffect(() => {
    if (!ready || !draft) return;
    frame.current.contentWindow.postMessage({ type: 'oxyflo:preview', draft, path }, location.origin);
  }, [draft, path, ready]);

  return (
    <div className="of-preview">
      <div className="of-preview-bar">
        {product || category ? <strong>{draft.name || draft.title || 'Draft'}</strong> : (
          <select aria-label="Page to preview" value={page} onChange={event => setPage(event.target.value)}>
            {sitePages.map(({ label, path }) => <option key={path} value={path}>{label}</option>)}
            {['productCategory', 'product'].map(type => {
              const options = catalogue.filter(item => item._type === type);
              const prefix = type === 'product' ? '/products/' : '/product-categories/';
              return options.length ? (
                <optgroup key={type} label={type === 'product' ? 'Product pages' : 'Category pages'}>
                  {options.map(({ id, label }) => <option key={id} value={prefix + encodeURIComponent(id)}>{label}</option>)}
                </optgroup>
              ) : null;
            })}
          </select>
        )}
        <div role="group" aria-label="Preview size">
          <button type="button" title="Desktop" aria-label="Desktop" aria-pressed={!mobile} onClick={() => setMobile(false)}><Monitor size={18} /></button>
          <button type="button" title="Mobile" aria-label="Mobile" aria-pressed={mobile} onClick={() => setMobile(true)}><Smartphone size={18} /></button>
        </div>
      </div>
      <div ref={stage} className="of-stage">
        {(!ready || !draft) && <p role="status">Opening preview…</p>}
        <iframe ref={frame} title="OxyFlo draft preview" src="/shell#studio-preview"
          sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"
          style={{ width, height, transform: 'scale(' + scale + ')', left: (size.width - width * scale) / 2, visibility: ready && draft ? 'visible' : 'hidden' }} />
      </div>
      <details className="of-preview-info">
        <summary>Search preview</summary>
        <strong>{seo?.title}</strong>
        <p>{seo?.description}</p>
      </details>
    </div>
  );
}
