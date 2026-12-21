import { defineField } from 'sanity';

const deviceDefaults = { textScale: 100, headingScale: 100, sectionSpacing: 100 };

export const themeInitialValue = {
  theme: { primaryColor: '#0e323a', accentColor: '#0995c2', bodyFont: 'inter', headingFont: 'inter' },
  devices: {
    mobile: { ...deviceDefaults, gutter: 0 },
    desktop: { ...deviceDefaults, contentWidth: 1380 }
  }
};

function colour(name, title, description) {
  return defineField({
    name, title, description, type: 'string',
    validation: rule => rule.regex(/^#[a-f\d]{6}$/i).error('Use a six-digit hex colour, such as #0995c2.')
  });
}

function font(name, title) {
  return defineField({
    name, title, type: 'string',
    options: {
      list: [
        { title: 'Inter · OxyFlo default', value: 'inter' },
        { title: 'System sans · Device default', value: 'system' },
        { title: 'Georgia · Serif', value: 'georgia' },
        { title: 'Trebuchet MS · Humanist sans', value: 'trebuchet' }
      ]
    }
  });
}

function choice(name, title, options) {
  return defineField({
    name, title, type: 'number',
    options: { list: options.map(([value, label]) => ({ value, title: label })) },
    validation: rule => rule.custom(value => value == null || options.some(([v]) => v === value) || 'Choose one of the listed sizes.')
  });
}

function device(mobile) {
  return defineField({
    name: mobile ? 'mobile' : 'desktop', type: 'object',
    title: mobile ? 'Mobile' : 'Desktop & tablet',
    description: mobile ? 'For screens below 768 px wide.' : 'For screens 768 px wide and above.',
    options: { collapsible: true, collapsed: false },
    fields: [
      choice('headingScale', 'Heading size', [[90, 'Compact · 90%'], [100, 'Default · 100%'], [110, 'Large · 110%']]),
      choice('textScale', 'Body text size', [[95, 'Compact · 95%'], [100, 'Default · 100%'], [110, 'Large · 110%']]),
      choice('sectionSpacing', 'Space above and below sections', [[75, 'Compact · 75%'], [100, 'Default · 100%'], [125, 'Airy · 125%']]),
      mobile
        ? choice('gutter', 'Page margins', [[0, 'Use each section’s default'], [12, 'Narrow · 12 px'], [20, 'Medium · 20 px'], [28, 'Wide · 28 px']])
        : choice('contentWidth', 'Maximum section width', [[1120, 'Compact · 1120 px'], [1380, 'Default · 1380 px'], [1560, 'Wide · 1560 px']])
    ]
  });
}

export const themeFields = [
  defineField({
    name: 'theme', type: 'object', title: 'Colours & typography', group: 'theme',
    description: 'Choose colours with enough contrast against white. Preview a heading and a button before publishing.',
    fields: [
      colour('primaryColor', 'Primary colour', 'Used for headings, dark backgrounds and key buttons. The OxyFlo default is #0e323a.'),
      colour('accentColor', 'Accent colour', 'Used for links, highlights and calls to action. The OxyFlo default is #0995c2.'),
      font('headingFont', 'Heading font'),
      font('bodyFont', 'Body font')
    ]
  }),
  defineField({
    name: 'devices', type: 'object', title: 'Responsive layout', group: 'devices',
    description: 'Adjust the main content area for each screen size. Navigation keeps its original spacing and text size.',
    fields: [device(true), device(false)]
  })
];
