import { policies } from '../data/policies';
import { useRouter } from '../router/Router';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { products as localProducts } from '../data/products';
import { projects as localProjects, projectGallery as localProjectGallery } from '../data/projects';
import { faqs as localFaqs } from '../data/faqs';
import { categoryCards as localCategories } from '../data/productCategoryCards';

const designDefaults = { settings: {}, homeDesign: {}, legalDesign: {} };
const localContent = {
  ...designDefaults,
  products: localProducts,
  projects: localProjects,
  projectGallery: localProjectGallery,
  faqs: localFaqs,
  testimonials: [],
  categories: localCategories
};
const emptyContent = {
  ...designDefaults,
  products: [],
  projects: [],
  projectGallery: [],
  faqs: [],
  testimonials: [],
  categories: []
};
const ContentContext = createContext(null);
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const website = '*[_id == "websiteSettings" && _type == "websiteSettings"][0]';
const queries = {
  settings: website + `{theme, devices, seo, legal{
    privacy{title}, terms{title}, warranty{title}, disclaimer{title}
  }}`,
  homeDesign: website + '{slides, autoplay, slideSeconds, highlights, sections}',
  legalDesign: website + '{legal}',
  categories: `*[_type == "productCategory"] | order(order asc) {"documentId": _id, "id": key, isVisible, seo, title, subtitle, description, "image": image.asset->url, order}`,
  products: `*[_type == "product" && defined(slug.current)] | order(order asc) {
    "documentId": _id, "id": slug.current, isVisible, seo, name,
    "category": coalesce(categoryRef->key, category),
    "additionalCategories": coalesce(additionalCategoryRefs[]->key, additionalCategories),
    tag, subtitle, badge, overview,
    "image": image.asset->url, "gallery": gallery[].asset->url, imageFit, imageBackground,
    "specs": specs[]{label, value},
    "colors": colors[]{name, hex, coating, "image": image.asset->url},
    idealFor
  }`,
  projects: `*[_type == "project" && defined(slug.current)] | order(order asc) {
    "id": slug.current, isVisible, title, location, system, "image": image.asset->url, badge, metric, description
  }`,
  faqs: `*[_type == "faq"] | order(order asc) {"q": question, "a": answer, isVisible}`,
  testimonials: `*[_type == "testimonial"] | order(order asc) {
    quote, customerName, role, videoUrl, "videoThumbnail": videoThumbnail.asset->url,
    "image": photo.asset->url, isVisible
  }`,
};

// Both project views use the same Sanity documents but different local ordering.
const home = ['settings', 'homeDesign', 'products', 'projects', 'faqs', 'testimonials'];
const catalogue = ['settings', 'products', 'categories'];
const projects = ['settings', 'projectGallery'];
const contact = ['settings', 'faqs'];
const legal = ['settings', 'legalDesign'];
const standard = ['settings'];
const none = [];

export function collectionsFor(path) {
  if (path === '/') return home;
  if (path === '/projects') return projects;
  if (path === '/contact') return contact;
  if (path === '/products' || path.startsWith('/products/') || path.startsWith('/product-categories/')) return catalogue;
  if (Object.hasOwn(policies, path)) return legal;
  if (path === '/studio' || path.startsWith('/studio/')) return none;
  return standard;
}

export function selectContent(content, keys) {
  return Object.fromEntries(keys.map(key => [key, content[key]]));
}

