import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LookbookItem } from '../../types';

interface LightboxModalProps {
  items: LookbookItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110F]/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-sm border border-[#D6B77B]/30 bg-[#1D1815] text-[#FAF7F2] shadow-2xl lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#12110F]/80 text-[#FAF7F2] hover:text-[#D6B77B]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Stage */}
        <div className="relative flex items-center justify-center bg-[#120F0D] lg:col-span-8">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[75vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous lookbook image"
            className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#12110F]/75 text-[#FAF7F2] transition hover:bg-[#D6B77B] hover:text-[#24201B]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next lookbook image"
            className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#12110F]/75 text-[#FAF7F2] transition hover:bg-[#D6B77B] hover:text-[#24201B]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption & Link */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
          <div className="space-y-4">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#D6B77B] uppercase">
              {item.category} · {activeIndex + 1} / {items.length}
            </p>
            <h3 className="font-editorial text-3xl font-light">{item.title}</h3>
            <p className="text-xs leading-relaxed text-[#FAF7F2]/80 sm:text-sm">
              {item.caption}
            </p>
            <div className="border-t border-[#FAF7F2]/15 pt-4">
              <p className="text-[10px] tracking-[0.16em] text-[#D6B77B] uppercase">
                Paper &amp; Finishing
              </p>
              <p className="mt-1 text-xs text-[#FAF7F2]/75">{item.paperNote}</p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            {item.relatedDesignSlug && (
              <Link
                to={`/design/${item.relatedDesignSlug}`}
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#D6B77B] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#24201B] uppercase"
              >
                Inspect This Design in 3D
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <Link
              to="/enquire"
              onClick={onClose}
              className="flex w-full items-center justify-center rounded-sm border border-[#FAF7F2]/25 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase"
            >
              Enquire About Similar Style
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
