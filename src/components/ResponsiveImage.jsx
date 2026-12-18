import smallDetail from '../assets/roof-detail-640.webp';
import mediumDetail from '../assets/roof-detail-960.webp';
import largeDetail from '../assets/roof-detail-1280.webp';

const cards = '(min-width: 1380px) 424px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw';
// Portrait sheets shown with object-contain occupy at most 60% of a 4:3 frame.
const portraitCards = '(min-width: 1380px) 255px, (min-width: 1024px) 20vw, (min-width: 640px) 29vw, 56vw';
const portraitDetail = '(min-width: 1380px) 384px, (min-width: 1024px) 29vw, 57vw';
const detail = '(min-width: 1380px) 640px, (min-width: 1024px) 47vw, 94vw';

export function RoofingDetail({ alt, className }) {
  return (
    <img src={mediumDetail} srcSet={`${smallDetail} 640w, ${mediumDetail} 960w, ${largeDetail} 1280w`}
      sizes={detail} loading="lazy" decoding="async" alt={alt} className={className} />
  );
}

// Give the CDN a small, shared set of widths so cards reuse cached variants.
// Local fallback photos and non-Sanity URLs pass through unchanged.
export default function ResponsiveImage({ src, alt, main = false, contain = false, sizes = main ? detail : cards, ...props }) {
  const match = src?.match(/^https:\/\/cdn\.sanity\.io\/images\/[^?]+-(\d+)x(\d+)\.\w+$/);
  let srcSet;
  let fallback = src;
  if (match) {
    const limit = Math.min(Number(match[1]), main ? 1440 : 960);
    const widths = [320, 480, 640, 800, 960, 1200].filter(width => width < limit);
    widths.push(limit);
    const resize = width => `${src}?w=${width}&fit=max&auto=format&q=${main ? 85 : 78}`;
    srcSet = widths.map(width => `${resize(width)} ${width}w`).join(', ');
    if (contain && Number(match[1]) / Number(match[2]) <= 0.8) {
      sizes = main ? portraitDetail : portraitCards;
    }
    fallback = resize(Math.min(limit, main ? 960 : 640));
  }
  return (
    <img loading={main ? 'eager' : 'lazy'} fetchPriority={main ? 'high' : undefined}
      decoding="async" alt={alt} {...props} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={fallback} />
  );
}
