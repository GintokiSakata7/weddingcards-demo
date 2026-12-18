import React, { useState } from 'react';
import { CRAFTSMANSHIP_DISCIPLINES } from '../../data/gallery';
import { EditorialReveal } from '../animations/Reveal';

const FINISH_TAGS = [
  '600–700 GSM Cotton Rag',
  '24k Champagne Foil',
  'Blind Debossing',
  'Platen Letterpress',
  'Hand-Stamped Wax Seals',
  'Micro-Laser Cutting',
  'Hand-Torn Deckle Edges',
  'Lined Envelopes & Tassels',
  'Rigid Velvet Boxes',
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeId, setActiveId] = useState(CRAFTSMANSHIP_DISCIPLINES[0].id);
  const current =
    CRAFTSMANSHIP_DISCIPLINES.find((c) => c.id === activeId) || CRAFTSMANSHIP_DISCIPLINES[0];

  return (
    <section
      id="craftsmanship"
      className="relative bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#E4DACB] pb-8 lg:grid-cols-12 lg:items-end">
          <EditorialReveal direction="left" className="lg:col-span-7">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              THE ART OF CRAFTSMANSHIP
            </p>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
              Tactile Details Felt at First Touch.
            </h2>
          </EditorialReveal>
          <p className="text-xs leading-relaxed text-[#6B6258] sm:text-sm lg:col-span-5">
            From raw cotton mills to sculpted brass dies, every Maison Véran card undergoes multiple studio stages so the weight, grain, and light reflection speak before a single word is read.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive Discipline List */}
          <div className="space-y-3 lg:col-span-6">
            {CRAFTSMANSHIP_DISCIPLINES.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full rounded-sm border p-5 text-left transition ${
                    active
                      ? 'border-[#B8924C] bg-[#F2ECE1] shadow-sm'
                      : 'border-[#E4DACB] bg-white hover:border-[#B8924C]/50'
                  }`}
                >
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl text-[#24201B]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B6258]">{item.summary}</p>
                </button>
              );
            })}

            {/* Craft Finish Pills */}
            <div className="pt-4">
              <p className="mb-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                Studio Finishes &amp; Techniques Available
              </p>
              <div className="flex flex-wrap gap-2">
                {FINISH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E4DACB] bg-white px-3 py-1 text-[10.5px] text-[#24201B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Real Studio Macro Image Reveal */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#E4DACB] bg-white p-2.5 shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F2ECE1]">
                <img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs">
                <span className="font-editorial text-lg italic text-[#24201B]">
                  {current.title}
                </span>
                <span className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                  Atelier Macro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
