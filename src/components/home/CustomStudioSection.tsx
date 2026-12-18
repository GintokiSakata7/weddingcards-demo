import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Sparkles } from 'lucide-react';
import { EditorialReveal } from '../animations/Reveal';

export const CustomStudioSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#3D1216] py-20 text-[#FAF7F2] sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/assets/collections/royal-indian.webp"
          alt="Bespoke wedding stationery commission"
          loading="lazy"
          className="h-full w-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B0B0E]/95 via-[#3D1216]/88 to-[#2B0B0E]/95" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="space-y-5 lg:col-span-7">
          <EditorialReveal direction="left">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.24em] text-[#D6B77B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              CUSTOM DESIGN STUDIO
            </div>
            <h2 className="mt-2 font-editorial text-4xl leading-[1.08] font-light sm:text-6xl">
              Your Story Deserves Its Own Design.
            </h2>
          </EditorialReveal>
          <p className="max-w-xl text-sm leading-relaxed text-[#FAF7F2]/82 sm:text-base">
            From traditional wedding artistry to contemporary stationery, every detail can be created around your celebration — bespoke venue watercolours, custom family crests, regional scripts, and tailored presentation boxes.
          </p>
          <div className="pt-2">
            <Link
              to="/enquire?custom=true"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#D6B77B] px-7 py-4 text-xs font-semibold tracking-[0.18em] text-[#24201B] uppercase shadow-xl transition hover:bg-[#EFE3C8]"
            >
              <MessageCircle className="h-4 w-4" />
              DISCUSS A CUSTOM DESIGN
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/assets/collections/laser-cut.webp"
              alt="Laser cut custom wedding gatefold"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-sm border border-[#D6B77B]/35 object-cover shadow-xl"
            />
            <img
              src="/assets/collections/destination-suite.webp"
              alt="Bespoke venue watercolour stationery"
              loading="lazy"
              className="mt-6 aspect-[4/5] w-full rounded-sm border border-[#D6B77B]/35 object-cover shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
