import { LookbookItem } from '../types';

export const CRAFTSMANSHIP_DISCIPLINES = [
  {
    id: 'craft-paper',
    eyebrow: '01 · PAPER MILLS',
    title: '600 GSM Cotton & Deckle Rag',
    summary:
      'Thick, mould-made cotton boards and hand-torn deckle edges chosen for substantial weight and lush tactile warmth.',
    image: '/assets/paper-textures/cotton-deckle.webp',
  },
  {
    id: 'craft-foil',
    eyebrow: '02 · HOT FOIL & EMBOSSING',
    title: '24k Champagne Foil & Sculpted Brass Dies',
    summary:
      'Heated brass plates press shimmering champagne, antique gold, or copper foil deep into fibrous paper without cracking.',
    image: '/assets/gallery/craft-wax-foil.webp',
  },
  {
    id: 'craft-laser',
    eyebrow: '03 · LASER FILIGREE & ARCHITECTURE',
    title: 'Micro-Laser Jaali & Scalloped Die-Cuts',
    summary:
      'Delicate palace arches, geometric arabesques, and tiered silhouettes cut with hair-fine precision.',
    image: '/assets/collections/laser-cut.webp',
  },
  {
    id: 'craft-wax',
    eyebrow: '04 · SEALS, RIBBONS & COFFRETS',
    title: 'Hand-Stamped Wax, Silk Tassels & Velvet Boxes',
    summary:
      'Custom-engraved brass crest seals, hand-dyed silk cords, and rigid velvet presentation boxes that turn every invite into a keepsake.',
    image: '/assets/collections/luxury-box.webp',
  },
];

export const SUITE_PIECES = [
  {
    name: 'Main Wedding Invitation',
    role: 'Anchor Statement',
    detail: 'Gatefold, single-sheet 700 GSM cotton, scroll, or velvet coffret centrepiece.',
  },
  {
    name: 'Save-the-Date Card',
    role: 'First Glimpse',
    detail: 'Printed keepsake or animated digital teaser sent 4–8 months prior.',
  },
  {
    name: 'Ceremony Inserts',
    role: 'Multi-Event Clarity',
    detail: 'Coordinated Haldi, Mehendi, Sangeet, Nikah, Muhurtham, and Reception cards.',
  },
  {
    name: 'RSVP & Concierge Card',
    role: 'Guest Hospitality',
    detail: 'Pre-addressed reply cards paired with bespoke WhatsApp RSVP links.',
  },
  {
    name: 'Lined Envelope & Wax Seal',
    role: 'The Unboxing Moment',
    detail: 'Botanical or metallic envelope liners sealed with your custom couple monogram.',
  },
  {
    name: 'Travel, Menu & Thank-You',
    role: 'Full Weekend Cohesion',
    detail: 'Venue maps, luggage tags, dinner menus, and post-celebration thank-you notes.',
  },
];

