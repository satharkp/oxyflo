import { defineArrayMember, defineField } from 'sanity';
import { GalleryHorizontal, LayoutPanelTop, PanelLeft } from 'lucide-react';
import { sectionNames } from './homeDefaults.js';
import { richTextField } from './legalSchema.js';
import { safeHref } from './media.js';

export { homeInitialValue } from './homeDefaults.js';

const options = labels => ({ list: Object.entries(labels).map(([value, title]) => ({ value, title })) });
const visibilityLabels = { all: 'All screens', mobile: 'Mobile only', desktop: 'Desktop only', hidden: 'Hidden' };
const visibility = defineField({
  name: 'visibility', title: 'Show on', type: 'string', initialValue: 'all', options: options(visibilityLabels)
});

function button(label, destination, title) {
  return [
    defineField({
      name: label, type: 'string', title: title + ' label',
      validation: rule => rule.max(50).custom((value, { parent }) =>
        !parent?.[destination] || !!value?.trim() || 'Add a button label or clear its link.')
    }),
    defineField({
      name: destination, type: 'string', title: title + ' link',
      description: 'Use a page path such as /products or a full HTTPS address.',
      validation: rule => rule.custom((value, { parent }) => {
        if (!value && !parent?.[label]) return true;
        return !!safeHref(value) || 'Enter a page path or HTTPS address for this button.';
      })
    })
  ];
}

const slide = defineArrayMember({
  name: 'homeSlide', title: 'Banner', type: 'object', icon: GalleryHorizontal,
  initialValue: { stockPhoto: 'terracotta' },
  fields: [
    defineField({ name: 'title', title: 'Headline', type: 'string', validation: rule => rule.required().max(100) }),
    defineField({ name: 'eyebrow', title: 'Label above the headline', type: 'string', validation: rule => rule.max(60) }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3, validation: rule => rule.max(240) }),
    defineField({
      name: 'stockPhoto', title: 'OxyFlo photo', type: 'string',
      options: options({ terracotta: 'Terracotta roof', multipitch: 'Multi-pitch roof', charcoal: 'Charcoal roof' }),
      hidden: ({ parent }) => !!parent?.image?.asset
    }),
    defineField({
      name: 'image', title: 'Custom photo', type: 'image', options: { hotspot: true },
      description: 'Use a landscape photo. Remove it to go back to the selected OxyFlo photo.'
    }),
    defineField({
      name: 'mobileImage', title: 'Mobile photo', type: 'image', options: { hotspot: true },
      description: 'Optional portrait version for small screens. Choose the same subject as the main photo.'
    }),
    defineField({
      name: 'imageAlt', title: 'Photo description', type: 'string',
      description: 'Describe the photo for people using screen readers.',
      validation: rule => rule.required()
    }),
    ...button('primary', 'href', 'Main button'),
    ...button('secondary', 'secondaryHref', 'Second button')
  ],
  preview: {
    select: { title: 'title', subtitle: 'eyebrow', media: 'image' }
  }
});

const builtIn = defineArrayMember({
  name: 'builtInSection', title: 'Existing section', type: 'object', icon: LayoutPanelTop,
  fields: [
    defineField({ name: 'kind', title: 'Section', type: 'string', options: options(sectionNames), validation: rule => rule.required() }),
    visibility
  ],
  preview: {
    select: { kind: 'kind', visibility: 'visibility' },
    prepare: ({ kind, visibility }) => ({ title: sectionNames[kind] || 'Choose a section', subtitle: visibilityLabels[visibility] })
  }
});

const custom = defineArrayMember({
  name: 'customSection', title: 'Custom section', type: 'object', icon: PanelLeft,
  fields: [
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: rule => rule.required() }),
    visibility,
    defineField({ name: 'eyebrow', title: 'Label above the heading', type: 'string' }),
    richTextField({ name: 'body', title: 'Text' }),
    defineField({ name: 'image', title: 'Photo', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'imageAlt', title: 'Photo description', type: 'string',
      hidden: ({ parent }) => !parent?.image?.asset,
      validation: rule => rule.custom((alt, { parent }) => !parent?.image?.asset || !!alt?.trim() || 'Describe the photo for screen readers.')
    }),
    defineField({
      name: 'layout', title: 'Desktop layout', type: 'string', initialValue: 'left',
      options: options({ left: 'Photo on the left', right: 'Photo on the right', centre: 'Centred feature' })
    }),
    defineField({
      name: 'mobileLayout', title: 'Mobile layout', type: 'string', initialValue: 'above',
      options: options({ above: 'Photo above text', below: 'Photo below text', none: 'Text only' })
    }),
    ...button('primary', 'href', 'Button')
  ],
  preview: {
    select: { title: 'title', visibility: 'visibility', media: 'image' },
    prepare: ({ title, visibility, media }) => ({ title, subtitle: visibilityLabels[visibility], media })
  }
});

export const homeFields = [
  defineField({
    name: 'slides', title: 'Homepage banners', group: 'banners', type: 'array', of: [slide],
    description: 'Drag to reorder. Use one banner for a still image. Hide the slider in Sections to remove it from the homepage.',
    validation: rule => rule.min(1).max(8)
  }),
  defineField({ name: 'autoplay', title: 'Rotate banners automatically', group: 'banners', type: 'boolean' }),
  defineField({
    name: 'slideSeconds', title: 'Seconds per banner', group: 'banners', type: 'number',
    description: 'Choose between 3 and 30 seconds. Visitors who prefer reduced motion always control the slider manually.',
    hidden: ({ document }) => document?.autoplay === false,
    validation: rule => rule.min(3).max(30)
  }),
  defineField({
    name: 'highlights', title: 'Highlights below the buttons', group: 'banners',
    type: 'array', of: [{ type: 'string' }], validation: rule => rule.max(5)
  }),
  defineField({
    name: 'sections', title: 'Homepage sections', group: 'sections', type: 'array', of: [builtIn, custom],
    description: 'Drag sections into the order you want. Open one to change its visibility or add a custom section with text, a photo and a button.',
    validation: rule => rule.min(1).custom(items => {
      if (!items) return true;
      const kinds = items.filter(item => item?._type === 'builtInSection' && item.kind).map(item => item.kind);
      if (new Set(kinds).size !== kinds.length) return 'Use each existing section once. Custom sections can be repeated.';
      for (const device of ['mobile', 'desktop']) {
        if (!items.some(item => !item?.visibility || item.visibility === 'all' || item.visibility === device)) {
          return 'Keep at least one section visible on ' + device + '.';
        }
      }
      return true;
    })
  })
];
