import React, { createContext, useContext, useEffect, useState } from 'react';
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
import {
  appendDemoEnquiryRecord,
  clearCmsStorage,
  DEFAULT_ENQUIRY_DRAFT,
  loadBrandConfig,
  loadCollections,
  loadDemoEnquiryRecords,
  loadDesigns,
  loadEnquiryDraft,
  loadFaqs,
  loadHeroContent,
  loadLookbook,
  loadSavedDesignIds,
  saveBrandConfig,
  saveCollections,
  saveDemoEnquiryRecords,
  saveDesigns,
  saveEnquiryDraft,
  saveFaqs,
  saveHeroContent,
  saveLookbook,
  saveSavedDesignIds,
} from '../services/storage';
import { BRAND_CONFIG, HERO_CONTENT, STUDIO_FAQS } from '../config/brand';
import { COLLECTIONS } from '../data/collections';
import { INVITATION_DESIGNS } from '../data/designs';
import { LOOKBOOK_ITEMS } from '../data/gallery';

interface StoreContextValue {
  // Live CMS Data
  collections: StationeryCollection[];
  designs: InvitationDesign[];
  lookbook: LookbookItem[];
  brandConfig: BrandConfig;
  heroContent: HeroContentConfig;
  faqs: StudioFaqItem[];

  // CMS Mutations
  addCollection: (item: StationeryCollection) => void;
  updateCollection: (slug: string, patch: Partial<StationeryCollection>) => void;
  deleteCollection: (slug: string) => void;

  addDesign: (item: InvitationDesign) => void;
  updateDesign: (id: string, patch: Partial<InvitationDesign>) => void;
  deleteDesign: (id: string) => void;

  addLookbookItem: (item: LookbookItem) => void;
  updateLookbookItem: (id: string, patch: Partial<LookbookItem>) => void;
  deleteLookbookItem: (id: string) => void;

  updateBrandConfig: (patch: Partial<BrandConfig>) => void;
  updateHeroContent: (patch: Partial<HeroContentConfig>) => void;
  updateFaqs: (items: StudioFaqItem[]) => void;

  resetAllStudioData: () => void;
  importStudioJson: (raw: string) => { ok: boolean; error?: string };

  // Storefront User State
  savedIds: string[];
  toggleSaved: (designId: string) => void;
  isSaved: (designId: string) => boolean;
  enquiryDraft: EnquiryDraft;
  updateEnquiryDraft: (patch: Partial<EnquiryDraft>) => void;
  selectDesignForEnquiry: (
    design: InvitationDesign,
    preferredExperience?: EnquiryDraft['preferredPresentation']
  ) => void;
  resetEnquiryDraft: () => void;
  demoRecords: DemoEnquiryRecord[];
  recordDemoEnquiry: (record: DemoEnquiryRecord) => void;
  deleteDemoEnquiry: (id: string) => void;
  clearDemoEnquiries: () => void;

