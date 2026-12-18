import React, { useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';
import { InvitationDesign } from '../../types';
import { CardMotifOverlay } from '../card-3d/CardMotifs';

interface Invitation2DViewerProps {
  design: InvitationDesign;
  compact?: boolean;
}

type FlatTab = 'front' | 'inside' | 'back' | 'inserts' | 'envelope';

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 125;
}

export const Invitation2DViewer: React.FC<Invitation2DViewerProps> = ({
  design,
  compact = false,
}) => {
  const [activeTab, setActiveTab] = useState<FlatTab>('front');
  const { surface } = design;
  const darkFront = isDarkHex(surface.paperHex);
  const frontTextColor = darkFront ? '#FAF7F2' : surface.inkHex;

  const tabs: Array<{ id: FlatTab; label: string }> = [
    { id: 'front', label: 'Front' },
    { id: 'inside', label: 'Inner Pages' },
    { id: 'back', label: 'Back' },
    { id: 'inserts', label: 'Inserts' },
    { id: 'envelope', label: 'Envelope' },
  ];

  return (
    <div className="flex flex-col">
      {/* Flat Tab Bar */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition ${
                active
                  ? 'bg-[#24201B] text-[#FAF7F2]'
                  : 'border border-[#E4DACB] bg-[#FAF7F2] text-[#6B6258] hover:border-[#B8924C] hover:text-[#24201B]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Flat Artwork Proof Canvas */}
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden rounded-sm border border-[#E4DACB] bg-[#F5F0E6] p-5 ${
          compact ? 'min-h-[340px]' : 'min-h-[430px]'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30 paper-grain" />

        {activeTab === 'front' && (
          <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 items-center gap-5 sm:grid-cols-2">
            {/* Print-ready Flat Artwork Plate */}
            <div
              className="relative mx-auto flex aspect-[5/7] w-full max-w-[235px] flex-col items-center justify-between overflow-hidden border border-[#D6B77B]/50 p-6 text-center shadow-lg"
              style={{ backgroundColor: surface.paperHex, color: frontTextColor }}
            >
              <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.75} />
              <span className="relative z-10 text-[9px] tracking-[0.22em] uppercase" style={{ color: surface.foilHex }}>
                {surface.frontEyebrow}
              </span>
              <div className="relative z-10 space-y-2">
                <h4 className="font-editorial text-2xl leading-tight italic">
                  {surface.frontHeadline}
                </h4>
                <p className="text-[10px] leading-relaxed opacity-75">{surface.frontSubline}</p>
                <p className="pt-1 text-[10px] font-semibold tracking-[0.15em] uppercase" style={{ color: surface.foilHex }}>
                  {surface.dateSample}
                </p>
                <p className="text-[9px] opacity-70">{surface.venueSample}</p>
              </div>
              <span className="relative z-10 text-[8.5px] tracking-[0.18em] uppercase opacity-65">
                FLAT PROOF · {design.id}
              </span>
            </div>

            {/* Real Studio Reference Photograph */}
            <div className="space-y-3">
              <div className="overflow-hidden rounded-sm border border-[#E4DACB] bg-white shadow-sm">
                <img
                  src={design.frontArtworkImage}
                  alt={`${design.name} front flat stationery proof`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="space-y-1 text-left">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                  Front Artwork &amp; Stock
                </p>
                <p className="text-xs leading-relaxed text-[#6B6258]">{design.paperType}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {design.colourPalette.map((hex) => (
                    <span
                      key={hex}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-2 py-0.5 text-[9.5px] text-[#6B6258]"
                    >
                      <span className="h-2.5 w-2.5 rounded-full border border-black/15" style={{ backgroundColor: hex }} />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inside' && (
          <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              className="flex aspect-[5/7] flex-col items-center justify-center border border-[#E4DACB] p-6 text-center shadow-md"
              style={{ backgroundColor: surface.innerHex, color: surface.inkHex }}
            >
              <Sparkles className="mb-3 h-4 w-4" style={{ color: surface.foilHex }} />
              <p className="font-editorial text-xl leading-relaxed italic">
                “{surface.insideQuote}”
              </p>
              <div className="my-4 h-[1px] w-12 bg-[#B8924C]/40" />
              <p className="text-[10px] tracking-[0.14em] uppercase opacity-70">
                {surface.brideSample} &amp; {surface.groomSample}
              </p>
            </div>
            <div
              className="flex aspect-[5/7] flex-col justify-between border border-[#E4DACB] p-6 shadow-md"
              style={{ backgroundColor: surface.innerHex, color: surface.inkHex }}
            >
              <div>
                <p className="text-[9px] font-semibold tracking-[0.2em] uppercase" style={{ color: surface.foilHex }}>
                  CELEBRATION TIMELINE
                </p>
                <h4 className="mt-1 font-editorial text-xl italic">Order of Ceremonies</h4>
              </div>
              <div className="space-y-3">
                {surface.insideSchedule.map((item) => (
                  <div key={item.event} className="border-b border-black/10 pb-2">
                    <p className="text-[9.5px] font-semibold tracking-[0.14em] uppercase" style={{ color: surface.foilHex }}>
                      {item.time}
                    </p>
                    <p className="font-editorial text-base">{item.event}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] leading-relaxed opacity-70">{surface.rsvpNote}</p>
            </div>
          </div>
        )}

        {activeTab === 'back' && (
          <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 items-center gap-5 sm:grid-cols-2">
            <div
              className="mx-auto flex aspect-[5/7] w-full max-w-[235px] flex-col items-center justify-between border border-[#D6B77B]/40 p-6 text-center shadow-lg"
              style={{ backgroundColor: surface.innerHex, color: surface.inkHex }}
            >
              <span className="text-[9px] tracking-[0.2em] uppercase opacity-60">
                BACK FACE · COLOPHON
              </span>
              <div className="space-y-2.5">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border text-xs tracking-widest"
                  style={{ borderColor: surface.foilHex, color: surface.foilHex }}
                >
                  {surface.waxMonogram}
                </div>
                <p className="font-editorial text-lg italic">{design.name}</p>
                <p className="text-[10px] leading-relaxed opacity-75">{design.craftNote}</p>
              </div>
              <span className="text-[8.5px] tracking-[0.18em] uppercase opacity-60">
                MAISON VÉRAN · {design.id}
              </span>
            </div>
            <div className="overflow-hidden rounded-sm border border-[#E4DACB] bg-white shadow-sm">
              <img
                src={design.backArtworkImage}
                alt={`${design.name} paper and back texture`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-3 text-xs text-[#6B6258]">{surface.surfaceLabel}</div>
            </div>
          </div>
        )}

        {activeTab === 'inserts' && (
          <div className="relative z-10 w-full max-w-2xl">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {design.suitePieces.map((piece, idx) => (
                <div
                  key={piece}
                  className="flex flex-col justify-between rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between text-[9px] tracking-[0.18em] text-[#8B6832] uppercase">
                    <span>0{idx + 1}</span>
                    <Layers className="h-3 w-3" />
                  </div>
                  <div className="my-4 border-y border-[#E4DACB] py-3 text-center">
                    <p className="font-editorial text-base italic text-[#24201B]">{piece}</p>
                    <p className="mt-1 text-[9.5px] text-[#6B6258]">
                      Coordinated {design.paletteFilterTag}
                    </p>
                  </div>
                  <p className="text-[9.5px] text-[#6B6258]">Customisable wording &amp; dimensions</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'envelope' && (
          <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 items-center gap-5 sm:grid-cols-2">
            <div
              className="relative mx-auto aspect-[7/5] w-full max-w-[290px] overflow-hidden rounded-sm border border-black/15 shadow-lg"
              style={{ backgroundColor: surface.envelopeHex }}
            >
              <div
                className="absolute inset-x-0 top-0 h-28"
                style={{
                  backgroundColor: surface.envelopeLinerHex,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
              <div
                className="absolute top-[88px] left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 text-[10px] font-semibold tracking-wider text-[#FAF7F2] shadow-md"
                style={{
                  background: `radial-gradient(circle at 30% 30%, #EFE3C8 0%, ${surface.waxSealHex} 60%, #4A3114 100%)`,
                }}
              >
                {surface.waxMonogram}
              </div>
              <div className="absolute inset-x-0 bottom-4 text-center text-[10px] tracking-[0.2em] text-[#FAF7F2]/80 uppercase">
                Custom Lined Envelope &amp; Wax Crest
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="overflow-hidden rounded-sm border border-[#E4DACB] bg-white shadow-sm">
                <img
                  src={design.envelopeImage}
                  alt={`${design.name} envelope presentation`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="text-xs leading-relaxed text-[#6B6258]">
                Includes bespoke interior liner, custom monogram wax seal ({surface.waxMonogram}), and guest addressing in matching calligraphy.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
