import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { INVITATION_DESIGNS } from '../../data/designs';
import { COLLECTIONS } from '../../data/collections';
import { useStore } from '../../context/StoreContext';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INVITATION_DESIGNS.slice(0, 6);
    return INVITATION_DESIGNS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.cardFormat.toLowerCase().includes(q) ||
        d.paletteFilterTag.toLowerCase().includes(q) ||
        d.availableFinishes.some((f) => f.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search invitation catalogue"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#12110F]/70 px-4 pt-20 backdrop-blur-sm"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-3xl rounded-sm border border-[#D6B77B]/35 bg-[#FAF7F2] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E4DACB] pb-4">
          <Search className="h-5 w-5 text-[#8B6832]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by design name, ID (MV-001), gatefold, box, floral, gold foil..."
            className="w-full bg-transparent text-sm text-[#24201B] placeholder-[#6B6258]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DACB] text-[#24201B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {COLLECTIONS.slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              to={`/collections/${c.slug}`}
              onClick={() => setSearchOpen(false)}
              className="rounded-full border border-[#E4DACB] bg-white px-3 py-1 text-[10px] tracking-[0.12em] text-[#6B6258] uppercase hover:border-[#B8924C] hover:text-[#24201B]"
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="mt-5 grid max-h-[55vh] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2">
          {results.map((d) => (
            <Link
              key={d.id}
              to={`/design/${d.slug}`}
              onClick={() => setSearchOpen(false)}
              className="flex items-center gap-3.5 rounded-sm border border-[#E4DACB] bg-white p-2.5 transition hover:border-[#B8924C]"
            >
              <img
                src={d.mainImage}
                alt={d.name}
                className="h-16 w-14 rounded-sm object-cover"
              />
              <div>
                <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                  {d.id} · {d.cardFormat}
                </p>
                <p className="font-editorial text-lg text-[#24201B]">{d.name}</p>
                <p className="text-[11px] text-[#6B6258]">{d.categoryLabel}</p>
              </div>
            </Link>
          ))}
          {results.length === 0 && (
            <p className="col-span-full py-8 text-center text-sm text-[#6B6258]">
              No designs matched “{query}”. Try searching “Heritage”, “Box”, or “Floral”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
