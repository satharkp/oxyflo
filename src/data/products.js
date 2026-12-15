const stoneSheetSpecs = [
  ['Sheet Size', '1340 × 420 mm (approximately 6 sq ft)'],
  ['Sheet Thickness', '0.5 mm AZ150'],
  ['Bottom Coating', 'PVDF coating']
];

export const products = [
  // --- STONE-COATED STEEL SERIES (Auxylite & AuxyShield) ---
  {
    id: 'roman-series',
    category: 'stone',
    tag: 'Stone-Coated Roofing Sheet • Roman Type',
    name: 'Roman Type Stone-Coated Roofing Sheet',
    subtitle: 'Auxylite & AuxyShield • Classical Barrel Wave Profile',
    image: '/catalog/roman-blend-red.jpg',
    imageFit: 'contain',
    imageBackground: '#f8f2ed',
    badge: 'Flagship Design',
    overview: 'Merges the timeless elegance of traditional Mediterranean curved barrel tile with the unbreakable strength of Galvalume steel and natural volcanic basalt granules. Designed for luxury villas, resort suites, and high-end Kerala residences.',
    specs: [
      ...stoneSheetSpecs,
      ['Substrate', 'High-Strength Steel Core with Dual Al-Zn Alloy Coating'],
      ['Coating System', 'Auxylite (Polyurethane) & AuxyShield (PVDF Armor)'],
      ['Surface Stone', 'Natural Volcanic Basalt Granules + Clear Acrylic Overglaze'],
      ['Total Layers', 'Official 9-Layer Integrated Composite System'],
      ['Fire & Wind', 'Class A Fire-Resistant & 180+ mph Hurricane Wind Lock'],
      ['Sound Buffer', 'Suppresses tropical torrential raindrop resonance'],
      ['Warranty', '10-Year Official Performance Warranty']
    ],
    colors: [
      { name: 'Blend Red', hex: '#8B2500', image: '/catalog/roman-blend-red.jpg' },
      { name: 'Roman Red', hex: '#A52A2A', image: '/catalog/roman-roman-red.jpg' },
      { name: 'Blend Blue', hex: '#1E3F66', image: '/catalog/roman-blend-blue.jpg' },
      { name: 'Copper Crust', hex: '#B87333', image: '/catalog/roman-copper-crust.jpg' }
    ],
    idealFor: 'Luxury residential villas, heritage estates, tropical coastal resorts, European facades'
  },
  {
    id: 'bond-series',
    category: 'stone',
    tag: 'Stone-Coated Roofing Sheet • New Bond Type',
    name: 'New Bond Type Stone-Coated Roofing Sheet',
    subtitle: 'Auxylite & AuxyShield • Clean Contemporary Step-Lap Profile',
    image: '/catalog/bond-grey.jpg',
    imageFit: 'contain',
    imageBackground: '#f8f2ed',
    badge: 'Architectural Choice',
    overview: 'Delivers a balanced combination of modern strength, refined architectural style, and ultimate roofline versatility with crisp, well-defined step-lap contours that elevate contemporary elevations.',
    specs: [
      ...stoneSheetSpecs,
      ['Substrate', 'Aluminium-Zinc Alloy Coated High-Tensile Structural Steel'],
      ['Coating System', 'Auxylite (Polyurethane) / AuxyShield (PVDF Weather Shield)'],
      ['Surface Finish', 'Ceramic Sintered Basalt Mineral Granules'],
      ['Thermal Shield', 'High Solar Reflectivity Deflecting Radiant Tropical Heat'],
      ['Structure Weight', 'Lightweight design (Up to 80% lighter than clay tile)'],
      ['Corrosion Life', 'Zero Rusting at Seams, Fasteners, & Cut Edges'],
      ['Warranty', '10-Year Full Performance Warranty']
    ],
    colors: [
      { name: 'Bond Grey', hex: '#5A5D64', image: '/catalog/bond-grey.jpg' },
      { name: 'Bond Red', hex: '#8A2525', image: '/catalog/bond-red.jpg' },
      { name: 'Bond Green', hex: '#2E5638', image: '/catalog/bond-green.jpg' },
      { name: 'Bond Black · No PVDF', hex: '#1F2022', image: '/catalog/bond-black.jpg' },
      { name: 'Matrix Brown', hex: '#4E3629', image: '/catalog/bond-matrix-brown.jpg' }
    ],
    idealFor: 'Modern luxury homes, multi-pitch villas, corporate offices, coastal properties'
  },
  {
    id: 'shingle-series',
    category: 'stone',
    tag: 'Stone-Coated Roofing Sheet • Shingle Type',
    name: 'Shingle Type Stone-Coated Roofing Sheet',
    subtitle: 'Auxylite & AuxyShield • Textured Shingle Profile',
    image: '/catalog/shingle-alpine-green.jpg',
    imageFit: 'contain',
    imageBackground: '#f8f2ed',
    badge: '7 Designer Tones',
    overview: 'Captures the authentic, textured three-dimensional relief of classic wood shake and natural slate shingles, paired with the permanent weather-tight lock of 9-layer stone-shielded steel.',
    specs: [
      ...stoneSheetSpecs,
      ['Substrate', 'Galvalume Dual-Sided Al-Zn Alloy Coated Core'],
      ['Surface Coating', 'Weather-Fast Basalt Granules with Protective Acrylic Glaze'],
      ['Coating System', 'Auxylite & AuxyShield High-Durability Formulations'],
      ['Weather Rating', 'Engineered for Heavy Monsoon, Hail, & Extreme Thermal Cycles'],
      ['Interlock Design', 'Multi-Tab Overlap Eliminates Wind Driven Rain Siphonage'],
      ['Acoustics', 'Silent During Heavy Torrential Monsoon Downpours'],
      ['Warranty', '10-Year Full Guarantee by Hadhi Aqua Lines']
    ],
    colors: [
      { name: 'Alpine Green', hex: '#234E35', image: '/catalog/shingle-alpine-green.jpg' },
      { name: 'Ruby Red', hex: '#7A1C1C', image: '/catalog/shingle-ruby-red.jpg' },
      { name: 'Peacock Blue', hex: '#114B5F', image: '/catalog/shingle-peacock-blue.jpg' },
      { name: 'Castle Brown', hex: '#4B382A', image: '/catalog/shingle-castle-brown.jpg' },
      { name: 'Royal Red Black', hex: '#3E1C1C', image: '/catalog/shingle-royal-red-black.jpg' },
      { name: 'Charcoal Black', hex: '#222326', image: '/catalog/shingle-charcoal-black.jpg' },
      { name: 'Charcoal Blend', hex: '#3B3D43', image: '/catalog/shingle-charcoal-blend.jpg' }
    ],
    idealFor: 'Colonial, European & Contemporary aesthetic homes, clubhouse roofs, sloping elevations'
  },
  {
    id: 'wooden-series',
    category: 'stone',
    tag: 'Stone-Coated Steel • Wooden Type',
    name: 'Wooden Type Stone-Coated Roofing Sheet',
    subtitle: 'Wood-inspired stone-coated profile',
    image: '/catalog/pdf1_img_44.jpg',
    badge: 'Stone-Coated Profile',
    overview: 'Wooden type is listed by the client as one of its available stone-coated roofing profiles. Contact the team to confirm current finish, colour, and availability.',
    specs: [
      ...stoneSheetSpecs,
      ['Profile', 'Wooden type stone-coated roofing sheet']
    ],
    colors: [],
    idealFor: 'Projects seeking a wood-inspired stone-coated roof finish'
  },
  {
    id: 'tudor-series',
    category: 'stone',
    tag: 'Stone-Coated Steel • Tudor Series',
    name: 'Tudor Series Architectural Tile',
    subtitle: 'Auxylite & AuxyShield • Bold English Slate Profile',
    image: '/catalog/tudor-blue-rock.jpg',
    imageFit: 'contain',
    imageBackground: '#f8f2ed',
    badge: 'Distinctive Heritage',
    overview: 'A bold profile with rich, distinctive character inspired by traditional European castle roofing. Provides striking shadow lines and exceptional structural rigidity against heavy winds.',
    specs: [
      ...stoneSheetSpecs,
      ['Substrate', 'High-Tensile Cold-Rolled Steel Core with Al-Zn Alloy Barrier'],
      ['Coating System', 'AuxyShield PVDF + Auxylite Primer Protective Matrix'],
      ['Surface Texture', 'Deep Volcanic Basalt Mineral Rock Coating'],
      ['Color Formulation', 'Signature Blue Rock Architectural Tone'],
      ['Wind Resistance', 'Horizontal Concealed Fastener Locking System'],
      ['Maintenance', '100% Maintenance-Free, Zero Moss or Algae Adhesion'],
      ['Warranty', '10-Year Comprehensive Performance Warranty']
    ],
    colors: [
      { name: 'Blue Rock', hex: '#2A3C4D', image: '/catalog/tudor-blue-rock.jpg' }
    ],
    idealFor: 'Heritage restorations, high-pitch sloping roofs, hillside residences, boutique resorts'
  },

  // --- UPVC MULTI-LAYER COMPOSITE SHEETS ---
  {
    id: 'upvc-spanish-wave',
    category: 'upvc',
    tag: 'UPVC 4-Layer Composite • Spanish Wave',
    name: 'UPVC Spanish Wave Profile Roofing Sheet',
    subtitle: 'Co-Extruded 4-Layer Heat & Sound Proof Structural Sheet',
    image: '/catalog/oxybuild-upvc-spanish-green.webp',
    badge: 'Kerala Top Choice',
    overview: 'Authentic Spanish tile architectural wave design with 28mm wave height. Engineered with a co-extruded ASA outer layer for complete heat deflection, 100% rust-proof longevity, and acoustic dampening.',
    specs: [
      ['Wave Height', '28 mm Precision Formed Wave'],
      ['Actual Width', '1,050 mm Overall Sheet Width'],
      ['Effective Width', '960 mm Usable Installed Coverage'],
      ['Purlin Spacing', '66 cm Recommended Support Spacing'],
      ['Sheet Thickness', '2.3 mm / 2.5 mm Heavy Duty Composite'],
      ['5 Pillars', '100% Quality, 4-Layer, Heat Protection, Rust Proof, Sound Proof'],
      ['Warranty', '10-Year Official Factory Warranty']
    ],
    colors: [
      { name: 'Green', hex: '#2A6F45' },
      { name: 'Orange (Terracotta)', hex: '#D35400' },
      { name: 'Grey', hex: '#636E72' },
      { name: 'Brown', hex: '#5D4037' }
    ],
    idealFor: 'Residential terrace roofs, car porches, verandas, coastal homes, agro-industrial sheds'
  },
  {
    id: 'upvc-trapezoidal',
    category: 'upvc',
    tag: 'UPVC 4-Layer Composite • Trapezoidal',
    name: 'UPVC Trapezoidal Roofing Sheet',
    subtitle: '25 mm trapezoidal profile • Available in 2.3 mm and 2.5 mm thicknesses',
    image: '/catalog/oxybuild-upvc-trapezoidal-grey-clean.jpg',
    imageFit: 'contain',
    imageBackground: '#f8f2ed',
    badge: 'Custom Lengths',
    overview: 'The trapezoidal UPVC sheet has a 25 mm profile and is available in 2.3 mm and 2.5 mm thicknesses. The client’s previous product listing highlights precision cutting to reduce material waste and easy cutting and handling.',
    specs: [
      ['Wave Height', '25 mm'],
      ['Sheet Thickness', '2.3 mm / 2.5 mm'],
      ['Cutting', 'Precision cutting with minimal material wastage'],
      ['Handling', 'Easy cutting and handling'],
      ['Warranty', '50-year limited warranty (as listed on the previous site)']
    ],
    colors: [
      { name: 'Grey', hex: '#636E72', image: '/catalog/oxybuild-upvc-trapezoidal-grey-clean.jpg' },
      { name: 'Brown', hex: '#5D4037' },
      { name: 'White', hex: '#F0F3F4' }
    ],
    idealFor: 'Industrial manufacturing sheds, chemical storage units, logistics warehouses, poultry farms'
  },

  // --- ACCESSORIES & FITTINGS ---
  {
    id: 'waterproof-accessories',
    category: 'accessories',
    additionalCategories: ['stone', 'upvc'],
    tag: 'OEM Factory Fittings • Complete Waterproofing',
    name: '12-Piece Waterproof Ridge & Flashing System',
    subtitle: 'Engineered Ridge Caps, Eaves Tiles, Covers & Corner Deflectors',
    image: '/catalog/pdf2_img_06.jpg',
    badge: 'Complete System',
    overview: 'Precision-molded 12-piece accessory suite engineered to seal every roof juncture, peak, hip, valley, and side gable. Designed to match OxyFlo UPVC and stone-coated profiles with zero water back-siphonage.',
    specs: [
      ['Top Ridge Tile', '1050 × 420 mm Precision Ridge Cap'],
      ['Top Ridge Cover', '355 × 265 mm Weather Interlock Cover'],
      ['Hip Ridge', '1050 × 260 mm Angular Ridge System'],
      ['3-Way & 4-Way Ridges', '575 × 530 mm / 545 × 545 mm Peak Hubs'],
      ['Eaves & Side Cover', '1050 × 230 mm Eaves Tile / 1050 × 170 mm Side Cover'],
      ['Wall Flashing & Deflectors', '1050 × 365 mm Wall Flashing / Inside & Corner Deflectors'],
      ['Warranty', '10-Year Water-Tight System Warranty']
    ],
    colors: [
      { name: 'Profile Matched', hex: '#0995c2' }
    ],
    idealFor: 'All hip roofs, gable roofs, dormers, parapet wall transitions, and chimney junctures'
  },

  {
    id: 'rainwater-cutter',
    category: 'accessories',
    tag: 'OxyFlo • Rainwater Management',
    name: 'Rainwater Cutter',
    subtitle: 'Wall-edge rainwater protection and finishing',
    image: '/catalog/oxybuild-rainwater-cutter.webp',
    imageFit: 'contain',
    imageBackground: '#111827',
    badge: '10-Year Warranty',
    overview: 'A compact rainwater cutter designed to protect walls and create a neat wall-edge finish. The client lists two versions: Baarish and Imported.',
    specs: [
      ['Purpose', 'Protects walls from roof runoff'],
      ['Finish', 'Neat wall-edge finish'],
      ['Water Capacity', 'Designed for high capacity in a compact size'],
      ['Types', 'Baarish and Imported'],
      ['Warranty', '10 years']
    ],
    colors: [],
    idealFor: 'Roof edges where runoff needs to be directed away from walls'
  },
  {
    id: 'garden-hose-pipe',
    category: 'accessories',
    tag: 'OxyFlo • Garden Hose',
    name: 'Kink-Resistant Garden Hose Pipe',
    subtitle: 'Designed to keep water moving when bent or folded',
    image: '/catalog/oxybuild-garden-hose-clean.jpg',
    gallery: ['/catalog/oxybuild-garden-hose-clean.jpg', '/catalog/oxybuild-garden-hose-detail.jpg'],
    imageFit: 'contain',
    imageBackground: '#f8f2ed',
    badge: 'Flexible Flow',
    overview: 'The previous OxyBuild website describes a garden hose pipe designed to keep water flowing when the hose is bent or folded.',
    specs: [
      ['Flow', 'Designed to maintain water flow when bent or folded'],
      ['Use', 'Garden and general-purpose watering']
    ],
    colors: [],
    idealFor: 'Garden watering and other general-purpose hose use'
  },
];

export const productCategories = [
  { id: 'all', label: 'All Profiles & Systems' },
  { id: 'stone', label: 'Stone-Coated Steel (Auxylite / AuxyShield)' },
  { id: 'upvc', label: 'UPVC 4-Layer Composites' },
  { id: 'accessories', label: 'Accessories & Other Products' }
];