  // Modals / Drawers
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isSavedDrawerOpen: boolean;
  setSavedDrawerOpen: (open: boolean) => void;
  quickPreviewDesign: InvitationDesign | null;
  quickPreviewInitialMode: '3d' | '2d';
  openQuickPreview: (design: InvitationDesign, mode?: '3d' | '2d') => void;
  closeQuickPreview: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collections, setCollections] = useState<StationeryCollection[]>(() => loadCollections());
  const [designs, setDesigns] = useState<InvitationDesign[]>(() => loadDesigns());
  const [lookbook, setLookbook] = useState<LookbookItem[]>(() => loadLookbook());
  const [brandConfig, setBrandConfig] = useState<BrandConfig>(() => loadBrandConfig());
  const [heroContent, setHeroContent] = useState<HeroContentConfig>(() => loadHeroContent());
  const [faqs, setFaqs] = useState<StudioFaqItem[]>(() => loadFaqs());

  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedDesignIds());
  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft>(() => loadEnquiryDraft());
  const [demoRecords, setDemoRecords] = useState<DemoEnquiryRecord[]>(() =>
    loadDemoEnquiryRecords()
  );
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSavedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [quickPreviewDesign, setQuickPreviewDesign] = useState<InvitationDesign | null>(null);
  const [quickPreviewInitialMode, setQuickPreviewInitialMode] = useState<'3d' | '2d'>('3d');

  useEffect(() => saveCollections(collections), [collections]);
  useEffect(() => saveDesigns(designs), [designs]);
  useEffect(() => saveLookbook(lookbook), [lookbook]);
  useEffect(() => saveBrandConfig(brandConfig), [brandConfig]);
  useEffect(() => saveHeroContent(heroContent), [heroContent]);
  useEffect(() => saveFaqs(faqs), [faqs]);
  useEffect(() => saveSavedDesignIds(savedIds), [savedIds]);
  useEffect(() => saveEnquiryDraft(enquiryDraft), [enquiryDraft]);

  // Collections CRUD
  const addCollection = (item: StationeryCollection) => {
    setCollections((prev) => [item, ...prev]);
  };
  const updateCollection = (slug: string, patch: Partial<StationeryCollection>) => {
    setCollections((prev) => prev.map((c) => (c.slug === slug ? { ...c, ...patch } : c)));
  };
  const deleteCollection = (slug: string) => {
    setCollections((prev) => prev.filter((c) => c.slug !== slug));
  };

  // Designs CRUD
  const addDesign = (item: InvitationDesign) => {
    setDesigns((prev) => [item, ...prev]);
  };
  const updateDesign = (id: string, patch: Partial<InvitationDesign>) => {
    setDesigns((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  };
  const deleteDesign = (id: string) => {
    setDesigns((prev) => prev.filter((d) => d.id !== id));
    setSavedIds((prev) => prev.filter((sid) => sid !== id));
  };

  // Lookbook CRUD
  const addLookbookItem = (item: LookbookItem) => {
    setLookbook((prev) => [item, ...prev]);
  };
  const updateLookbookItem = (id: string, patch: Partial<LookbookItem>) => {
    setLookbook((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };
  const deleteLookbookItem = (id: string) => {
    setLookbook((prev) => prev.filter((l) => l.id !== id));
  };

  const updateBrandConfig = (patch: Partial<BrandConfig>) => {
    setBrandConfig((prev) => ({ ...prev, ...patch }));
  };

  const updateHeroContent = (patch: Partial<HeroContentConfig>) => {
    setHeroContent((prev) => ({ ...prev, ...patch }));
  };

  const updateFaqs = (items: StudioFaqItem[]) => {
    setFaqs(items);
  };

  const resetAllStudioData = () => {
    clearCmsStorage();
    setCollections(COLLECTIONS);
    setDesigns(INVITATION_DESIGNS);
    setLookbook(LOOKBOOK_ITEMS);
    setBrandConfig(BRAND_CONFIG);
    setHeroContent(HERO_CONTENT);
    setFaqs(STUDIO_FAQS);
  };

  const importStudioJson = (raw: string): { ok: boolean; error?: string } => {
    try {
      const data = JSON.parse(raw);
      if (Array.isArray(data.collections) && data.collections.length > 0) {
        setCollections(data.collections);
      }
      if (Array.isArray(data.designs) && data.designs.length > 0) {
        setDesigns(data.designs);
      }
      if (Array.isArray(data.lookbook) && data.lookbook.length > 0) {
        setLookbook(data.lookbook);
      }
      if (data.brandConfig && typeof data.brandConfig === 'object') {
        setBrandConfig({ ...BRAND_CONFIG, ...data.brandConfig });
      }
      if (data.heroContent && typeof data.heroContent === 'object') {
        setHeroContent({ ...HERO_CONTENT, ...data.heroContent });
      }
      if (Array.isArray(data.faqs)) {
        setFaqs(data.faqs);
      }
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Invalid JSON payload.',
      };
    }
  };

  const toggleSaved = (designId: string) => {
    setSavedIds((prev) =>
      prev.includes(designId) ? prev.filter((id) => id !== designId) : [...prev, designId]
    );
  };

  const isSaved = (designId: string) => savedIds.includes(designId);

  const updateEnquiryDraft = (patch: Partial<EnquiryDraft>) => {
    setEnquiryDraft((prev) => ({ ...prev, ...patch }));
  };

  const selectDesignForEnquiry = (
    design: InvitationDesign,
    preferredExperience?: EnquiryDraft['preferredPresentation']
  ) => {
    const formatMap: Record<string, EnquiryDraft['invitationFormat']> = {
      'Box Invitation': 'Premium invitation boxes',
      'Interactive Digital': 'Digital wedding cards',
      'Animated Digital': 'Animated/video invitations',
    };
    const productType: EnquiryDraft['productType'] =
      design.productAvailability === 'Digital'
        ? 'Digital Wedding Invitation'
        : design.productAvailability === 'Printed & Digital'
          ? 'Printed + Digital Suite'
          : 'Printed Wedding Invitation';

    setEnquiryDraft((prev) => ({
      ...prev,
      selectedDesignId: design.id,
      selectedCollectionSlug: design.collectionSlug,
      culturalStyle: design.categoryLabel,
      productType,
      invitationFormat: formatMap[design.cardFormat] || 'Printed wedding cards',
      preferredPresentation: preferredExperience || prev.preferredPresentation,
      finishes: design.availableFinishes.slice(0, 3),
    }));
  };

  const resetEnquiryDraft = () => {
    setEnquiryDraft(DEFAULT_ENQUIRY_DRAFT);
  };

  const recordDemoEnquiry = (record: DemoEnquiryRecord) => {
    const updated = appendDemoEnquiryRecord(record);
    setDemoRecords(updated);
  };

  const deleteDemoEnquiry = (id: string) => {
    const next = demoRecords.filter((r) => r.id !== id);
    saveDemoEnquiryRecords(next);
    setDemoRecords(next);
  };

  const clearDemoEnquiries = () => {
    saveDemoEnquiryRecords([]);
    setDemoRecords([]);
  };

  const openQuickPreview = (design: InvitationDesign, mode: '3d' | '2d' = '3d') => {
    setQuickPreviewInitialMode(mode);
    setQuickPreviewDesign(design);
  };

  const closeQuickPreview = () => {
    setQuickPreviewDesign(null);
  };

  // Ensure selected design ID remains valid against live designs
  useEffect(() => {
    if (
      designs.length > 0 &&
      enquiryDraft.selectedDesignId &&
      !designs.some((d) => d.id === enquiryDraft.selectedDesignId)
    ) {
      updateEnquiryDraft({ selectedDesignId: designs[0].id });
    }
  }, [designs]);

  return (
    <StoreContext.Provider
      value={{
        collections,
        designs,
        lookbook,
        brandConfig,
        heroContent,
        faqs,
        addCollection,
        updateCollection,
        deleteCollection,
        addDesign,
        updateDesign,
        deleteDesign,
        addLookbookItem,
        updateLookbookItem,
        deleteLookbookItem,
        updateBrandConfig,
        updateHeroContent,
        updateFaqs,
        resetAllStudioData,
        importStudioJson,
        savedIds,
        toggleSaved,
        isSaved,
        enquiryDraft,
        updateEnquiryDraft,
        selectDesignForEnquiry,
        resetEnquiryDraft,
        demoRecords,
        recordDemoEnquiry,
        deleteDemoEnquiry,
        clearDemoEnquiries,
        isSearchOpen,
        setSearchOpen,
        isSavedDrawerOpen,
        setSavedDrawerOpen,
        quickPreviewDesign,
        quickPreviewInitialMode,
        openQuickPreview,
        closeQuickPreview,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
