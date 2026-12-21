import {
  BrandConfig,
  DemoEnquiryRecord,
  EnquiryDraft,
  HeroContentConfig,
  InvitationDesign,
  LookbookItem,
  StationeryCollection,
  StudioFaqItem,
} from '../types';
import { BRAND_CONFIG, HERO_CONTENT, STUDIO_FAQS } from '../config/brand';
import { COLLECTIONS } from '../data/collections';
import { INVITATION_DESIGNS } from '../data/designs';
import { LOOKBOOK_ITEMS } from '../data/gallery';

const SAVED_DESIGNS_KEY = 'mv_stationery_saved_ids_v1';
const ENQUIRY_DRAFT_KEY = 'mv_stationery_enquiry_draft_v1';
const DEMO_ENQUIRIES_KEY = 'mv_stationery_demo_enquiries_v1';
const COLLECTIONS_KEY = 'mv_stationery_collections_v1';
const DESIGNS_KEY = 'mv_stationery_designs_v1';
const LOOKBOOK_KEY = 'mv_stationery_lookbook_v1';
const BRAND_KEY = 'mv_stationery_brand_v1';
const HERO_KEY = 'mv_stationery_hero_v1';
const FAQS_KEY = 'mv_stationery_faqs_v1';

export const DEFAULT_ENQUIRY_DRAFT: EnquiryDraft = {
  selectedDesignId: 'MV-001',
  selectedCollectionSlug: 'royal-indian',
  productType: 'Printed Wedding Invitation',
  invitationFormat: 'Printed wedding cards',
  preferredPresentation: '3D + 2D',
  quantity: '200',
  customQuantity: '',
  digitalScopeNote: 'Single primary suite with event sub-pages',
  finishes: ['Gold foil', 'Premium envelope'],
  brideName: '',
  groomName: '',
  weddingDate: '',
  weddingVenue: '',
  weddingCity: '',
  preferredLanguage: 'English',
  culturalStyle: 'Royal Indian',
  numberOfEvents: '3',
  events: ['Haldi', 'Wedding', 'Reception'],
  weddingNotes: '',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  additionalRequirements: '',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota failures
  }
}

export function loadSavedDesignIds(): string[] {
  const parsed = loadJson<unknown>(SAVED_DESIGNS_KEY, []);
  return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
}

export function saveSavedDesignIds(ids: string[]): void {
  saveJson(SAVED_DESIGNS_KEY, ids);
}

export function loadEnquiryDraft(): EnquiryDraft {
  const parsed = loadJson<Partial<EnquiryDraft>>(ENQUIRY_DRAFT_KEY, {});
  return { ...DEFAULT_ENQUIRY_DRAFT, ...parsed };
}

export function saveEnquiryDraft(draft: EnquiryDraft): void {
  saveJson(ENQUIRY_DRAFT_KEY, draft);
}

export function loadDemoEnquiryRecords(): DemoEnquiryRecord[] {
  const parsed = loadJson<unknown>(DEMO_ENQUIRIES_KEY, []);
  return Array.isArray(parsed) ? (parsed as DemoEnquiryRecord[]) : [];
}

export function saveDemoEnquiryRecords(records: DemoEnquiryRecord[]): void {
  saveJson(DEMO_ENQUIRIES_KEY, records);
}

export function appendDemoEnquiryRecord(record: DemoEnquiryRecord): DemoEnquiryRecord[] {
  const existing = loadDemoEnquiryRecords();
  const next = [record, ...existing].slice(0, 30);
  saveDemoEnquiryRecords(next);
  return next;
}

export function loadCollections(): StationeryCollection[] {
  const parsed = loadJson<unknown>(COLLECTIONS_KEY, null);
  return Array.isArray(parsed) && parsed.length > 0
    ? (parsed as StationeryCollection[])
    : COLLECTIONS;
}

export function saveCollections(items: StationeryCollection[]): void {
  saveJson(COLLECTIONS_KEY, items);
}

export function loadDesigns(): InvitationDesign[] {
  const parsed = loadJson<unknown>(DESIGNS_KEY, null);
  return Array.isArray(parsed) && parsed.length > 0
    ? (parsed as InvitationDesign[])
    : INVITATION_DESIGNS;
}

export function saveDesigns(items: InvitationDesign[]): void {
  saveJson(DESIGNS_KEY, items);
}

export function loadLookbook(): LookbookItem[] {
  const parsed = loadJson<unknown>(LOOKBOOK_KEY, null);
  return Array.isArray(parsed) && parsed.length > 0
    ? (parsed as LookbookItem[])
    : LOOKBOOK_ITEMS;
}

export function saveLookbook(items: LookbookItem[]): void {
  saveJson(LOOKBOOK_KEY, items);
}

export function loadBrandConfig(): BrandConfig {
  const parsed = loadJson<Partial<BrandConfig>>(BRAND_KEY, {});
  const merged = { ...BRAND_CONFIG, ...parsed };
  if (!merged.whatsappNumber || !merged.whatsappNumber.trim()) {
    merged.whatsappNumber = BRAND_CONFIG.whatsappNumber;
  }
  if (
    !merged.contactPhoneDisplay ||
    merged.contactPhoneDisplay.includes('Not Configured')
  ) {
    merged.contactPhoneDisplay = BRAND_CONFIG.contactPhoneDisplay;
  }
  return merged;
}

export function saveBrandConfig(config: BrandConfig): void {
  saveJson(BRAND_KEY, config);
}

export function loadHeroContent(): HeroContentConfig {
  const parsed = loadJson<Partial<HeroContentConfig>>(HERO_KEY, {});
  return { ...HERO_CONTENT, ...parsed };
}

export function saveHeroContent(hero: HeroContentConfig): void {
  saveJson(HERO_KEY, hero);
}

export function loadFaqs(): StudioFaqItem[] {
  const parsed = loadJson<unknown>(FAQS_KEY, null);
  return Array.isArray(parsed) && parsed.length > 0
    ? (parsed as StudioFaqItem[])
    : STUDIO_FAQS;
}

export function saveFaqs(faqs: StudioFaqItem[]): void {
  saveJson(FAQS_KEY, faqs);
}

export function clearCmsStorage(): void {
  [
    COLLECTIONS_KEY,
    DESIGNS_KEY,
    LOOKBOOK_KEY,
    BRAND_KEY,
    HERO_KEY,
    FAQS_KEY,
  ].forEach((k) => {
    try {
      localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
}