async function fetchPublished(keys, signal) {
  const fields = new Set(keys.map(key => key === 'projectGallery' ? 'projects' : key));
  const query = '{' + [...fields].map(key => `"${key}": ${queries[key]}`).join(',') + '}';
  const apiVersion = '2026-12-11';
  if (import.meta.env.SSR) {
    const { createClient } = await import('@sanity/client');
    return createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' }).fetch(query);
  }
  // Only public, published data is needed in the browser. Keep the SDK in Studio.
  const params = new URLSearchParams({ query, perspective: 'published' });
  const response = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?${params}`, { signal });
  if (!response.ok) throw new Error(`Catalogue request failed (${response.status})`);
  return (await response.json()).result;
}

export async function loadContent(keys = Object.keys(localContent), signal) {
  if (!projectId) return localContent;
  const result = await fetchPublished(keys, signal);
  const productEdits = new Map((result.products || []).map((item) => {
    const stableId = item.documentId?.startsWith('product-')
      ? item.documentId.slice('product-'.length)
      : item.id;
    return [stableId, {
      ...Object.fromEntries(Object.entries(item).filter(([, value]) => value !== undefined)),
      // Replace legacy migration notes only while the original wording remains.
      ...(item.overview && { overview: item.overview
        .replace('Wooden type is listed by the client as one of its available stone-coated roofing profiles.', 'Explore the Wooden profile in the OxyFlo stone-coated steel roofing range.')
        .replace('The previous OxyBuild website describes a garden hose pipe designed', 'This kink-resistant garden hose is designed') }),
      ...(item.specs ? { specs: item.specs.map(({ label, value }) => [label, value]) } : {}),
      ...(item.colors ? { colors: item.colors.map((color) => ({ ...color, image: color.image || undefined })) } : {})
    }];
  }));
  const projectEdits = new Map((result.projects || []).map((item) => [item.id, {
    ...item,
    title: item.location ? `${item.title} • ${item.location}` : item.title
  }]));
  const faqEdits = new Map((result.faqs || []).map((item) => [item.q, item]));
  // A Studio rename changes the public key, not the identity of the seeded card.
  const categoryEdits = new Map((result.categories || []).map((item) => {
    const seed = localCategories.find(card => card.documentId === item.documentId);
    // Retire the original one-product copy while preserving subsequent Studio edits.
    if (seed?.id === 'rainwater-gutter' && item.description === 'View the Rainwater Cutter for protecting walls from roof runoff.') {
      return [seed.id, { ...item, description: seed.description }];
    }
    return [seed?.id ?? item.id, item];
  }));
  const mergeVisible = (localItems, edits, getId) => {
    const merged = localItems.filter((item) => edits.get(getId(item))?.isVisible !== false)
      .map((item) => ({ ...item, ...edits.get(getId(item)) }));
    const localIds = new Set(localItems.map(getId));
    for (const [id, item] of edits) {
      if (!localIds.has(id) && item.isVisible !== false) merged.push(item);
    }
    return merged;
  };
  const visibleProjectIds = new Set(
    [...projectEdits].filter(([, item]) => item.isVisible !== false).map(([id]) => id)
  );
  return {
    settings: result.settings || {},
    homeDesign: result.homeDesign || {},
    legalDesign: result.legalDesign || {},
    products: mergeVisible(localProducts, productEdits, (item) => item.id),
    projects: mergeVisible(localProjects, projectEdits, (item) => item.id),
    projectGallery: mergeVisible(localProjectGallery.filter((item) => visibleProjectIds.has(item.id)), projectEdits, (item) => item.id),
    faqs: mergeVisible(localFaqs, faqEdits, (item) => item.q),
    testimonials: (result.testimonials || []).filter((item) => item.isVisible !== false),
    categories: mergeVisible(localCategories, categoryEdits, (item) => item.id)
  };
}

export function ManagedContentProvider({ children, initialContent, preview }) {
  const { path } = useRouter();
  const keys = collectionsFor(path);
  const [managed, setManaged] = useState(initialContent || (projectId ? {} : localContent));
  const [failed, setFailed] = useState(null);
  const lastRequest = useRef(new Map());
  const missing = keys.some(key => !managed[key]);

  useEffect(() => {
    if (!projectId || !keys.length) return;
    const controller = new AbortController();
    const { signal } = controller;
    let pending = false;
    let backupRequest;
    function fillMissing() {
      if (!missing || signal.aborted) return;
      // If a new route needs data during a slow request, show the build snapshot
      // until live results arrive. Never overwrite a newer response.
      backupRequest ??= fetch('/catalogue.json', { signal })
        .then(response => {
          if (!response.ok) throw new Error('Snapshot unavailable');
          return response.json();
        })
        .then(backup => {
          if (!signal.aborted) setManaged(previous => ({ ...backup, ...previous }));
        })
        .catch(() => { if (!signal.aborted) setFailed(keys); });
      return backupRequest;
    }
    async function refresh() {
      // Focus and visibility events frequently arrive together.
      if (pending || Date.now() - (lastRequest.current.get(keys) || 0) < 5000) return;
      pending = true;
      const timer = missing ? setTimeout(fillMissing, 1500) : undefined;
      try {
        const next = await loadContent(keys, signal);
        if (signal.aborted) return;
        lastRequest.current.set(keys, Date.now());
        setManaged(previous => ({ ...previous, ...selectContent(next, keys) }));
        setFailed(null);
      } catch {
        if (signal.aborted) return;
        await fillMissing();
      } finally {
        clearTimeout(timer);
        pending = false;
      }
    }
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    refresh();
    window.addEventListener('focus', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      controller.abort();
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [keys]);

  const isLoading = failed !== keys && missing;
  const settings = { ...managed.settings, ...(keys === home && managed.homeDesign), ...(keys === legal && managed.legalDesign) };
  const content = { ...emptyContent, ...managed, settings, isLoading };
  return <ContentContext.Provider value={preview ? preview(content) : content}>{children}</ContentContext.Provider>;
}

export function useManagedContent() {
  return useContext(ContentContext) || { ...localContent, isLoading: false };
}
