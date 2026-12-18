import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { INVITATION_DESIGNS } from '../../data/designs';
import { InvitationShowcase } from '../cards/InvitationShowcase';
import { useStore } from '../../context/StoreContext';
import { EditorialReveal } from '../animations/Reveal';

const FEATURED_3D_IDS = [
  'MV-021',
  'MV-022',
  'MV-023',
  'MV-019',
  'MV-020',
  'MV-001',
  'MV-003',
  'MV-010',
];

export const InvitationGallery3DSection: React.FC = () => {
  const navigate = useNavigate();
  const { selectDesignForEnquiry } = useStore();
  const showcaseDesigns = INVITATION_DESIGNS.filter((d) => FEATURED_3D_IDS.includes(d.id));
  const [activeId, setActiveId] = useState<string>(showcaseDesigns[0]?.id || 'MV-001');

  const activeDesign =
    showcaseDesigns.find((d) => d.id === activeId) || showcaseDesigns[0];

  const handleEnquire = () => {
    selectDesignForEnquiry(activeDesign, '3D + 2D');
    navigate(`/enquire?design=${encodeURIComponent(activeDesign.slug)}`);
  };

  return (
    <section
      id="gallery-3d"
      className="relative overflow-hidden bg-[#1D1815] py-20 text-[#FAF7F2] sm:py-28"
    >
      {/* Subtle Foil Hairline Top */}
      <div className="hairline-gold absolute inset-x-0 top-0" />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#FAF7F2]/12 pb-8 lg:flex-row lg:items-end">
          <EditorialReveal direction="left">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.24em] text-[#D6B77B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              THE 3D INVITATION GALLERY
            </div>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light sm:text-5xl">
              Hold, Open &amp; Inspect Every Card.
            </h2>
          </EditorialReveal>
          <p className="max-w-lg text-xs leading-relaxed text-[#FAF7F2]/72 sm:text-sm">
            Drag any card in 3D space to feel its paper thickness, flip to inspect the back colophon, swing open gatefold and velvet box lids, turn hardcover booklet pages, or toggle instantly to flat 2D print proofs.
          </p>
        </div>

        {/* Selector Strip across Physical Presentation Styles */}
        <div className="no-scrollbar mb-8 flex gap-3 overflow-x-auto pb-2">
          {showcaseDesigns.map((d) => {
            const active = d.id === activeDesign.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveId(d.id)}
                className={`flex shrink-0 items-center gap-3 rounded-sm border px-4 py-3 text-left transition ${
                  active
                    ? 'border-[#D6B77B] bg-[#2D2520] text-[#FAF7F2]'
                    : 'border-[#FAF7F2]/15 bg-[#241E1A] text-[#FAF7F2]/70 hover:border-[#D6B77B]/50'
                }`}
              >
                <img
                  src={d.mainImage}
                  alt={d.name}
                  className="h-11 w-10 rounded-xs object-cover"
                />
                <div>
                  <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[#D6B77B] uppercase">
                    {d.cardFormat}
                  </p>
                  <p className="font-editorial text-lg leading-tight">{d.name}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive 3D / 2D Stage + Spec Sidebar */}
        <div className="grid grid-cols-1 items-start gap-8 rounded-sm border border-[#D6B77B]/25 bg-[#FAF7F2] p-4 text-[#24201B] shadow-2xl sm:p-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InvitationShowcase design={activeDesign} initialMode="3d" />
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:col-span-4 lg:pt-12">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                <span>{activeDesign.id}</span>
                <span>{activeDesign.categoryLabel}</span>
              </div>

              <h3 className="font-editorial text-3xl text-[#24201B]">
                {activeDesign.name}
              </h3>

              <p className="text-xs leading-relaxed text-[#6B6258] sm:text-sm">
                {activeDesign.description}
              </p>

              <div className="space-y-2.5 border-y border-[#E4DACB] py-4 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6258]">Card Format</span>
                  <span className="font-medium text-[#24201B]">{activeDesign.cardFormat}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6258]">Paper Stock</span>
                  <span className="text-right font-medium text-[#24201B]">
                    {activeDesign.surface.thicknessMm}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6258]">Availability</span>
                  <span className="font-medium text-[#24201B]">
                    {activeDesign.productAvailability}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6B6258]">Typography</span>
                  <span className="text-right font-medium text-[#24201B]">
                    {activeDesign.typographyStyle}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                  Available Finishes
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeDesign.availableFinishes.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-[#E4DACB] bg-[#F2ECE1] px-2.5 py-1 text-[10px] text-[#24201B]"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleEnquire}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#24201B] px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B77B]" />
                Select &amp; Enquire on WhatsApp
              </button>
              <Link
                to={`/design/${activeDesign.slug}`}
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#24201B]/25 px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#24201B] uppercase transition hover:border-[#24201B]"
              >
                View Full Suite &amp; Photos
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