export const ORDERING_STEPS = [
  {
    step: '01',
    title: 'Discover the Collection',
    description: 'Explore cultural, contemporary, box, and digital stationery worlds inside our curated atelier.',
  },
  {
    step: '02',
    title: 'Inspect in 3D & 2D',
    description: 'Rotate physical cards, open gatefolds, turn booklet pages, and switch seamlessly to flat artwork proofs.',
  },
  {
    step: '03',
    title: 'Choose Format & Finishes',
    description: 'Select printed cards, velvet boxes, digital experiences, paper weight, foil tones, and wax seals.',
  },
  {
    step: '04',
    title: 'Share Your Celebration',
    description: 'Enter bride & groom names, wedding dates, venue, events, and desired card quantity.',
  },
  {
    step: '05',
    title: 'Consult via WhatsApp',
    description: 'Your structured brief opens directly with our studio directors for customisation and paper samples.',
  },
  {
    step: '06',
    title: 'Approve & Craft',
    description: 'Receive your custom quotation, review digital and physical proofs, and begin studio production.',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'The Royal Arch Suite',
    category: 'Royal Indian',
    caption: 'Burgundy velvet pocket with 24k champagne-gold Mughal jaali foil.',
    paperNote: '650 GSM Velvet Cotton · Brass Foil',
    image: '/assets/collections/royal-indian.webp',
    aspect: 'tall',
    relatedDesignSlug: 'the-royal-heritage',
  },
  {
    id: 'lb-2',
    title: 'Heirloom Wax & Deboss Macro',
    category: 'Paper & Finishes',
    caption: 'Deep floral blind debossing beside freshly stamped antique gold wax.',
    paperNote: '600 GSM Deckle Cotton · Hand-Stamped Wax',
    image: '/assets/gallery/craft-wax-foil.webp',
    aspect: 'wide',
    relatedDesignSlug: 'the-golden-heirloom',
  },
  {
    id: 'lb-3',
    title: 'Emerald Velvet Presentation Box',
    category: 'Luxury Boxes',
    caption: 'Rigid keepsake coffret with brass clasp, cream silk ribbon, and tiered inserts.',
    paperNote: 'Velvet Coffret · Brass Medallion',
    image: '/assets/collections/luxury-box.webp',
    aspect: 'square',
    relatedDesignSlug: 'the-palace-invitation',
  },
  {
    id: 'lb-4',
    title: 'Kalyanam Temple Lotus Suite',
    category: 'South Indian',
    caption: 'Forest-green duplex stock illuminated by lotus medallions and jasmine buds.',
    paperNote: '600 GSM Duplex Cotton · Turmeric Foil',
    image: '/assets/collections/south-indian.webp',
    aspect: 'tall',
    relatedDesignSlug: 'the-lotus-heritage',
  },
  {
    id: 'lb-5',
    title: 'Antique Tray Flat Lay',
    category: 'Editorial Suites',
    caption: 'Coordinated invitation cards, monogram seal, and ribbon styling on warm metal.',
    paperNote: '550 GSM Warm Ivory Cotton',
    image: '/assets/gallery/unsplash-antique-tray.jpg',
    aspect: 'square',
    relatedDesignSlug: 'the-modern-monogram',
  },
  {
    id: 'lb-6',
    title: 'Blush Vellum & Pressed Florals',
    category: 'Floral & Pastel',
    caption: 'Deckle-edged cotton sheets veiled in translucent vellum and wildflower sprigs.',
    paperNote: '500 GSM Blush Rag · Translucent Vellum',
    image: '/assets/collections/floral-romance.webp',
    aspect: 'wide',
    relatedDesignSlug: 'the-ivory-bloom',
  },
  {
    id: 'lb-7',
    title: 'Arabesque Laser Gatefold',
    category: 'Nikah & Laser-Cut',
    caption: 'Micro-laser geometric doors folding cleanly over pearlised ivory script.',
    paperNote: '550 GSM Emerald Pearlised Board',
    image: '/assets/collections/muslim-nikah.webp',
    aspect: 'tall',
    relatedDesignSlug: 'the-celestial-vows',
  },
  {
    id: 'lb-8',
    title: 'Architectural Espresso & Linen',
    category: 'Minimal & Modern',
    caption: 'Unornamented 700 GSM cotton letterpress paired with deep espresso envelopes.',
    paperNote: '700 GSM Museum Board · Blind Deboss',
    image: '/assets/collections/minimal-modern.webp',
    aspect: 'square',
    relatedDesignSlug: 'the-minimal-vow',
  },
  {
    id: 'lb-9',
    title: 'Hardcover Wedding Storybook',
    category: 'Book-Style Suites',
    caption: 'Smyth-sewn linen invitation book with gold-foil spine and chapter inserts.',
    paperNote: 'Linen Hardcover · 400 GSM Inner Leaves',
    image: '/assets/cards/book-suite.webp',
    aspect: 'wide',
    relatedDesignSlug: 'the-mughal-garden',
  },
  {
    id: 'lb-10',
    title: 'Mediterranean Olive & Arch Suite',
    category: 'Destination',
    caption: 'Cold-press watercolour venue art paired with terracotta envelopes and luggage tags.',
    paperNote: '500 GSM Cold-Press Cotton',
    image: '/assets/collections/destination-suite.webp',
    aspect: 'tall',
    relatedDesignSlug: 'the-destination-edition',
  },
  {
    id: 'lb-11',
    title: 'Tactile Paper & Foil Swatches',
    category: 'Paper & Finishes',
    caption: 'Curated cotton rag decks with hand-gilded edges and brass seal tools.',
    paperNote: '450–700 GSM Atelier Swatch Library',
    image: '/assets/paper-textures/cotton-deckle.webp',
    aspect: 'wide',
  },
  {
    id: 'lb-12',
    title: 'Sage Greenery Botanical Flat Lay',
    category: 'Floral & Pastel',
    caption: 'Sunlit stationery flat lay accented with organic olive branches and calligraphed envelopes.',
    paperNote: '500 GSM Recycled Cotton Rag',
    image: '/assets/gallery/unsplash-greenery-suite.jpg',
    aspect: 'square',
    relatedDesignSlug: 'the-botanical-promise',
  },
];
