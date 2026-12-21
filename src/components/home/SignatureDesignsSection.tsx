import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { DesignCard } from '../cards/DesignCard';
import { EditorialReveal } from '../animations/Reveal';

export const SignatureDesignsSection: React.FC = () => {
  const { designs } = useStore();
  const [filterMode, setFilterMode] = useState<'all' | 'idols' | 'printed' | 'digital'>('all');

  const curated = designs.filter((d) => {
    if (filterMode === 'idols') return Boolean(d.hasIndianIdol);
    if (filterMode === 'printed') return d.productAvailability.includes('Printed');
    if (filterMode === 'digital') return d.productAvailability.includes('Digital');
    return d.featured;
  });

  // On default Featured view, show newly added featured items first or standard curated mix
  const preferredIds = ['MV-021', 'MV-020', 'MV-022', 'MV-023', 'MV-019', 'MV-003'];
  const visible =
    filterMode === 'all'
      ? [
          ...curated.filter((d) => !preferredIds.includes(d.id)),
          ...curated.filter((d) => preferredIds.includes(d.id)),
        ].slice(0, 6)
      : curated.slice(0, 6);

  return (
    <section className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E4DACB] pb-8 md:flex-row md:items-end">
          <EditorialReveal direction="left">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              SIGNATURE DESIGNS
            </p>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
              Curated Physical, Idol &amp; Digital Editions.
            </h2>
          </EditorialReveal>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'Featured Suites' },
              { id: 'idols', label: 'Indian Idol Cards' },
              { id: 'printed', label: 'Printed Stationery' },
              { id: 'digital', label: 'Digital Invitations' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setFilterMode(tab.id as 'all' | 'idols' | 'printed' | 'digital')
                }
                className={`rounded-full px-4 py-2 text-[10.5px] font-medium tracking-[0.15em] uppercase transition ${
                  filterMode === tab.id
                    ? 'bg-[#24201B] text-[#FAF7F2]'
                    : 'border border-[#E4DACB] bg-white text-[#6B6258] hover:border-[#B8924C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((design) => (
            <DesignCard key={design.id} design={design} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2.5 rounded-sm border border-[#24201B] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#24201B] uppercase transition hover:bg-[#24201B] hover:text-[#FAF7F2]"
          >
            Browse All {designs.length} Designs in Catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
