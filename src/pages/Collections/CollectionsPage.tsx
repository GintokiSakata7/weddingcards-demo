import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { DesignCard } from '../../components/cards/DesignCard';

export const CollectionsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { collections, designs } = useStore();
  const activeCollection = slug ? collections.find((c) => c.slug === slug) : undefined;

  const [query, setQuery] = useState('');
  const [styleTone, setStyleTone] = useState<'All' | 'Traditional' | 'Modern'>('All');
  const [availability, setAvailability] = useState<'All' | 'Printed' | 'Digital'>(() => {
    const param = searchParams.get('availability');
    return param === 'Printed' || param === 'Digital' ? param : 'All';
  });
  const [formatFilter, setFormatFilter] = useState<string>('All');
  const [paletteFilter, setPaletteFilter] = useState<string>('All');
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(false);
  const [idolOnly, setIdolOnly] = useState<boolean>(false);
  const [require3D, setRequire3D] = useState<boolean>(false);

  useEffect(() => {
    const param = searchParams.get('availability');
    if (param === 'Printed' || param === 'Digital') {
      setAvailability(param);
    }
  }, [searchParams]);

  const formats = useMemo(
    () => ['All', ...Array.from(new Set(designs.map((d) => d.cardFormat)))],
    [designs]
  );

  const palettes = useMemo(
    () => ['All', ...Array.from(new Set(designs.map((d) => d.paletteFilterTag)))],
    [designs]
  );

  const filtered = useMemo(() => {
    return designs.filter((d) => {
      if (slug && d.collectionSlug !== slug) return false;
      if (styleTone !== 'All' && d.traditionalOrModern !== styleTone) return false;
      if (availability === 'Printed' && !d.productAvailability.includes('Printed')) return false;
      if (availability === 'Digital' && !d.productAvailability.includes('Digital')) {
        return false;
      }
      if (formatFilter !== 'All' && d.cardFormat !== formatFilter) return false;
      if (paletteFilter !== 'All' && d.paletteFilterTag !== paletteFilter) return false;
      if (featuredOnly && !d.featured) return false;
      if (idolOnly && !d.hasIndianIdol) return false;
      if (require3D && !d.supports3D) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hit =
          d.name.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q) ||
          d.categoryLabel.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.availableFinishes.some((f) => f.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [designs, slug, styleTone, availability, formatFilter, paletteFilter, featuredOnly, idolOnly, require3D, query]);

  const clearFilters = () => {
    setQuery('');
    setStyleTone('All');
    setAvailability('All');
    setFormatFilter('All');
    setPaletteFilter('All');
    setFeaturedOnly(false);
    setIdolOnly(false);
    setRequire3D(false);
    if (searchParams.has('availability')) {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
      {/* Collection / Catalogue Banner */}
      <section
        className="border-b border-[#E4DACB] py-12 sm:py-16"
        style={{
          backgroundColor: activeCollection ? activeCollection.themeBg : '#F2ECE1',
          color: activeCollection ? activeCollection.themeText : '#24201B',
        }}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <p
            className="text-[10.5px] font-semibold tracking-[0.24em] uppercase"
            style={{ color: activeCollection ? activeCollection.themeAccent : '#8B6832' }}
          >
            {activeCollection ? activeCollection.eyebrow : 'MAISON VÉRAN · COMPLETE CATALOGUE'}
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-light sm:text-6xl">
            {activeCollection ? activeCollection.name : 'Wedding Invitation Catalogue'}
          </h1>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed opacity-80 sm:text-sm">
            {activeCollection
              ? activeCollection.description
              : 'Browse 18 curated physical and digital wedding stationery editions. Inspect every card in interactive 3D or flat 2D proofs before enquiring.'}
          </p>

          {/* Collection Pill Navigation */}
          <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
            <Link
              to="/collections"
              className={`shrink-0 rounded-full border px-4 py-1.5 text-[10.5px] font-medium tracking-[0.14em] uppercase transition ${
                !slug
                  ? 'border-[#B8924C] bg-[#24201B] text-[#FAF7F2]'
                  : 'border-current/20 bg-white/80 text-[#24201B] hover:border-[#B8924C]'
              }`}
            >
              All {collections.length} Collections
            </Link>
            {collections.map((c) => {
              const active = c.slug === slug;
              return (
                <Link
                  key={c.slug}
                  to={`/collections/${c.slug}`}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-[10.5px] font-medium tracking-[0.14em] uppercase transition ${
                    active
                      ? 'border-[#D6B77B] bg-[#D6B77B] text-[#24201B]'
                      : 'border-current/20 bg-white/85 text-[#24201B] hover:border-[#B8924C]'
                  }`}
                >
                  {c.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="mx-auto max-w-[1400px] px-4 pt-10 sm:px-6 lg:px-10">
        <div className="rounded-sm border border-[#E4DACB] bg-white p-5 shadow-xs">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DACB] pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#24201B] uppercase">
              <SlidersHorizontal className="h-4 w-4 text-[#8B6832]" />
              Filter Invitations
              <span className="ml-1 rounded-full bg-[#F2ECE1] px-2.5 py-0.5 text-[10px] text-[#6B6258]">
                {filtered.length} designs
              </span>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase hover:text-[#5A1E24]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Search Input */}
            <div className="relative lg:col-span-2">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B6258]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, ID, foil, wax, floral..."
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] py-2.5 pr-3 pl-9 text-xs text-[#24201B] placeholder-[#6B6258]/70 focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            {/* Traditional / Modern */}
            <select
              aria-label="Filter by wedding style tone"
              value={styleTone}
              onChange={(e) => setStyleTone(e.target.value as 'All' | 'Traditional' | 'Modern')}
              className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
            >
              <option value="All">Style: Traditional &amp; Modern</option>
              <option value="Traditional">Traditional</option>
              <option value="Modern">Modern</option>
            </select>

            {/* Printed / Digital */}
            <select
              aria-label="Filter by printed or digital product"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as 'All' | 'Printed' | 'Digital')}
              className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
            >
              <option value="All">Product: Printed &amp; Digital</option>
              <option value="Printed">Printed Physical Cards</option>
              <option value="Digital">Digital Invitations</option>
            </select>

            {/* Card Format */}
            <select
              aria-label="Filter by card format"
              value={formatFilter}
              onChange={(e) => setFormatFilter(e.target.value)}
              className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
            >
              {formats.map((f) => (
                <option key={f} value={f}>
                  {f === 'All' ? 'Format: All Formats' : f}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
            <select
              aria-label="Filter by colour palette"
              value={paletteFilter}
              onChange={(e) => setPaletteFilter(e.target.value)}
              className="rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-1.5 text-[11px] text-[#24201B] focus:border-[#B8924C] focus:outline-none"
            >
              {palettes.map((p) => (
                <option key={p} value={p}>
                  {p === 'All' ? 'Palette: All Palettes' : p}
                </option>
              ))}
            </select>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-1.5 text-[11px] text-[#24201B]">
              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(e) => setFeaturedOnly(e.target.checked)}
                className="accent-[#5A1E24]"
              />
              Featured Designs Only
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-1.5 text-[11px] text-[#24201B]">
              <input
                type="checkbox"
                checked={idolOnly}
                onChange={(e) => setIdolOnly(e.target.checked)}
                className="accent-[#5A1E24]"
              />
              Indian Idol Cards (Ganesh · Krishna)
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-1.5 text-[11px] text-[#24201B]">
              <input
                type="checkbox"
                checked={require3D}
                onChange={(e) => setRequire3D(e.target.checked)}
                className="accent-[#5A1E24]"
              />
              3D Interactive Available
            </label>
          </div>
        </div>

        {/* Design Grid */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <DesignCard key={d.id} design={d} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-sm border border-[#E4DACB] bg-white px-6 py-16 text-center">
            <p className="font-editorial text-3xl text-[#24201B]">
              No matching designs found
            </p>
            <p className="mt-2 text-xs text-[#6B6258]">
              Try clearing a filter or exploring all 12 curated wedding collections.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-sm bg-[#24201B] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
