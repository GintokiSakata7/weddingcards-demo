import React from 'react';
import { SignatureHero } from '../../components/hero/SignatureHero';
import { BrandIntroSection } from '../../components/home/BrandIntroSection';
import { CollectionsShowcaseSection } from '../../components/home/CollectionsShowcaseSection';
import { InvitationGallery3DSection } from '../../components/home/InvitationGallery3DSection';
import { SignatureDesignsSection } from '../../components/home/SignatureDesignsSection';
import { CinematicFilmSection } from '../../components/home/CinematicFilmSection';
import { CraftsmanshipSection } from '../../components/home/CraftsmanshipSection';
import { SuitesSection } from '../../components/home/SuitesSection';
import { LookbookPreviewSection } from '../../components/home/LookbookPreviewSection';
import { HowItWorksSection } from '../../components/home/HowItWorksSection';
import { CustomStudioSection } from '../../components/home/CustomStudioSection';
import { FaqSection } from '../../components/home/FaqSection';

export const HomePage: React.FC = () => {
  return (
    <>
      <SignatureHero />
      <BrandIntroSection />
      <CollectionsShowcaseSection />
      <InvitationGallery3DSection />
      <SignatureDesignsSection />
      <CinematicFilmSection />
      <CraftsmanshipSection />
      <SuitesSection />
      <LookbookPreviewSection />
      <HowItWorksSection />
      <CustomStudioSection />
      <FaqSection />
    </>
  );
};
