// Shared by Studio's initial value and the public site before any settings are published.
export const sectionNames = {
  hero: 'Banner slider',
  brands: 'Roofing systems strip',
  products: 'Product catalogue',
  technology: 'Roofing technology',
  estimator: 'Roof estimator link',
  testimonials: 'Customer testimonials',
  projects: 'Completed projects',
  about: 'About OxyFlo',
  faq: 'Frequently asked questions',
  contact: 'Contact and sample requests'
};

export const homeInitialValue = {
  slides: [
    {
      _type: 'homeSlide', _key: 'terracotta', stockPhoto: 'terracotta',
      imageAlt: 'A completed home with a terracotta stone-coated roof',
      eyebrow: 'Stone-coated steel roofing',
      title: 'A roof that feels like home.',
      description: 'Explore stone-coated profiles that bring character and a finished look to your roofline.',
      primary: 'Explore roof profiles',
      href: '/products',
      secondary: 'See completed projects',
      secondaryHref: '/projects'
    },
    {
      _type: 'homeSlide', _key: 'multipitch', stockPhoto: 'multipitch',
      imageAlt: 'A Kerala home with a multi-pitch roof',
      eyebrow: 'UPVC roofing sheets',
      title: 'Find the profile that fits your project.',
      description: 'Compare Spanish Wave and Trapezoidal UPVC sheets for residential, commercial, and industrial spaces.',
      primary: 'Compare products',
      href: '/products',
      secondary: 'Ask our team',
      secondaryHref: '/contact'
    },
    {
      _type: 'homeSlide', _key: 'charcoal', stockPhoto: 'charcoal',
      imageAlt: 'A completed home with a dark stone-coated roof',
      eyebrow: 'Plan your roofing project',
      title: 'Start with the right guidance.',
      description: 'Browse roof profiles, get an initial estimate, and talk with Hadhi Aqua Lines about your plans.',
      primary: 'Open roof estimator',
      href: '/estimator',
      secondary: 'Get a quote',
      secondaryHref: '/contact'
    }
  ],
  autoplay: true,
  slideSeconds: 6.5,
  highlights: ['Stone-coated steel', '4-layer UPVC', 'Roofing guidance'],
  sections: Object.keys(sectionNames).map(kind => ({ _type: 'builtInSection', _key: kind, kind, visibility: 'all' }))
};
