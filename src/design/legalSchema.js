import { defineArrayMember, defineField } from 'sanity';
import { safeHref } from './media.js';
import { hasBody, policyFor, policyPages } from './policies.js';

export function richTextField(options) {
  return defineField({
    type: 'array',
    of: [defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Heading', value: 'h2' },
        { title: 'Subheading', value: 'h3' },
        { title: 'Quote', value: 'blockquote' }
      ],
      lists: [
        { title: 'Bulleted list', value: 'bullet' },
        { title: 'Numbered list', value: 'number' }
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' }
        ],
        annotations: [{
          name: 'link', type: 'object', title: 'Link',
          fields: [defineField({
            name: 'href', type: 'string', title: 'Link destination',
            description: 'Use a page path such as /contact or a full HTTPS address.',
            validation: rule => rule.required().custom(value =>
              !!safeHref(value) || 'Enter a page path or HTTPS address.')
          })]
        }]
      }
    })],
    ...options
  });
}

export const legalInitialValue = {
  legal: Object.fromEntries(policyPages.map(({ path, key }) => [key, policyFor(path)]))
};

export const legalFields = [
  defineField({
    name: 'legal', title: 'Legal pages', group: 'legal', type: 'object',
    description: 'Choose a policy to edit. The website adds the company contact details below the text.',
    fields: policyPages.map(({ key, label, path }) => defineField({
      name: key, type: 'object', title: label, description: path,
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({
          name: 'title', type: 'string', title: 'Page title',
          validation: rule => rule.required().max(90)
        }),
        defineField({
          name: 'description', type: 'text', rows: 3, title: 'Introduction',
          validation: rule => rule.required()
        }),
        richTextField({
          name: 'body', title: 'Policy text',
          description: 'Choose Heading to start a new section. Select words to format them or add a link.',
          validation: rule => rule.required().custom(blocks => hasBody(blocks) || 'Add the policy text.')
        })
      ]
    }))
  })
];
