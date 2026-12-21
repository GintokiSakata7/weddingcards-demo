import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { EditorialReveal } from '../animations/Reveal';

export const CollectionsShowcaseSection: React.FC = () => {
  const { collections } = useStore();
  if (collections.length === 0) return null;

  const featured = collections.slice(0, 4);
  const regionalAndModern = collections.slice(4, 6);
  const horizontalRest = collections.slice(6);

  return (
    <section id="collections" className="bg-[#F2ECE1] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-[#E4DACB] pb-8 md:flex-row md:items-end">
          <EditorialReveal direction="left">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              DISCOVER OUR COLLECTIONS
            </p>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
              {collections.length} Curated Stationery Worlds.
            </h2>
          </EditorialReveal>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-md text-xs leading-relaxed text-[#6B6258] md:text-right">
              Each collection carries its own palette, paper stock, cultural motif language, and physical or digital presentation format.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-full border border-[#24201B]/25 bg-[#FAF7F2] px-5 py-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#24201B] uppercase transition hover:border-[#24201B]"
            >
              View Full Catalogue
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Band 1: Asymmetric Rich Editorial Duet + Blush/Ivory Pair */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Collection 1: Royal Indian — Deep Burgundy Feature */}
          <Link
            to={`/collections/${featured[0].slug}`}
            className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-sm bg-[#3D1216] p-7 text-[#FAF7F2] shadow-xl lg:col-span-7"
          >
            <img
              src={featured[0].coverImage}
              alt={featured[0].name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24090C] via-[#3D1216]/55 to-transparent" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] tracking-[0.22em] text-[#D6B77B] uppercase">
                {featured[0].eyebrow}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6B77B]/50 text-[#D6B77B] transition group-hover:bg-[#D6B77B] group-hover:text-[#24201B]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div className="relative z-10 max-w-lg">
              <h3 className="font-editorial text-4xl font-light sm:text-5xl">
                {featured[0].name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/85 sm:text-sm">
                {featured[0].description}
              </p>
            </div>
          </Link>

          {/* Right Stack: Traditional Heritage & Minimal Modern */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {featured.slice(1, 3).map((col) => (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                className="group grid grid-cols-12 items-center overflow-hidden rounded-sm border border-[#E4DACB] bg-[#FAF7F2] transition hover:border-[#B8924C]"
              >
                <div className="col-span-5 h-full min-h-[195px] overflow-hidden">
                  <img
                    src={col.coverImage}
                    alt={col.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="col-span-7 p-5">
                  <p className="text-[9.5px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                    {col.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl text-[#24201B] group-hover:text-[#5A1E24]">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#6B6258]">{col.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.16em] text-[#24201B] uppercase">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Band 2: Blush Floral Romance Wide Banner + Forest Heritage South Indian / Muslim Nikah */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Floral Romance */}
          <Link
            to={`/collections/${featured[3].slug}`}
            className="group grid grid-cols-1 items-center overflow-hidden rounded-sm border border-[#E4DACB] bg-[#F3E5E2] lg:col-span-6 sm:grid-cols-2"
          >
            <div className="p-7">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B5E5A] uppercase">
                {featured[3].eyebrow}
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#24201B]">
                {featured[3].name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B6258]">
                {featured[3].description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#24201B] px-4 py-2 text-[10px] font-medium tracking-[0.15em] text-[#FAF7F2] uppercase">
                View Suite <ArrowRight className="h-3 w-3 text-[#D6B77B]" />
              </span>
            </div>
            <div className="h-64 overflow-hidden sm:h-full">
              <img
                src={featured[3].coverImage}
                alt={featured[3].name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* South Indian & Muslim Nikah Forest Editions */}
          {regionalAndModern.slice(0, 2).map((col) => (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-sm bg-[#1C352B] p-6 text-[#FAF7F2] lg:col-span-3"
            >
              <img
                src={col.coverImage}
                alt={col.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A15] via-[#12231C]/50 to-transparent" />
              <div className="relative z-10">
                <p className="text-[9.5px] tracking-[0.18em] text-[#D6B77B] uppercase">
                  {col.eyebrow}
                </p>
                <h3 className="mt-1 font-editorial text-2xl">{col.name}</h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-[#FAF7F2]/80">
                  {col.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Band 3: Horizontal Curated Strip for Remaining 6 Collections */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
              More Specialised &amp; Bespoke Worlds
            </span>
            <span className="text-[10px] tracking-[0.14em] text-[#6B6258] uppercase">
              Scroll Horizontally →
            </span>
          </div>
          <div className="no-scrollbar flex gap-5 overflow-x-auto pb-3">
            {horizontalRest.map((col) => (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                style={{ backgroundColor: col.themeBg, color: col.themeText }}
                className="group relative flex w-72 shrink-0 flex-col justify-between overflow-hidden rounded-sm border border-[#E4DACB]/60 p-5 shadow-sm transition hover:-translate-y-1 sm:w-80"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-sm">
                  <img
                    src={col.coverImage}
                    alt={col.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <p
                    className="text-[9.5px] font-semibold tracking-[0.18em] uppercase"
                    style={{ color: col.themeAccent }}
                  >
                    {col.eyebrow}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl">{col.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs opacity-78">{col.subtitle}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-current/15 pt-3 text-[10px] tracking-[0.15em] uppercase">
                  <span>{col.featuredFormats[0]}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
