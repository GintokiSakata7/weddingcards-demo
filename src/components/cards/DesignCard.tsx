import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Box, Heart, Layers, MessageCircle } from 'lucide-react';
import { InvitationDesign } from '../../types';
import { useStore } from '../../context/StoreContext';

interface DesignCardProps {
  design: InvitationDesign;
}

export const DesignCard: React.FC<DesignCardProps> = ({ design }) => {
  const navigate = useNavigate();
  const { isSaved, toggleSaved, openQuickPreview, selectDesignForEnquiry } = useStore();
  const saved = isSaved(design.id);

  const handleEnquire = () => {
    selectDesignForEnquiry(design);
    navigate(`/enquire?design=${encodeURIComponent(design.slug)}`);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#E4DACB] bg-[#FFFFFF] transition duration-300 hover:border-[#B8924C]/60 hover:shadow-[0_18px_40px_-24px_rgba(36,32,27,0.32)]">
      {/* Invitation Photography */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F2ECE1]">
        <Link to={`/design/${design.slug}`} className="block h-full w-full">
          <img
            src={design.mainImage}
            alt={`${design.name} luxury wedding invitation`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 left-3 right-12 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#FAF7F2]/92 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.14em] text-[#24201B] uppercase backdrop-blur-sm">
            {design.id}
          </span>
          <span className="rounded-full bg-[#24201B]/82 px-2.5 py-1 text-[9.5px] tracking-[0.13em] text-[#FAF7F2] uppercase backdrop-blur-sm">
            {design.productAvailability}
          </span>
          {design.hasIndianIdol && design.idolMotifLabel && (
            <span className="rounded-full border border-[#D6B77B]/60 bg-[#3D1216]/90 px-2.5 py-1 text-[9px] font-medium tracking-[0.12em] text-[#EFE3C8] uppercase backdrop-blur-sm">
              {design.idolMotifLabel}
            </span>
          )}
        </div>

        {/* Save Button */}
        <button
          type="button"
          onClick={() => toggleSaved(design.id)}
          aria-label={saved ? `Remove ${design.name} from saved` : `Save ${design.name}`}
          className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition ${
            saved
              ? 'border-[#5A1E24] bg-[#5A1E24] text-[#FAF7F2]'
              : 'border-[#E4DACB] bg-[#FAF7F2]/90 text-[#24201B] hover:border-[#B8924C]'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
        </button>

        {/* 3D / 2D Instant Inspection Overlay Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openQuickPreview(design, '3d')}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#24201B]/92 px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-[#FAF7F2] uppercase backdrop-blur-sm transition hover:bg-[#5A1E24]"
          >
            <Box className="h-3 w-3 text-[#D6B77B]" />
            3D Preview
          </button>
          <button
            type="button"
            onClick={() => openQuickPreview(design, '2d')}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E4DACB] bg-[#FAF7F2]/95 px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-[#24201B] uppercase backdrop-blur-sm transition hover:border-[#B8924C]"
          >
            <Layers className="h-3 w-3 text-[#8B6832]" />
            2D Proof
          </button>
        </div>
      </div>

      {/* Specification & Metadata */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.16em] text-[#8B6832] uppercase">
            <span>{design.categoryLabel}</span>
            <span>{design.cardFormat}</span>
          </div>

          <Link to={`/design/${design.slug}`} className="mt-1.5 block">
            <h3 className="font-editorial text-2xl font-medium text-[#24201B] transition group-hover:text-[#5A1E24]">
              {design.name}
            </h3>
          </Link>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6B6258]">
            {design.description}
          </p>

          {/* Finishes */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {design.availableFinishes.slice(0, 3).map((finish) => (
              <span
                key={finish}
                className="rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] text-[#6B6258]"
              >
                {finish}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 border-t border-[#E4DACB] pt-4">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="text-[10.5px] tracking-[0.14em] text-[#6B6258] uppercase">
              Bespoke Pricing
            </span>
            <span className="font-medium text-[#24201B]">{design.pricingLabel}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/design/${design.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-sm border border-[#24201B]/25 px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-[#24201B] uppercase transition hover:border-[#24201B] hover:bg-[#FAF7F2]"
            >
              Details
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleEnquire}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#24201B] px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
            >
              <MessageCircle className="h-3 w-3 text-[#D6B77B]" />
              Enquire
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
