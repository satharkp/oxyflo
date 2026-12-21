import { sitePages } from './design/routes';
import { imageUrl } from './design/media';
import { policyFor } from './design/policies';
import { policies } from './data/policies';
import { useManagedContent } from './studio/content';
import { useRouter } from './router/Router';
import { companyContact as contact } from './data/constants';

export const origin = 'https://www.oxyflo.in';
export const pages = {
  ...Object.fromEntries(Object.entries(policies).map(([path, page]) => [path, [page.title, page.description]])),
  '/': ['Stone-Coated Steel & UPVC Roofing Sheets in Kerala', 'Compare OxyFlo roofing sheets for homes and industrial buildings in Kerala. Browse installed roofs, estimate materials and request a quote from Palakkad.'],
  '/products': ['Roofing Sheets, Profiles & Accessories', 'Browse OxyFlo stone-coated steel tiles, four-layer UPVC roofing sheets, ridge fittings and rainwater products. Compare profiles and specifications.'],
  '/technology': ['Stone-Coated Steel vs UPVC Roofing', 'See how the layers of OxyFlo steel and UPVC roofing sheets fit together. Compare materials and choose a roof for your building.'],
  '/estimator': ['Roofing Sheet & Material Estimator', 'Enter your roof area and project details for a preliminary roofing material estimate and profile recommendation from OxyFlo.'],
  '/projects': ['Roofing Projects & Installation Gallery', 'See OxyFlo roofing on completed buildings. Explore roof shapes, colours and installed profiles for inspiration before choosing your sheets.'],
  '/about': ['About OxyFlo & Hadhi Aqua Lines', 'Meet the team behind OxyFlo in Palakkad, Kerala, and learn about our work in steel roofing, UPVC sheets and rainwater management.'],
  '/contact': ['Contact OxyFlo in Palakkad, Kerala', 'Contact Hadhi Aqua Lines in Vallappuzha, Palakkad for roofing quotes, product availability and technical guidance. Find phone, email and address details.']
};

export function safeJson(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export default function Seo() {
  const { path } = useRouter();
  const { products, categories, isLoading, settings } = useManagedContent();
  const product = products.find(p => '/products/' + p.id === path);
  const category = categories.find(c => '/product-categories/' + encodeURIComponent(c.id) === path);
  const item = product || category;
  if (!pages[path] && !item) {
    if (isLoading && !path.startsWith('/studio')) return null;
    return <><title>OxyFlo</title><meta name="robots" content="noindex" /></>;
  }
  const categoryNames = {
    stone: 'Stone-Coated Steel Roofing Profiles',
    upvc: '4-Layer UPVC Roofing Sheets',
    'rainwater-gutter': 'Rainwater Gutters & Garden Hoses'
  };
  const [name, copy] = pages[path] || (product
    ? [product.name, product.overview || product.subtitle]
    : [categoryNames[category.id] || category.title + ' collection', category.description]);
  const page = sitePages.find(entry => entry.path === path);
  const custom = item?.seo || settings.seo?.[page?.key];
  const policy = policyFor(path, settings);
  const heading = custom?.title?.trim() || policy?.title || name;
  const title = /\boxyflo$/i.test(heading) ? heading : heading + ' | OxyFlo';
  const text = (custom?.description?.trim() || policy?.description || copy || 'Explore ' + name + ' from OxyFlo in Kerala. Contact Hadhi Aqua Lines for specifications and availability.').trim();
  const description = text.length > 160 ? text.slice(0,157).replace(/\s+\S*$/, '') + '…' : text;
  const url = origin + path;
  const image = imageUrl(custom?.image, 1200, 630) || new URL(item?.image || '/catalog/pdf1_img_45.jpg', origin).href;
  const org = { '@id': origin + '/#organization' };
  const trail = [['Home', '/']];
  if (item) trail.push(['Products', '/products']);
  if (path !== '/') trail.push([policy?.title || name, path]);
  const graph = [
    { ...org, '@type': 'Organization', name: 'OxyFlo', url: origin + '/',
      logo: origin + '/oxyflo-logo.png', email: contact.email, telephone: contact.customerCareRaw,
      sameAs: [contact.instagram], address: { '@type': 'PostalAddress', streetAddress: 'Kuruvattoor, Vallappuzha',
        addressLocality: 'Palakkad', addressRegion: 'Kerala', postalCode: '679336', addressCountry: 'IN' } },
    { '@type': 'WebSite', '@id': origin + '/#website', name: 'OxyFlo', url: origin + '/', publisher: org },
    { '@type': category || path === '/products' ? 'CollectionPage' : 'WebPage', name: heading, description, url,
      isPartOf: { '@id': origin + '/#website' }, ...(product && { mainEntity: { '@type': 'Product',
        name, description, image, url, brand: { '@type': 'Brand', name: 'OxyFlo' } } }) }
  ];
  if (trail.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([label, route], i) =>
    ({ '@type': 'ListItem', position: i + 1, name: label, item: origin + route })) });
  return <>
    <title>{title}</title>
    <link rel="canonical" href={url} />
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={url} />
    <meta property="og:site_name" content="OxyFlo" />
    <meta property="og:image" content={image} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson({ '@context': 'https://schema.org', '@graph': graph }) }} />
  </>;
}
