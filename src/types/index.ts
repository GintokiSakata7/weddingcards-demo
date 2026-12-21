export type DesignStyle = 'Traditional' | 'Modern' | 'Heritage' | 'Editorial' | 'Botanical';

export type ProductAvailability = 'Printed' | 'Digital' | 'Printed & Digital';

export type CardFormat =
  | 'Single-Sheet'
  | 'Folded'
  | 'Gatefold'
  | 'Book-Style'
  | 'Multi-Insert Suite'
  | 'Scroll'
  | 'Box Invitation'
  | 'Laser-Cut'
  | 'Animated Digital'
  | 'Interactive Digital';

export type Presentation3DMode =
  | 'portrait'
  | 'landscape'
  | 'folded'
  | 'gatefold'
  | 'box'
  | 'book';

export type CulturalCollectionSlug =
  | 'royal-indian'
  | 'traditional-heritage'
  | 'minimal-modern'
  | 'floral-romance'
  | 'south-indian'
  | 'muslim-nikah'
  | 'christian-chapel'
  | 'pastel-botanical'
  | 'luxury-box'
  | 'contemporary-editorial'
  | 'destination-weddings'
  | 'custom-creations'
  | (string & {});

export interface HeroContentConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface StudioFaqItem {
  q: string;
  a: string;
}

export type MotifStyle =
  | 'mughal-arch'
  | 'lotus-temple'
  | 'arabesque'
  | 'botanical-crest'
  | 'architectural-line'
  | 'cathedral-arch'
  | 'marigold-frame'
  | 'monogram-seal'
  | 'ganesha-idol'
  | 'radha-krishna'
  | 'balaji-gopuram';

export interface CardSurfaceSpec {
  paperHex: string;
  innerHex: string;
  inkHex: string;
  foilHex: string;
  envelopeHex: string;
  envelopeLinerHex: string;
  waxSealHex: string;
  waxMonogram: string;
  motif: MotifStyle;
  thicknessMm: string;
  surfaceLabel: string;
  frontEyebrow: string;
  frontHeadline: string;
  frontSubline: string;
  brideSample: string;
  groomSample: string;
  dateSample: string;
  venueSample: string;
  insideQuote: string;
  insideSchedule: Array<{ time: string; event: string }>;
  rsvpNote: string;
}

export interface InvitationDesign {
  id: string;
  name: string;
  slug: string;
  collectionSlug: CulturalCollectionSlug;
  categoryLabel: string;
  designStyle: DesignStyle;
  traditionalOrModern: 'Traditional' | 'Modern';
  productAvailability: ProductAvailability;
  cardFormat: CardFormat;
  digitalFormatsAvailable: string[];
  presentation3D: Presentation3DMode;
  supports3D: boolean;
  supports2D: boolean;
  mainImage: string;
  frontArtworkImage: string;
  backArtworkImage: string;
  insideArtworkImages: string[];
  envelopeImage: string;
  optionalVideo?: string;
  colourPalette: string[];
  paletteFilterTag: string;
  typographyStyle: string;
  paperType: string;
  availableFinishes: string[];
  suitePieces: string[];
  description: string;
  craftNote: string;
  pricingLabel: string;
  featured: boolean;
  hasIndianIdol?: boolean;
  idolMotifLabel?: string;
  surface: CardSurfaceSpec;
}

export interface StationeryCollection {
  slug: CulturalCollectionSlug;
  name: string;
  subtitle: string;
  eyebrow: string;
  description: string;
  coverImage: string;
  secondaryImage: string;
  themeBg: string;
  themeText: string;
  themeAccent: string;
  layoutVariant: 'dark-velvet' | 'warm-ivory' | 'blush-editorial' | 'forest-heritage';
  featuredFormats: string[];
}

export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  paperNote: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  relatedDesignSlug?: string;
}

export interface BrandConfig {
  brandName: string;
  logoText: string;
  tagline: string;
  establishedNote: string;
  studioCredit: string;
  whatsappNumber: string;
  contactPhoneDisplay: string;
  email: string;
  address: string;
  atelierHours: string;
  instagramHandle: string;
  instagramUrl: string;
  pinterestUrl: string;
}

export interface EnquiryDraft {
  selectedDesignId: string;
  selectedCollectionSlug: string;
  productType: 'Printed Wedding Invitation' | 'Digital Wedding Invitation' | 'Printed + Digital Suite' | 'Custom Bespoke Creation';
  invitationFormat:
    | 'Printed wedding cards'
    | 'Digital wedding cards'
    | 'Animated/video invitations'
    | 'Premium invitation boxes'
    | 'Custom-designed invitations';
  preferredPresentation: '2D design' | '3D / interactive digital experience' | '3D + 2D' | 'Not sure — advise me';
  quantity: string;
  customQuantity: string;
  digitalScopeNote: string;
  finishes: string[];
  brideName: string;
  groomName: string;
  weddingDate: string;
  weddingVenue: string;
  weddingCity: string;
  preferredLanguage: string;
  culturalStyle: string;
  numberOfEvents: string;
  events: string[];
  weddingNotes: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  additionalRequirements: string;
}

export interface DemoEnquiryRecord {
  id: string;
  createdAt: string;
  designId: string;
  designName: string;
  invitationType: string;
  quantityDisplay: string;
  coupleNames: string;
  customerName: string;
  whatsappUrlGenerated: boolean;
  messagePreview: string;
  isLocalDemoRecord: true;
}
