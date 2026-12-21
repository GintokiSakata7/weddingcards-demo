import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { LightboxModal } from '../../components/gallery/LightboxModal';

export const LookbookPage: React.FC = () => {
  const { lookbook } = useStore();
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(lookbook.map((item) => item.category)))],
    [lookbook]
  );

  const filtered = useMemo(
    () =>
      category === 'All'
        ? lookbook
        : lookbook.filter((item) => item.category === category),
    [category, lookbook]
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
      <section className="border-b border-[#E4DACB] bg-[#F2ECE1] py-14">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
            MAISON VÉRAN · STATIONERY ARCHIVE
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-light text-[#24201B] sm:text-6xl">
            Our Atelier Lookbook
          </h1>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[#6B6258] sm:text-sm">
            Explore close-up macro studies of cotton paper grains, hand-stamped brass wax seals, royal Mughal foil suites, and botanical vellum flat lays. Click any frame to inspect in fullscreen.
          </p>

          <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[10.5px] font-medium tracking-[0.14em] uppercase transition ${
                  category === cat
                    ? 'bg-[#24201B] text-[#FAF7F2]'
                    : 'border border-[#E4DACB] bg-white text-[#6B6258] hover:border-[#B8924C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6 lg:px-10">
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm border border-[#E4DACB] bg-white text-left shadow-sm transition hover:shadow-xl"
            >
              <div className="relative overflow-hidden bg-[#F2ECE1]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#24201B] opacity-0 transition group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-[9.5px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  {item.category}
                </p>
                <h2 className="mt-1 font-editorial text-2xl text-[#24201B]">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#6B6258]">{item.caption}</p>
                <p className="mt-2.5 text-[10px] tracking-[0.12em] text-[#8B6832] uppercase">
                  {item.paperNote}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <LightboxModal
        items={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
};
