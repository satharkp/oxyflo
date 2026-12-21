import defaults from 'tailwindcss/defaultTheme.js';

// Leave the existing utility names and variants intact. The site wrapper supplies
// only the custom properties that an editor has changed in Studio.
function siteUtilities({ addUtilities, e }) {
  const utilities = {};
  const colours = {
    primary: ['#0e323a'],
    'primary-deep': ['#06171b', '#061a1f', '#08252c', '#092830'],
    'primary-hover': ['#17444d'],
    accent: ['#0995c2', '#078eb7'],
    'accent-text': ['#0785ad', '#076987'],
    'accent-hover': ['#087b9e', '#087fa6', '#0882a9']
  };
  const properties = { text: 'color', bg: 'backgroundColor', border: 'borderColor', accent: 'accentColor', ring: '--tw-ring-color' };
  for (const [token, swatches] of Object.entries(colours)) {
    for (const hex of swatches) {
      for (const [prefix, property] of Object.entries(properties)) {
        utilities['.' + e(prefix + '-[' + hex + ']')] = { [property]: 'var(--of-' + token + ', ' + hex + ')' };
      }
    }
  }
  for (const n of [10, 12, 14, 16, 20, 28]) {
    const space = 'calc(' + defaults.spacing[n] + ' * var(--of-spacing-scale, 1))';
    utilities['.py-' + n] = { paddingTop: space, paddingBottom: space };
  }
  addUtilities(utilities);
}

const sizes = {
  ...defaults.fontSize,
  xs: ['0.8125rem', { lineHeight: '1.25rem' }],
  sm: ['0.9375rem', { lineHeight: '1.5rem' }]
};
const scaled = value => value.endsWith('rem') ? 'calc(' + value + ' * var(--of-text-scale, 1))' : value;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'brand-teal-deep': '#06171b',
        'brand-teal-dark': '#081d22',
        'brand-teal': 'var(--of-primary, #0e323a)',
        'brand-cyan': 'var(--of-accent, #0995c2)',
        'brand-cyan-hover': '#0882a9',
        'brand-cyan-light': '#e6f6fc',
        'brand-teal-soft': '#f0f5f7',
        'brand-bg': '#f8fafb',
        'brand-border': '#d0dfe4',
        surface: '#f8fafb'
      },
      fontSize: Object.fromEntries(Object.entries(sizes).map(([name, [size, { lineHeight }]]) =>
        [name, [scaled(size), { lineHeight: scaled(lineHeight) }]]
      )),
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        serif: ['Georgia', 'serif']
      }
    }
  },
  plugins: [siteUtilities]
};
