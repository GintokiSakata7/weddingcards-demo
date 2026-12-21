import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SUITE_PIECES } from '../../data/gallery';
import { useStore } from '../../context/StoreContext';
import { PresentationToggle } from '../cards/PresentationToggle';
import { Invitation3DStage } from '../card-3d/Invitation3DStage';
import { Invitation2DViewer } from '../card-2d/Invitation2DViewer';
import { EditorialReveal } from '../animations/Reveal';

export const SuitesSection: React.FC = () => {
  const { designs } = useStore();
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const suiteDesign = designs.find((d) => d.id === 'MV-002') || designs[0];

  return (
    <section className="bg-[#F2ECE1] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Breakdown */}
          <div className="space-y-6 lg:col-span-5">
            <EditorialReveal direction="left">
              <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
                COMPLETE INVITATION SUITES
              </p>
              <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
                One Aesthetic. Every Moment Coordinated.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#6B6258] sm:text-sm">
                From your first Save-the-Date teaser to your reception dinner menu and thank-you note, every insert shares a unified paper stock, foil tone, and monogram crest.
              </p>
            </EditorialReveal>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {SUITE_PIECES.map((piece) => (
                <div
                  key={piece.name}
                  className="flex items-start gap-3 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-3.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6832]" />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-editorial text-lg leading-none text-[#24201B]">
                        {piece.name}
                      </p>
                      <span className="text-[9px] tracking-[0.14em] text-[#8B6832] uppercase">
                        · {piece.role}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#6B6258]">
                      {piece.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/enquire"
              className="inline-flex items-center gap-2 rounded-sm bg-[#24201B] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
            >
              Build Your Complete Suite
              <ArrowRight className="h-3.5 w-3.5 text-[#D6B77B]" />
            </Link>
          </div>

          {/* Right Interactive 3D & 2D Suite Proof */}
          <div className="rounded-sm border border-[#E4DACB] bg-white p-4 shadow-xl sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  SUITE DEMONSTRATION · {suiteDesign.name}
                </p>
                <p className="text-xs text-[#6B6258]">
                  Click “Spread Suite” in 3D or inspect each piece in Flat Design.
                </p>
              </div>
              <PresentationToggle mode={viewMode} onChange={setViewMode} size="sm" />
            </div>

            {viewMode === '3d' ? (
              <Invitation3DStage design={suiteDesign} initialOpened compact />
            ) : (
              <Invitation2DViewer design={suiteDesign} compact />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
