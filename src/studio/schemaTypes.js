import { testimonialLink } from '../components/testimonials/testimonialLink.js';
import { websiteSettings, seoField } from '../design/settingsSchema.js';
import { defineType, defineField } from 'sanity';

function contentPreview(fields) {
  return {
    select: { ...fields, isVisible: 'isVisible' },
    prepare({ title, subtitle, media, isVisible }) {
      const status = isVisible === false ? 'Hidden from website' : '';
      return { title, media, subtitle: [status, subtitle].filter(Boolean).join(' · ') };
    }
  };
}

const productCategory = defineType({
  name: 'productCategory',
  title: 'Product category',
  type: 'document',
  groups: [{ name: 'details', title: 'Details', default: true }, { name: 'seo', title: 'SEO' }],
  fields: [
    defineField({
      group: 'details',
      name: 'key',
      title: 'Category key',
      type: 'string',
      description: 'A unique lowercase ID for this category, for example: solar-roofing. Use this key to assign products to this group.',
      validation: (rule) => rule.required().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).custom(async (value, context) => {
        if (!value) return true;
        const documentId = context.document?._id?.replace(/^drafts\./, '');
        if (!documentId) return true;
        const client = context.getClient({ apiVersion: '2026-12-11' });
        const duplicate = await client.fetch(
          '*[_type == "productCategory" && key == $key && !(_id in [$id, $draftId])][0]._id',
          { key: value, id: documentId, draftId: 'drafts.' + documentId }
        );
        return duplicate ? 'This category key is already in use.' : true;
      })
    }),
    defineField({ group: 'details', name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the category card. Click Publish to apply changes.', initialValue: true }),
    defineField({ group: 'details', name: 'title', title: 'Card title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ group: 'details', name: 'subtitle', title: 'Short label', type: 'string' }),
    defineField({ group: 'details', name: 'description', title: 'Card description', type: 'text', rows: 3 }),
    defineField({ group: 'details', name: 'image', title: 'Card image', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ group: 'details', name: 'order', title: 'Display order', type: 'number', initialValue: 100 }),
    seoField('seo', 'Search and sharing', 'seo')
  ],
  preview: contentPreview({ title: 'title', subtitle: 'subtitle', media: 'image' })
});

const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'details', title: 'Details', default: true },
    { name: 'photos', title: 'Photos' },
    { name: 'specs', title: 'Specs & colours' },
    { name: 'seo', title: 'SEO' }
  ],
  fields: [
    defineField({ name: 'name', group: 'details', title: 'Product name', type: 'string', description: 'This name appears on the website product cards and detail page.', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', group: 'details', title: 'Page address', type: 'slug', description: 'This controls the product page URL. Keep it unchanged when only correcting the display name.', options: { source: 'name', maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({
      name: 'categoryRef',
      group: 'details',
      title: 'Primary category',
      type: 'reference',
      to: [{ type: 'productCategory' }],
      description: 'Choose the category card this product belongs to. Create and publish a category first if it is not listed.'
    }),
    defineField({ name: 'category', title: 'Legacy category key', type: 'string', hidden: true }),
    defineField({
      name: 'additionalCategoryRefs',
      title: 'Also show under categories',
      type: 'array',
      hidden: true,
      description: 'Optional: choose other category cards that should also include this product.',
      of: [{ type: 'reference', to: [{ type: 'productCategory' }] }]
    }),
    defineField({ name: 'additionalCategories', title: 'Legacy additional category keys', type: 'array', hidden: true, of: [{ type: 'string' }] }),
    defineField({ name: 'isVisible', group: 'details', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the product. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'tag', group: 'details', title: 'Short label', type: 'string' }),
    defineField({ name: 'subtitle', group: 'details', title: 'Subtitle', type: 'string' }),
    defineField({ name: 'badge', group: 'details', title: 'Badge', type: 'string' }),
    defineField({ name: 'overview', group: 'details', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'image', group: 'photos', title: 'Main product photo', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: 'gallery', group: 'photos', title: 'Additional product photos', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'imageFit', group: 'photos', title: 'Image fit', type: 'string', options: { list: [{ title: 'Fit entire product', value: 'contain' }, { title: 'Fill image area', value: 'cover' }] } }),
    defineField({ name: 'imageBackground', group: 'photos', title: 'Image background color', type: 'string' }),
    defineField({ name: 'specs', group: 'specs', title: 'Specifications', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'label', title: 'Label', type: 'string' }), defineField({ name: 'value', title: 'Value', type: 'string' })] }] }),
    defineField({ name: 'colors', group: 'specs', title: 'Available colors', type: 'array', description: 'Open each color to set its name, swatch, photo, and its own PVDF coating status.', of: [{ type: 'object', fields: [
      defineField({ name: 'name', title: 'Color name', type: 'string' }),
      defineField({ name: 'hex', title: 'Swatch color (hex)', type: 'string' }),
      defineField({ name: 'coating', title: 'PVDF coating', type: 'string', description: 'Choose the coating status for this color only.', options: { list: [{ title: 'PVDF coated', value: 'PVDF coated' }, { title: 'No PVDF coating', value: 'No PVDF coating' }] } }),
      defineField({ name: 'image', title: 'Color product photo', type: 'image', options: { hotspot: true } })
    ] }] }),
    defineField({ name: 'idealFor', group: 'specs', title: 'Ideal for', type: 'string' }),
    defineField({ name: 'order', group: 'details', title: 'Display order', type: 'number', initialValue: 100 }),
    seoField('seo', 'Search and sharing', 'seo')
  ],
  preview: contentPreview({ title: 'name', subtitle: 'categoryRef.title', media: 'image' })
});

const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Project title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', title: 'Content key', type: 'slug', options: { source: 'title', maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the project. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'system', title: 'Roofing product used', type: 'string' }),
    defineField({ name: 'image', title: 'Project photo', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: 'badge', title: 'Short label', type: 'string' }),
    defineField({ name: 'metric', title: 'Project detail (optional)', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: contentPreview({ title: 'title', subtitle: 'location', media: 'image' })
});

const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the FAQ. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: contentPreview({ title: 'question' })
});

const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Customer quote', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the testimonial. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'customerName', title: 'Customer name', type: 'string', description: 'Use the client’s name as they want it shown publicly.', validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: 'Role or location', type: 'string', description: 'Optional client detail, such as Homeowner • Kochi.' }),
    defineField({ name: 'photo', title: 'Customer or project photo (optional)', type: 'image', description: 'Optional portrait or project photo. You can choose a separate image for the link below.', options: { hotspot: true } }),
    defineField({
      name: 'videoUrl', title: 'Testimonial link (optional)', type: 'url',
      description: 'Paste the full web address of an Instagram Reel, YouTube video, Facebook post, review or any other web page. Visitors open it in a new tab.',
      validation: rule => rule.uri({ scheme: ['http', 'https'] }).custom(value =>
        !value || !!testimonialLink(value) || 'Enter a full web link beginning with https:// or http://.')
    }),
    defineField({
      name: 'videoThumbnail', title: 'Link preview image (optional)', type: 'image',
      description: 'Upload a landscape image for the link. Leave blank to use the customer or project photo.',
      options: { hotspot: true }
    }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: contentPreview({ title: 'customerName', subtitle: 'role', media: 'photo' })
});

export const schemaTypes = [productCategory, product, project, faq, testimonial, websiteSettings];
