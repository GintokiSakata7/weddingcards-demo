import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { getDesignBySlug, INVITATION_DESIGNS } from '../../data/designs';
import { InvitationShowcase } from '../../components/cards/InvitationShowcase';
import { DesignCard } from '../../components/cards/DesignCard';
import { useStore } from '../../context/StoreContext';

export const DesignDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isSaved, toggleSaved, selectDesignForEnquiry } = useStore();

  const design = getDesignBySlug(slug) || INVITATION_DESIGNS[0];
  const photos = [
    design.mainImage,
    design.frontArtworkImage,
    ...design.insideArtworkImages,
    design.envelopeImage,
  ].filter((img, idx, arr) => Boolean(img) && arr.indexOf(img) === idx);

  const [activePhoto, setActivePhoto] = useState(photos[0]);

  const related = INVITATION_DESIGNS.filter(
    (d) =>
      d.id !== design.id &&
      (d.collectionSlug === design.collectionSlug || d.designStyle === design.designStyle)
  ).slice(0, 3);

  const saved = isSaved(design.id);

  const handleEnquire = () => {
    selectDesignForEnquiry(design);
    navigate(`/enquire?design=${encodeURIComponent(design.slug)}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DACB] pb-4 text-xs">
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-[#6B6258] uppercase hover:text-[#24201B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Catalogue
          </Link>
          <div className="flex items-center gap-2 text-[10.5px] tracking-[0.16em] text-[#8B6832] uppercase">
            <span>{design.id}</span>
            <span>·</span>
            <Link to={`/collections/${design.collectionSlug}`} className="hover:underline">
              {design.categoryLabel}
            </Link>
          </div>
        </div>

        {/* Main Interactive Presentation + Spec Column */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Large Interactive 3D & 2D Stage + Real Photography Strip */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-sm border border-[#E4DACB] bg-white p-4 shadow-md sm:p-6">
              <InvitationShowcase design={design} initialMode="3d" />
            </div>

            {/* Real Stationery Photography Gallery */}
            <div className="rounded-sm border border-[#E4DACB] bg-white p-4 sm:p-6">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                Studio Photography &amp; Material Details
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="overflow-hidden rounded-sm border border-[#E4DACB] sm:col-span-9">
                  <img
                    src={activePhoto}
                    alt={`${design.name} studio photograph`}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto sm:col-span-3 sm:flex-col">
                  {photos.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActivePhoto(img)}
                      className={`shrink-0 overflow-hidden rounded-sm border transition ${
                        activePhoto === img
                          ? 'border-[#5A1E24] ring-1 ring-[#5A1E24]'
                          : 'border-[#E4DACB] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${design.name} view ${i + 1}`}
                        className="h-16 w-20 object-cover sm:h-20 sm:w-full"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Specifications, Finishes, Suite & Enquiry CTA */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#E4DACB] bg-white p-6 shadow-md sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                    {design.id} · {design.designStyle} · {design.cardFormat}
                  </p>
                  <h1 className="mt-1.5 font-editorial text-4xl font-light text-[#24201B]">
                    {design.name}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSaved(design.id)}
                  aria-label="Save design"
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                    saved
                      ? 'border-[#5A1E24] bg-[#5A1E24] text-[#FAF7F2]'
                      : 'border-[#E4DACB] text-[#24201B] hover:border-[#B8924C]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#6B6258]">{design.description}</p>
              <p className="mt-2 text-xs italic text-[#8B6832]">{design.craftNote}</p>

              {/* Quotation Callout */}
              <div className="mt-5 flex items-center justify-between rounded-sm border border-[#D6B77B]/45 bg-[#FAF7F2] px-4 py-3">
                <div>
                  <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                    Customised Atelier Pricing
                  </p>
                  <p className="text-sm font-medium text-[#24201B]">{design.pricingLabel}</p>
                </div>
                <span className="rounded-full bg-[#24201B] px-3 py-1 text-[10px] tracking-[0.14em] text-[#FAF7F2] uppercase">
                  {design.productAvailability}
                </span>
              </div>

              {/* Technical Specifications */}
              <div className="mt-6 space-y-2.5 border-y border-[#E4DACB] py-5 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6258]">Paper &amp; Structure</span>
                  <span className="text-right font-medium text-[#24201B]">{design.paperType}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6258]">Typography Style</span>
                  <span className="text-right font-medium text-[#24201B]">
                    {design.typographyStyle}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#6B6258]">Digital Formats</span>
                  <span className="text-right font-medium text-[#24201B]">
                    {design.digitalFormatsAvailable.join(', ') || 'On Request'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#6B6258]">Colour Palette</span>
                  <div className="flex items-center gap-1.5">
                    {design.colourPalette.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                    <span className="ml-1 font-medium text-[#24201B]">
                      {design.paletteFilterTag}
                    </span>
                  </div>
                </div>
              </div>

              {/* Finishing Options */}
              <div className="mt-5">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  Available Finishing Options
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {design.availableFinishes.map((f) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-3 py-1 text-[11px] text-[#24201B]"
                    >
                      <Sparkles className="h-3 w-3 text-[#B8924C]" />
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Complete Suite Pieces */}
              <div className="mt-6">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  Complete Invitation Suite Components
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-[#24201B] sm:grid-cols-2">
                  {design.suitePieces.map((piece) => (
                    <li key={piece} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#8B6832]" />
                      {piece}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary WhatsApp Enquiry CTA */}
              <div className="mt-7 space-y-2.5">
                <button
                  type="button"
                  onClick={handleEnquire}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#24201B] px-6 py-4 text-xs font-semibold tracking-[0.18em] text-[#FAF7F2] uppercase shadow-lg transition hover:bg-[#5A1E24]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D6B77B]" />
                  Enquire About This Design on WhatsApp
                </button>
                <p className="text-center text-[11px] text-[#6B6258]">
                  Pre-selects {design.name} ({design.id}) inside your bespoke consultation brief.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Designs */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[#E4DACB] pt-14">
            <h2 className="mb-8 font-editorial text-3xl font-light text-[#24201B] sm:text-4xl">
              Complementary Designs You May Admire
            </h2>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <DesignCard key={r.id} design={r} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
