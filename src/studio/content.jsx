import { createClient } from '@sanity/client';
import { createContext, useContext, useEffect, useState } from 'react';
import { products as localProducts } from '../data/products';
import { projects as localProjects, projectGallery as localProjectGallery } from '../data/projects';
import { faqs as localFaqs } from '../data/faqs';
import { categoryCards as localCategories } from '../data/productCategoryCards';

const localContent = {
  products: localProducts,
  projects: localProjects,
  projectGallery: localProjectGallery,
  faqs: localFaqs,
  testimonials: [],
  categories: localCategories
};
const emptyContent = {
  products: [],
  projects: [],
  projectGallery: [],
  faqs: [],
  testimonials: [],
  categories: localCategories
};
const ContentContext = createContext(null);
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const client = projectId
  ? createClient({ projectId, dataset, apiVersion: '2026-12-11', useCdn: false, perspective: 'published' })
  : null;

const query = `{
  "categories": *[_type == "productCategory"] | order(order asc) {"id": key, isVisible, title, subtitle, description, "image": image.asset->url, order},
  "products": *[_type == "product" && defined(slug.current)] | order(order asc) {
    "documentId": _id, "id": slug.current, isVisible, name,
    "category": coalesce(categoryRef->key, category),
    "additionalCategories": coalesce(additionalCategoryRefs[]->key, additionalCategories),
    tag, subtitle, badge, overview,
    "image": image.asset->url, "gallery": gallery[].asset->url, imageFit, imageBackground,
    "specs": specs[]{label, value},
    "colors": colors[]{name, hex, coating, "image": image.asset->url},
    idealFor
  },
  "projects": *[_type == "project" && defined(slug.current)] | order(order asc) {
    "id": slug.current, isVisible, title, location, system, "image": image.asset->url, badge, metric, description
  },
  "faqs": *[_type == "faq"] | order(order asc) {"q": question, "a": answer, isVisible},
  "testimonials": *[_type == "testimonial"] | order(order asc) {
    quote, customerName, role, videoUrl, "videoThumbnail": videoThumbnail.asset->url,
    "image": photo.asset->url, isVisible
  }
}`;

export async function loadContent() {
  if (!client) return localContent;
  const result = await client.fetch(query);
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
  const categoryEdits = new Map((result.categories || []).map((item) => [item.id, item]));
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
    products: mergeVisible(localProducts, productEdits, (item) => item.id),
    projects: mergeVisible(localProjects, projectEdits, (item) => item.id),
    projectGallery: mergeVisible(localProjectGallery.filter((item) => visibleProjectIds.has(item.id)), projectEdits, (item) => item.id),
    faqs: mergeVisible(localFaqs, faqEdits, (item) => item.q),
    testimonials: (result.testimonials || []).filter((item) => item.isVisible !== false),
    categories: mergeVisible(localCategories, categoryEdits, (item) => item.id)
  };
}

export function ManagedContentProvider({ children, initialContent }) {
  const [managed, setManaged] = useState(initialContent ?? (client ? emptyContent : localContent));
  const [isLoading, setIsLoading] = useState(Boolean(client && !initialContent));

  useEffect(() => {
    if (!client) return undefined;
    let active = true;
    let requestPending = false;

    const refreshContent = async () => {
      if (requestPending) return;
      requestPending = true;
      try {
        const next = await loadContent();
        if (active) setManaged(next);
      } catch {
        // Keep the last successful snapshot available during an outage.
      } finally {
        requestPending = false;
        if (active) setIsLoading(false);
      }
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refreshContent();
    };

    refreshContent();
    window.addEventListener('focus', refreshContent);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      active = false;
      window.removeEventListener('focus', refreshContent);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, []);

  return <ContentContext.Provider value={{ ...managed, isLoading }}>{children}</ContentContext.Provider>;
}

export function useManagedContent() {
  return useContext(ContentContext) || { ...localContent, isLoading: false };
}
