import { defineField, defineType } from 'sanity';
import { FileText, GalleryHorizontal, LayoutPanelTop, MonitorSmartphone, Palette, Search, SlidersHorizontal } from 'lucide-react';
import { themeFields, themeInitialValue } from './themeSchema.js';
import { homeFields, homeInitialValue } from './homeSchema.js';
import { legalFields, legalInitialValue } from './legalSchema.js';
import { sitePages } from './routes.js';

export function seoField(name, title, group) {
  return defineField({
    name, title, type: 'object', ...(group && { group }),
    options: { collapsible: true, collapsed: !group },
    fields: [
      defineField({ name: 'title', type: 'string', title: 'Search title',
        description: 'Leave blank to use the page title. OxyFlo is added automatically.',
        validation: rule => rule.max(60).warning('Shorter titles are easier to read in search results.') }),
      defineField({ name: 'description', type: 'text', rows: 3, title: 'Meta description',
        description: 'Summarise this page in up to 160 characters. Leave blank for the existing description.',
        validation: rule => rule.max(160) }),
      defineField({ name: 'image', title: 'Social sharing image', description: 'A landscape image works best. Aim for 1200 × 630 pixels.',
        type: 'image', options: { hotspot: true } })
    ]
  });
}

export const websiteSettings = defineType({
  name: 'websiteSettings',
  title: 'Website Design & Settings',
  icon: SlidersHorizontal,
  type: 'document',
  groups: [
    { name: 'theme', title: 'Theme', icon: Palette, default: true },
    { name: 'banners', title: 'Banners', icon: GalleryHorizontal },
    { name: 'sections', title: 'Sections', icon: LayoutPanelTop },
    { name: 'devices', title: 'Devices', icon: MonitorSmartphone },
    { name: 'seo', title: 'SEO', icon: Search },
    { name: 'legal', title: 'Legal pages', icon: FileText }
  ],
  initialValue: { ...themeInitialValue, ...homeInitialValue, ...legalInitialValue },
  fields: [
    ...themeFields, ...homeFields,
    defineField({
      name: 'seo', type: 'object', title: 'Search and sharing', group: 'seo',
      description: 'Choose a page below. To edit a single product or category, open its document in Content and select SEO.',
      fields: sitePages.map(({ key, label }) => seoField(key, label))
    }),
    ...legalFields
  ],
  preview: { select: {}, prepare: () => ({ title: 'Website Design & Settings' }) }
});
