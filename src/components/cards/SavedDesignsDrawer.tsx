import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, MessageCircle, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { INVITATION_DESIGNS } from '../../data/designs';

export const SavedDesignsDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    savedIds,
    toggleSaved,
    isSavedDrawerOpen,
    setSavedDrawerOpen,
    selectDesignForEnquiry,
  } = useStore();

  if (!isSavedDrawerOpen) return null;

  const savedDesigns = INVITATION_DESIGNS.filter((d) => savedIds.includes(d.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved wedding invitation designs"
      className="fixed inset-0 z-50 flex justify-end bg-[#12110F]/60 backdrop-blur-sm"
      onClick={() => setSavedDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF7F2] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4DACB] pb-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
              ATELIER SHORTLIST
            </p>
            <h3 className="font-editorial text-2xl text-[#24201B]">
              Saved Designs ({savedDesigns.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSavedDrawerOpen(false)}
            aria-label="Close saved designs drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DACB] text-[#24201B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto py-5">
          {savedDesigns.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Heart className="mb-3 h-8 w-8 text-[#B8924C]/60" />
              <p className="font-editorial text-xl text-[#24201B]">Your stationery tray is empty</p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#6B6258]">
                Tap the heart icon on any invitation card to compare finishes, formats, and suites before enquiring.
              </p>
              <Link
                to="/collections"
                onClick={() => setSavedDrawerOpen(false)}
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#24201B] px-5 py-2.5 text-[11px] font-medium tracking-[0.15em] text-[#FAF7F2] uppercase"
              >
                Explore Collections
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            savedDesigns.map((d) => (
              <div
                key={d.id}
                className="flex items-center gap-3 rounded-sm border border-[#E4DACB] bg-white p-3"
              >
                <img
                  src={d.mainImage}
                  alt={d.name}
                  className="h-20 w-16 rounded-sm object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[9.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    {d.id} · {d.cardFormat}
                  </p>
                  <Link
                    to={`/design/${d.slug}`}
                    onClick={() => setSavedDrawerOpen(false)}
                    className="block truncate font-editorial text-lg text-[#24201B] hover:text-[#5A1E24]"
                  >
                    {d.name}
                  </Link>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        selectDesignForEnquiry(d);
                        setSavedDrawerOpen(false);
                        navigate(`/enquire?design=${encodeURIComponent(d.slug)}`);
                      }}
                      className="inline-flex items-center gap-1 rounded-sm bg-[#24201B] px-2.5 py-1 text-[9.5px] font-medium tracking-[0.12em] text-[#FAF7F2] uppercase"
                    >
                      <MessageCircle className="h-3 w-3 text-[#D6B77B]" />
                      Enquire
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSaved(d.id)}
                      aria-label={`Remove ${d.name}`}
                      className="p-1 text-[#6B6258] hover:text-[#5A1E24]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
