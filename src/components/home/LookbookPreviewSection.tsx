import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { LightboxModal } from '../gallery/LightboxModal';
import { EditorialReveal } from '../animations/Reveal';

export const LookbookPreviewSection: React.FC = () => {
  const { lookbook } = useStore();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const previewItems = lookbook.slice(0, 8);

  return (
    <section className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E4DACB] pb-8 md:flex-row md:items-end">
          <EditorialReveal direction="left">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              OUR LOOKBOOK
            </p>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
              Editorial Portraits of Fine Print.
            </h2>
          </EditorialReveal>
          <Link
            to="/lookbook"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#24201B] uppercase underline decoration-[#B8924C] underline-offset-8 hover:text-[#5A1E24]"
          >
            Open Full Lookbook Gallery
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Varied Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {previewItems.map((item, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-5 lg:row-span-2'
                : idx === 1
                  ? 'lg:col-span-7'
                  : idx === 2 || idx === 3
                    ? 'lg:col-span-3'
                    : idx === 4 || idx === 5
                      ? 'lg:col-span-6'
                      : 'lg:col-span-6';
            const aspectClass =
              idx === 0
                ? 'aspect-[4/5] lg:h-full'
                : idx === 1
                  ? 'aspect-[16/9]'
                  : 'aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative overflow-hidden rounded-sm border border-[#E4DACB] bg-[#F2ECE1] text-left ${spanClass}`}
              >
                <div className={`w-full overflow-hidden ${aspectClass}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1815]/80 via-transparent to-transparent opacity-85 transition group-hover:opacity-95" />
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#24201B] opacity-0 transition group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
                <div className="absolute inset-x-4 bottom-4 text-[#FAF7F2]">
                  <p className="text-[9.5px] tracking-[0.18em] text-[#D6B77B] uppercase">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-editorial text-xl">{item.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={previewItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
};
