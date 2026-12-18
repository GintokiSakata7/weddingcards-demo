import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Invitation3DStage } from '../card-3d/Invitation3DStage';
import { Invitation2DViewer } from '../card-2d/Invitation2DViewer';
import { PresentationToggle } from './PresentationToggle';

export const QuickPreviewModal: React.FC = () => {
  const navigate = useNavigate();
  const {
    quickPreviewDesign,
    quickPreviewInitialMode,
    closeQuickPreview,
    selectDesignForEnquiry,
  } = useStore();
  const [mode, setMode] = useState<'3d' | '2d'>(quickPreviewInitialMode);

  useEffect(() => {
    setMode(quickPreviewInitialMode);
  }, [quickPreviewDesign?.id, quickPreviewInitialMode]);

  useEffect(() => {
    if (!quickPreviewDesign) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickPreview();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickPreviewDesign, closeQuickPreview]);

  if (!quickPreviewDesign) return null;

  const handleEnquire = () => {
    selectDesignForEnquiry(
      quickPreviewDesign,
      mode === '3d' ? '3D / interactive digital experience' : '2D design'
    );
    closeQuickPreview();
    navigate(`/enquire?design=${encodeURIComponent(quickPreviewDesign.slug)}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${quickPreviewDesign.name} interactive preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110F]/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={closeQuickPreview}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-sm border border-[#D6B77B]/30 bg-[#FAF7F2] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DACB] pb-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
              {quickPreviewDesign.id} · {quickPreviewDesign.categoryLabel}
            </p>
            <h3 className="mt-1 font-editorial text-3xl text-[#24201B]">
              {quickPreviewDesign.name}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <PresentationToggle mode={mode} onChange={setMode} size="sm" />
            <button
              type="button"
              onClick={closeQuickPreview}
              aria-label="Close preview modal"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4DACB] text-[#24201B] transition hover:border-[#24201B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Stage + Spec Summary */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {mode === '3d' ? (
              <Invitation3DStage design={quickPreviewDesign} compact />
            ) : (
              <Invitation2DViewer design={quickPreviewDesign} compact />
            )}
          </div>

          <div className="flex flex-col justify-between space-y-5 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  Format &amp; Availability
                </p>
                <p className="mt-1 text-sm font-medium text-[#24201B]">
                  {quickPreviewDesign.cardFormat} · {quickPreviewDesign.productAvailability}
                </p>
                <p className="mt-0.5 text-xs text-[#6B6258]">{quickPreviewDesign.paperType}</p>
              </div>

              <p className="text-xs leading-relaxed text-[#6B6258]">
                {quickPreviewDesign.description}
              </p>

              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  Included Suite Elements
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[#24201B]">
                  {quickPreviewDesign.suitePieces.map((piece) => (
                    <li key={piece} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#B8924C]" />
                      {piece}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2.5 border-t border-[#E4DACB] pt-4">
              <button
                type="button"
                onClick={handleEnquire}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#24201B] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D6B77B]" />
                Enquire on WhatsApp
              </button>
              <Link
                to={`/design/${quickPreviewDesign.slug}`}
                onClick={closeQuickPreview}
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#24201B]/25 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[#24201B] uppercase transition hover:border-[#24201B]"
              >
                Full Design Specification
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
