import { defineType, defineField } from 'sanity';

const productCategory = defineType({
  name: 'productCategory',
  title: 'Product Category Cards',
  type: 'document',
  fields: [
    defineField({ name: 'key', title: 'Category key', type: 'string', description: 'Keep this key unchanged so the card stays connected to its product group.', options: { list: [{ title: 'Stone-Coated Steel', value: 'stone' }, { title: 'UPVC 4-Layer Composites', value: 'upvc' }, { title: 'Rainwater Cutter', value: 'rainwater-cutter' }] }, validation: (rule) => rule.required() }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the category card. Click Publish to apply changes.', initialValue: true }),
    defineField({ name: 'title', title: 'Card title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'subtitle', title: 'Short label', type: 'string' }),
    defineField({ name: 'description', title: 'Card description', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Card image', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: { select: { title: 'title', subtitle: 'subtitle', media: 'image' } }
});

const product = defineType({
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Product name', type: 'string', description: 'This name appears on the website product cards and detail page.', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', title: 'Page address', type: 'slug', description: 'This controls the product page URL. Keep it unchanged when only correcting the display name.', options: { source: 'name', maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: 'category', title: 'Primary category', type: 'string', options: { list: [{ title: 'Stone-Coated Steel', value: 'stone' }, { title: 'UPVC 4-Layer Composites', value: 'upvc' }, { title: 'Rainwater Cutter', value: 'rainwater-cutter' }, { title: 'Accessories / Other', value: 'accessories' }] }, validation: (rule) => rule.required() }),
    defineField({ name: 'additionalCategories', title: 'Also show under categories', type: 'array', description: 'Use for products such as ridge fittings that belong with more than one roofing type.', of: [{ type: 'string', options: { list: [{ title: 'Stone-Coated Steel', value: 'stone' }, { title: 'UPVC 4-Layer Composites', value: 'upvc' }, { title: 'Rainwater Cutter', value: 'rainwater-cutter' }] } }] }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the product. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'tag', title: 'Short label', type: 'string' }),
    defineField({ name: 'subtitle', title: 'Subtitle', type: 'string' }),
    defineField({ name: 'badge', title: 'Badge', type: 'string' }),
    defineField({ name: 'overview', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'image', title: 'Main product photo', type: 'image', options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: 'gallery', title: 'Additional product photos', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] }),
    defineField({ name: 'imageFit', title: 'Image fit', type: 'string', options: { list: [{ title: 'Fit entire product', value: 'contain' }, { title: 'Fill image area', value: 'cover' }] } }),
    defineField({ name: 'imageBackground', title: 'Image background color', type: 'string' }),
    defineField({ name: 'specs', title: 'Specifications', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'label', title: 'Label', type: 'string' }), defineField({ name: 'value', title: 'Value', type: 'string' })] }] }),
<<<<<<< HEAD
    defineField({ name: 'colors', title: 'Available colors', type: 'array', description: 'Open each color to set its name, swatch, photo, and its own PVDF coating status.', of: [{ type: 'object', fields: [
      defineField({ name: 'name', title: 'Color name', type: 'string' }),
      defineField({ name: 'hex', title: 'Swatch color (hex)', type: 'string' }),
      defineField({ name: 'coating', title: 'PVDF coating', type: 'string', description: 'Choose the coating status for this color only.', options: { list: [{ title: 'PVDF coated', value: 'PVDF coated' }, { title: 'No PVDF coating', value: 'No PVDF coating' }] } }),
=======
    defineField({ name: 'colors', title: 'Available colors', type: 'array', of: [{ type: 'object', fields: [
      defineField({ name: 'name', title: 'Color name', type: 'string' }),
      defineField({ name: 'hex', title: 'Swatch color (hex)', type: 'string' }),
      defineField({ name: 'coating', title: 'PVDF coating', type: 'string', description: 'Set the PVDF coating status for this color.', options: { list: [{ title: 'PVDF coated', value: 'PVDF coated' }, { title: 'No PVDF coating', value: 'No PVDF coating' }] } }),
>>>>>>> 98531f9 (CORS resloved)
      defineField({ name: 'image', title: 'Color product photo', type: 'image', options: { hotspot: true } })
    ] }] }),
    defineField({ name: 'idealFor', title: 'Ideal for', type: 'string' }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: { select: { title: 'name', media: 'image' } }
});

const project = defineType({
  name: 'project',
  title: 'Projects',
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
  preview: { select: { title: 'title', subtitle: 'location', media: 'image' } }
});

const faq = defineType({
  name: 'faq',
  title: 'FAQs',
  type: 'document',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the FAQ. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'answer', title: 'Answer', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: { select: { title: 'question' } }
});

const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({ name: 'quote', title: 'Customer quote', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'isVisible', title: 'Show on website', type: 'boolean', description: 'Turn this off to hide the testimonial. Click Publish after editing to apply changes.', initialValue: true }),
    defineField({ name: 'customerName', title: 'Customer name', type: 'string', description: 'Use the client’s name as they want it shown publicly.', validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: 'Role or location', type: 'string', description: 'Optional client detail, such as Homeowner • Kochi.' }),
    defineField({ name: 'photo', title: 'Customer or project photo (optional)', type: 'image', description: 'Optional portrait or project photo. The video thumbnail is a separate field.', options: { hotspot: true } }),
    defineField({ name: 'videoUrl', title: 'YouTube video link (optional)', type: 'url', description: 'Paste the full YouTube video link. Clicking the thumbnail on the website opens this video.', validation: (rule) => rule.custom((value) => !value || /^(https?:\/\/)?([\w-]+\.)?(youtube\.com|youtu\.be)\//i.test(value) || 'Enter a YouTube link.') }),
    defineField({ name: 'videoThumbnail', title: 'Video thumbnail (optional)', type: 'image', description: 'Upload a landscape image to use as the clickable video preview.', options: { hotspot: true } }),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 100 })
  ],
  preview: { select: { title: 'customerName', subtitle: 'role', media: 'photo' } }
});

export const schemaTypes = [productCategory, product, project, faq, testimonial];
