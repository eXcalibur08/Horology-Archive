export type PageRoute =
  | 'home'
  | 'watches'
  | 'collections'
  | 'our-story'
  | 'journal'
  | 'support'
  | 'watch-detail';

export type ExpressionType = 'Everyday' | 'Art & Statement';

export interface WatchStudy {
  id: string;
  referenceCode: string;
  toneName: string;
  toneSubtitle: string;
  expression: ExpressionType;
  swatchHex: string;
  dialColorLabel: string;
  caseMaterial: 'Brushed Steel' | 'Brushed Bronze';
  caseToneLabel: string;
  strapOptions: string[];
  strapDirection: string;
  surfaceTheme: 'light' | 'dark';
  summary: string;
  designIntent: string;
  fitNotes: string;
  imageUrl?: string;
  galleryImages: { label: string; src?: string; alt: string }[];
  imageAlt: string;
  pricingLabel: string;
  availabilityLabel: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export const WATCH_STUDIES: WatchStudy[] = [
  {
    id: 'everyday-elegance',
    referenceCode: 'Study 01',
    toneName: 'Everyday Elegance',
    toneSubtitle: 'Neutral Ivory',
    expression: 'Everyday',
    swatchHex: '#B6A17C',
    dialColorLabel: 'Warm Ivory Sunray',
    caseMaterial: 'Brushed Steel',
    caseToneLabel: 'Brushed Steel & Champagne Indices',
    strapOptions: ['Charcoal Woven Textile', 'Warm Sand Calfskin', 'Brushed Steel Link'],
    strapDirection: 'Charcoal Textured Textile',
    surfaceTheme: 'light',
    summary:
      'Quiet proportions and legible champagne indices built to transition effortlessly from focused workdays to evening milestones.',
    designIntent:
      'Conceived as an anchor piece for daily wear—prioritizing balanced lug geometry, matte glare control, and understated metallic warmth.',
    fitNotes:
      'Shaped with gently downturned lugs so it sits flush across a broad range of wrist circumferences without overhanging.',
    imageUrl: '/src/assets/images/watch_everyday_ivory_1797406322217.jpg',
    imageAlt:
      'Minimalist brushed stainless steel watch with warm ivory dial and charcoal woven strap resting on travertine stone',
    galleryImages: [
      {
        label: 'Full Dial Study',
        src: '/src/assets/images/watch_everyday_ivory_1797406322217.jpg',
        alt: 'Full view of Everyday Elegance ivory dial watch on honed travertine',
      },
      {
        label: 'Crown & Case Profile',
        src: '/src/assets/images/hero_obsidian_crown_1797406322401.jpg',
        alt: 'Macro profile of sculpted brushed steel lugs and crown',
      },
      {
        label: 'Movement Architecture',
        src: '/src/assets/images/craft_movement_macro_1797406325396.jpg',
        alt: 'Macro view of warm brass bridges and ruby jewel bearings',
      },
    ],
    pricingLabel: 'Launch Tier Pending Confirmation',
    availabilityLabel: 'Everyday Collection Preview',
    specs: [
      { label: 'Expression', value: 'Everyday Collection' },
      { label: 'Dial Tone', value: 'Warm Ivory · Champagne Markers' },
      { label: 'Case Material', value: 'Brushed 316L Steel (Size TBD)' },
      { label: 'Movement', value: 'Mechanical Caliber (Pending Spec)' },
      { label: 'Crystal', value: 'Anti-Reflective Sapphire Study' },
      { label: 'Strap System', value: 'Quick-Release Interchangeable' },
    ],
  },
  {
    id: 'nature-inspired',
    referenceCode: 'Study 02',
    toneName: 'Nature Inspired',
    toneSubtitle: 'Earth Green',
    expression: 'Art & Statement',
    swatchHex: '#1F4A3B',
    dialColorLabel: 'Textured Earth Green',
    caseMaterial: 'Brushed Bronze',
    caseToneLabel: 'Brushed Warm Bronze',
    strapOptions: ['Deep Olive Woven Canvas', 'Espresso Bridle Leather', 'Obsidian Textured Rubber'],
    strapDirection: 'Deep Olive Woven Canvas',
    surfaceTheme: 'dark',
    summary:
      'An organic textured mineral dial framed by warm bronze and an exposed balance aperture that reveals the pulse of the movement.',
    designIntent:
      'Designed to celebrate raw natural textures in horology—contrasting architectural bevels with irregular botanical-stone dial relief.',
    fitNotes:
      'Warm bronze case develops an individual patina over months of wear while keeping a balanced center of gravity.',
    imageUrl: '/src/assets/images/watch_emerald_statement_1797406323700.jpg',
    imageAlt:
      'Brushed bronze mechanical watch with textured earth-green dial and open balance wheel on veined green stone',
    galleryImages: [
      {
        label: 'Textured Dial & Open Balance',
        src: '/src/assets/images/watch_emerald_statement_1797406323700.jpg',
        alt: 'Close-up of earth-green textured dial and open balance wheel',
      },
      {
        label: 'Movement Architecture',
        src: '/src/assets/images/craft_movement_macro_1797406325396.jpg',
        alt: 'Exposed mechanical bridge finishing and brass wheel train',
      },
      {
        label: 'Case Bevel Study',
        src: '/src/assets/images/hero_obsidian_crown_1797406322401.jpg',
        alt: 'Architectural lug bevel and grooved crown detail',
      },
    ],
    pricingLabel: 'Launch Tier Pending Confirmation',
    availabilityLabel: 'Art & Statement Preview',
    specs: [
      { label: 'Expression', value: 'Art & Statement Collection' },
      { label: 'Dial Tone', value: 'Textured Earth Green · Open Balance' },
      { label: 'Case Material', value: 'Brushed Bronze-Gold (Size TBD)' },
      { label: 'Movement', value: 'Open-Aperture Mechanical (Pending Spec)' },
      { label: 'Crystal', value: 'Domed Sapphire Study' },
      { label: 'Strap System', value: 'Quick-Release Interchangeable' },
    ],
  },
  {
    id: 'artistic-expression',
    referenceCode: 'Study 03',
    toneName: 'Artistic Expression',
    toneSubtitle: 'Scarlet & Burgundy',
    expression: 'Art & Statement',
    swatchHex: '#7A1F2D',
    dialColorLabel: 'Deep Burgundy Radial Guilloché',
    caseMaterial: 'Brushed Steel',
    caseToneLabel: 'Faceted Brushed Steel',
    strapOptions: ['Integrated Architectural Bracelet', 'Burgundy Calfskin', 'Charcoal Woven Textile'],
    strapDirection: 'Integrated Architectural Bracelet',
    surfaceTheme: 'dark',
    summary:
      'Sculptural faceted bezel planes paired with a richly turned crimson-burgundy radial dial that shifts character in directional light.',
    designIntent:
      'Explores expressive geometry without sacrificing readability—sharp polygonal facets direct the eye inward toward the deep scarlet dial.',
    fitNotes:
      'Articulated integrated link geometry tapers smoothly from the bezel shoulder for a poised silhouette on smaller and larger wrists alike.',
    imageUrl: '/src/assets/images/watch_scarlet_artistry_1797406322142.jpg',
    imageAlt:
      'Faceted brushed steel watch with deep burgundy radial dial and integrated bracelet on dark velvet',
    galleryImages: [
      {
        label: 'Radial Guilloché Dial',
        src: '/src/assets/images/watch_scarlet_artistry_1797406322142.jpg',
        alt: 'Burgundy radial guilloché dial inside faceted steel case',
      },
      {
        label: 'Crown & Lug Facets',
        src: '/src/assets/images/hero_obsidian_crown_1797406322401.jpg',
        alt: 'Architectural crown guard and brushed lug bevels',
      },
      {
        label: 'Movement Architecture',
        src: '/src/assets/images/craft_movement_macro_1797406325396.jpg',
        alt: 'Mechanical gear train and blued screws',
      },
    ],
    pricingLabel: 'Launch Tier Pending Confirmation',
    availabilityLabel: 'Art & Statement Preview',
    specs: [
      { label: 'Expression', value: 'Art & Statement Collection' },
      { label: 'Dial Tone', value: 'Burgundy-Scarlet Radial Guilloché' },
      { label: 'Case Material', value: 'Faceted Steel (Size TBD)' },
      { label: 'Movement', value: 'Automatic Mechanical (Pending Spec)' },
      { label: 'Crystal', value: 'Flat Sapphire Study' },
      { label: 'Bracelet', value: 'Tapered Articulated Link' },
    ],
  },
  {
    id: 'modern-minimalism',
    referenceCode: 'Study 04',
    toneName: 'Modern Minimalism',
    toneSubtitle: 'Architectural Silver',
    expression: 'Everyday',
    swatchHex: '#8E9297',
    dialColorLabel: 'Monochrome Brushed Silver',
    caseMaterial: 'Brushed Steel',
    caseToneLabel: 'Satin Steel',
    strapOptions: ['Supple Slate Leather', 'Charcoal Woven Textile', 'Fine Milanese Mesh'],
    strapDirection: 'Supple Slate Leather',
    surfaceTheme: 'light',
    summary:
      'Stripped back to pure proportion, negative space, and crisp radial minute tracks for wearers who value quiet clarity.',
    designIntent:
      'Every non-essential line is removed so light across the silver dial surface becomes the primary ornament.',
    fitNotes:
      'Ultra-clean bezel edge maximizes dial openness while keeping overall footprint discreet under a cuff or sleeve.',
    imageUrl: '/src/assets/images/watch_modern_minimalism_silver_1797407821925.jpg',
    imageAlt:
      'Minimalist satin stainless steel watch with monochrome brushed silver dial and slate grey calfskin strap on limestone',
    galleryImages: [
      {
        label: 'Brushed Silver Dial',
        src: '/src/assets/images/watch_modern_minimalism_silver_1797407821925.jpg',
        alt: 'Full view of Modern Minimalism brushed silver dial watch on architectural stone',
      },
      {
        label: 'Crown & Case Profile',
        src: '/src/assets/images/hero_obsidian_crown_1797406322401.jpg',
        alt: 'Brushed steel case silhouette',
      },
    ],
    pricingLabel: 'Launch Tier Pending Confirmation',
    availabilityLabel: 'Directional Concept',
    specs: [
      { label: 'Expression', value: 'Everyday Collection' },
      { label: 'Dial Tone', value: 'Brushed Silver · Negative Space' },
      { label: 'Case Material', value: 'Satin Steel (Size TBD)' },
      { label: 'Movement', value: 'Slim Mechanical (Pending Spec)' },
      { label: 'Crystal', value: 'Sapphire Study' },
      { label: 'Strap System', value: 'Quick-Release Interchangeable' },
    ],
  },
  {
    id: 'sport-heritage',
    referenceCode: 'Study 05',
    toneName: 'Sport Heritage',
    toneSubtitle: 'Deep Blue',
    expression: 'Everyday',
    swatchHex: '#1B334B',
    dialColorLabel: 'Abyssal Matte Blue',
    caseMaterial: 'Brushed Steel',
    caseToneLabel: 'Bead-Blasted Steel',
    strapOptions: ['Reinforced FKM & Woven Nylon', 'Brushed Steel Link', 'Navy Sailcloth'],
    strapDirection: 'Reinforced FKM & Woven Nylon',
    surfaceTheme: 'dark',
    summary:
      'Built for daily motion and travel with high-contrast luminous markers, guarded crown shoulders, and an enduring marine-slate palette.',
    designIntent:
      'Balances rugged daily utility with refined lug curvature so durability never feels oversized or ostentatious.',
    fitNotes:
      'Sculpted crown shoulders protect against daily impacts while maintaining effortless tactile grip when winding or setting.',
    imageUrl: '/src/assets/images/watch_sport_heritage_blue_1797407821948.jpg',
    imageAlt:
      'Bead-blasted stainless steel sport heritage watch with deep matte blue dial and navy woven strap on dark slate',
    galleryImages: [
      {
        label: 'Deep Blue Dial Study',
        src: '/src/assets/images/watch_sport_heritage_blue_1797407821948.jpg',
        alt: 'Sport Heritage deep matte blue dial watch on dark slate stone',
      },
      {
        label: 'Crown Guard Detail',
        src: '/src/assets/images/hero_obsidian_crown_1797406322401.jpg',
        alt: 'Architectural steel crown guard and textured bezel',
      },
    ],
    pricingLabel: 'Launch Tier Pending Confirmation',
    availabilityLabel: 'Directional Concept',
    specs: [
      { label: 'Expression', value: 'Everyday Collection' },
      { label: 'Dial Tone', value: 'Deep Abyssal Blue · High Contrast' },
      { label: 'Case Material', value: 'Bead-Blasted Steel (Size TBD)' },
      { label: 'Movement', value: 'Shock-Protected Mechanical (Pending Spec)' },
      { label: 'Crystal', value: 'Sapphire Study' },
      { label: 'Strap System', value: 'Quick-Release Interchangeable' },
    ],
  },
];

export const PHILOSOPHY_CHAPTERS = [
  {
    number: '01',
    title: 'Accomplishment Over Status',
    summary:
      'A watch should mark what you built, survived, or stepped into—never act as a gatekeeper to a closed club.',
    detail:
      'Each Horology Archive piece is conceived around personal milestones: a first major leap, a quiet decade of mastery, or the decision to begin something new. Design details reward your own close inspection rather than broadcasting a logo across a room.',
  },
  {
    number: '02',
    title: 'Approachable Craftsmanship',
    summary:
      'Clear specifications, honest materials, and proportions designed for real wrists—without gender silos or insider jargon.',
    detail:
      'Instead of splitting watches into arbitrary men’s and women’s categories, we organize discovery around fit, case diameter, dial tone, and daily wearability so every collector chooses by taste and comfort.',
  },
  {
    number: '03',
    title: 'Artistry in Every Surface',
    summary:
      'Light and shadow across brushed steel, sculpted lugs, textured dials, and exposed mechanical bridges.',
    detail:
      'From restrained ivory everyday dials to expressive burgundy guilloché and earth-green mineral textures, both expressions share a single architectural grammar: chamfered edges, balanced typography, and tactile crowns.',
  },
];

export interface StoryReel {
  code: string;
  title: string;
  locationTag: string;
  durationSec: number;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export const STORY_REELS: StoryReel[] = [
  {
    code: 'Reel 01',
    title: 'The Crown & The Chamfer',
    locationTag: 'Case Architecture Study',
    durationSec: 24,
    caption:
      'Directional rim lighting traces vertical brushing along the lug flank and grooved crown architecture.',
    imageUrl: '/src/assets/images/hero_obsidian_crown_1797406322401.jpg',
    imageAlt:
      'Macro architectural watch case and sculpted crown resting on obsidian stone',
  },
  {
    code: 'Reel 02',
    title: 'Inside the Escapement',
    locationTag: 'Mechanical Heartbeat',
    durationSec: 28,
    caption:
      'Warm brass bridges, blued screws, and ruby bearings arranged for longevity and visual clarity.',
    imageUrl: '/src/assets/images/craft_movement_macro_1797406325396.jpg',
    imageAlt:
      'Macro view of mechanical movement gear train, jewel bearings, and balance bridge',
  },
  {
    code: 'Reel 03',
    title: 'Stone, Bronze & Patina',
    locationTag: 'Material & Dial Craft',
    durationSec: 22,
    caption:
      'Earth-toned mineral relief and warm brushed alloys designed to gather character through years of daily wear.',
    imageUrl: '/src/assets/images/watch_emerald_statement_1797406323700.jpg',
    imageAlt:
      'Earth green textured dial watch in brushed bronze resting against green marble',
  },
];

export interface JournalArticle {
  index: string;
  category: 'Design Direction' | 'Material Study' | 'Craftsmanship';
  title: string;
  readTime: string;
  excerpt: string;
  leadQuote: string;
  paragraphs: string[];
  imageUrl?: string;
  imageAlt: string;
}

export const JOURNAL_NOTES: JournalArticle[] = [
  {
    index: 'Essay 01',
    category: 'Design Direction',
    title: 'Beyond Gendered Categories: Designing by Proportion and Tone',
    readTime: '4 min read',
    excerpt:
      'Why case ergonomics, lug-to-lug curve, and dial character offer a more thoughtful way to match a watch to a wrist.',
    leadQuote:
      'Taste in colour, silhouette, and scale belongs to the wearer—not a department label.',
    paragraphs: [
      'Traditional watch retail divides collections before a customer ever inspects a dial. Yet wrist ergonomics depend on lug-to-lug length, case thickness, and strap drape—none of which map neatly onto rigid “men’s” and “women’s” shelves.',
      'Across Horology Archive, every timepiece is catalogued by expression, dial tone, case finish, and comfort fit notes. Whether someone gravitates toward warm ivory restraint or deep burgundy guilloché, the decision starts with personal resonance.',
    ],
    imageUrl: '/src/assets/images/watch_everyday_ivory_1797406322217.jpg',
    imageAlt: 'Everyday Elegance ivory dial watch on honed travertine stone',
  },
  {
    index: 'Essay 02',
    category: 'Material Study',
    title: 'Obsidian, Ivory, and Champagne: Building a Dual-Theme Visual Language',
    readTime: '5 min read',
    excerpt:
      'How quiet daylight surfaces and dramatic nocturnal backdrops reveal different sides of the same mechanical object.',
    leadQuote:
      'Light surfaces invite everyday clarity; dark surfaces sharpen focus on metallic craft.',
    paragraphs: [
      'Rather than forcing every watch onto a single white lightbox or an identical dark void, our digital and editorial surfaces shift deliberately with the intent of each collection.',
      'Warm Ivory mirrors natural daylight on brushed steel and woven textile straps, while Obsidian #101112 frames radial dial turning, bronze patination, and exposed brass wheel trains with gallery-level contrast.',
    ],
    imageUrl: '/src/assets/images/watch_scarlet_artistry_1797406322142.jpg',
    imageAlt: 'Burgundy guilloché watch resting on dark velvet',
  },
  {
    index: 'Essay 03',
    category: 'Craftsmanship',
    title: 'When Everyday Utility Meets Sculptural Expression',
    readTime: '4 min read',
    excerpt:
      'Exploring the shared design details that bind understated daily watches to bold limited-edition dial studies.',
    leadQuote:
      'Both directions belong to one family because they share the same chamfer, crown tactile grip, and typographic restraint.',
    paragraphs: [
      'A quiet everyday watch and a sculptural statement piece can still speak with the same accent. The secret lies in structural consistency: crisp lug bevels, legible hands, and uncluttered dial printing.',
      'When those fundamentals are solid, expressive materials—like earth-green mineral textures or scarlet radial guilloché—feel cohesive rather than theatrical.',
    ],
    imageUrl: '/src/assets/images/craft_movement_macro_1797406325396.jpg',
    imageAlt: 'Exposed brass and steel mechanical watch movement macro',
  },
  {
    index: 'Essay 04',
    category: 'Material Study',
    title: 'Why Woven Textiles and Brushed Bronze Age Together',
    readTime: '3 min read',
    excerpt:
      'Material pairings chosen for real-world wear—how straps soften and cases subtly warm over time.',
    leadQuote:
      'A milestone watch should look better in its fifth year than on its first afternoon.',
    paragraphs: [
      'High-gloss surfaces often punish the wearer for actually wearing the watch. Brushed steel, matte bronze, and tightly woven canvas absorb everyday life gracefully, turning micro-marks into quiet evidence of miles lived.',
      'Every strap in our directional archive uses tool-free quick-release spring bars so changing atmosphere takes seconds.',
    ],
    imageUrl: '/src/assets/images/watch_emerald_statement_1797406323700.jpg',
    imageAlt: 'Bronze watch with olive woven strap on green marble',
  },
];

export interface SupportFaq {
  question: string;
  category: string;
  answer: string;
}

export const SUPPORT_FAQS: SupportFaq[] = [
  {
    category: 'Sizing & Fit',
    question: 'How do I choose the right case size without gender categories?',
    answer:
      'We evaluate fit by lug-to-lug span and case thickness rather than gender labels. Once final launch case dimensions are locked, every product page will include exact millimeter measurements and on-wrist scale references across different wrist sizes.',
  },
  {
    category: 'Shipping & Delivery',
    question: 'When will insured shipping regions and delivery windows be confirmed?',
    answer:
      'Final shipping zones, customs coverage, and dispatch lead times will be published ahead of launch once direct-to-consumer vs. authorized retailer channels are finalized.',
  },
  {
    category: 'Warranty & Care',
    question: 'What warranty and mechanical servicing will Horology Archive offer?',
    answer:
      'Every launch watch is planned with transparent multi-year mechanical coverage and clear servicing intervals. Exact warranty duration and atelier service partner locations will be confirmed prior to opening orders.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'Can I exchange a strap or return an unworn timepiece?',
    answer:
      'Yes—our goal is approachable confidence. Unworn watches in original protective film will qualify for a clear return and strap-exchange window, with full terms detailed at checkout.',
  },
];
