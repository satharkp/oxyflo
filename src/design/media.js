// Studio links can point inside OxyFlo or to an HTTPS site. Validate at render
// time too, since incomplete drafts and imported documents can skip form rules.
export function safeHref(value) {
  if (typeof value !== 'string') return '';
  const href = value.trim();
  if (!href || /[\\\u0000-\u001f\u007f]/.test(href)) return '';
  if (/^\/(?!\/)/.test(href)) return href;
  if (!/^https:\/\/[^/]/i.test(href)) return '';
  try {
    const url = new URL(href);
    return url.hostname && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

export function imageUrl(image, width, height) {
  const parts = /^image-([a-zA-Z0-9]+)-(\d+x\d+)-(jpg|jpeg|png|webp|gif|avif)$/.exec(image?.asset?._ref || '');
  if (!parts) return '';
  const [, id, size, format] = parts;
  const project = import.meta.env?.VITE_SANITY_PROJECT_ID || 'hsq2bjw9';
  const dataset = import.meta.env?.VITE_SANITY_DATASET || 'production';
  const source = `https://cdn.sanity.io/images/${project}/${dataset}/${id}-${size}.${format}`;
  if (!width) return source;
  const params = new URLSearchParams({ w: width, fit: height ? 'crop' : 'max', auto: 'format', q: 82 });
  if (height) {
    params.set('h', height);
    if (image.hotspot) {
      params.set('crop', 'focalpoint');
      params.set('fp-x', image.hotspot.x);
      params.set('fp-y', image.hotspot.y);
    }
  }
  return source + '?' + params;
}
