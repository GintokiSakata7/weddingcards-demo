import React, { createContext, useContext, useEffect, useState } from 'react';
import { DemoEnquiryRecord, EnquiryDraft, InvitationDesign } from '../types';
import {
  appendDemoEnquiryRecord,
  DEFAULT_ENQUIRY_DRAFT,
  loadDemoEnquiryRecords,
  loadEnquiryDraft,
  loadSavedDesignIds,
  saveEnquiryDraft,
  saveSavedDesignIds,
} from '../services/storage';
import { getDesignById } from '../data/designs';

interface StoreContextValue {
  savedIds: string[];
  toggleSaved: (designId: string) => void;
  isSaved: (designId: string) => boolean;
  enquiryDraft: EnquiryDraft;
  updateEnquiryDraft: (patch: Partial<EnquiryDraft>) => void;
  selectDesignForEnquiry: (design: InvitationDesign, preferredExperience?: EnquiryDraft['preferredPresentation']) => void;
  resetEnquiryDraft: () => void;
  demoRecords: DemoEnquiryRecord[];
  recordDemoEnquiry: (record: DemoEnquiryRecord) => void;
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
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedDesignIds());
  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft>(() => loadEnquiryDraft());
  const [demoRecords, setDemoRecords] = useState<DemoEnquiryRecord[]>(() => loadDemoEnquiryRecords());
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSavedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [quickPreviewDesign, setQuickPreviewDesign] = useState<InvitationDesign | null>(null);
  const [quickPreviewInitialMode, setQuickPreviewInitialMode] = useState<'3d' | '2d'>('3d');

  useEffect(() => {
    saveSavedDesignIds(savedIds);
  }, [savedIds]);

  useEffect(() => {
    saveEnquiryDraft(enquiryDraft);
  }, [enquiryDraft]);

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

  const openQuickPreview = (design: InvitationDesign, mode: '3d' | '2d' = '3d') => {
    setQuickPreviewInitialMode(mode);
    setQuickPreviewDesign(design);
  };

  const closeQuickPreview = () => {
    setQuickPreviewDesign(null);
  };

  // Ensure selected design ID remains valid on mount
  useEffect(() => {
    if (enquiryDraft.selectedDesignId && !getDesignById(enquiryDraft.selectedDesignId)) {
      updateEnquiryDraft({ selectedDesignId: 'MV-001' });
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        savedIds,
        toggleSaved,
        isSaved,
        enquiryDraft,
        updateEnquiryDraft,
        selectDesignForEnquiry,
        resetEnquiryDraft,
        demoRecords,
        recordDemoEnquiry,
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
