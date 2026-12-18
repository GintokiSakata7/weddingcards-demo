import { DemoEnquiryRecord, EnquiryDraft } from '../types';

const SAVED_DESIGNS_KEY = 'mv_stationery_saved_ids_v1';
const ENQUIRY_DRAFT_KEY = 'mv_stationery_enquiry_draft_v1';
const DEMO_ENQUIRIES_KEY = 'mv_stationery_demo_enquiries_v1';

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

export function loadSavedDesignIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_DESIGNS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveSavedDesignIds(ids: string[]): void {
  try {
    localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota failures
  }
}

export function loadEnquiryDraft(): EnquiryDraft {
  try {
    const raw = localStorage.getItem(ENQUIRY_DRAFT_KEY);
    if (!raw) return DEFAULT_ENQUIRY_DRAFT;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_ENQUIRY_DRAFT, ...parsed };
  } catch {
    return DEFAULT_ENQUIRY_DRAFT;
  }
}

export function saveEnquiryDraft(draft: EnquiryDraft): void {
  try {
    localStorage.setItem(ENQUIRY_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // ignore storage quota failures
  }
}

export function loadDemoEnquiryRecords(): DemoEnquiryRecord[] {
  try {
    const raw = localStorage.getItem(DEMO_ENQUIRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendDemoEnquiryRecord(record: DemoEnquiryRecord): DemoEnquiryRecord[] {
  const existing = loadDemoEnquiryRecords();
  const next = [record, ...existing].slice(0, 15);
  try {
    localStorage.setItem(DEMO_ENQUIRIES_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
