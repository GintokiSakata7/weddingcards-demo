import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EditorialReveal } from '../animations/Reveal';

export const BrandIntroSection: React.FC = () => {
  return (
    <section
      id="brand-intro"
      className="relative overflow-hidden bg-[#FAF7F2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetrical Layered Stationery Composition */}
          <div className="relative sm:mb-14 lg:col-span-7 lg:mb-0">
            <EditorialReveal direction="clip">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-[#E4DACB] bg-[#F2ECE1] shadow-xl">
                <img
                  src="/assets/hero/hero-suite.webp"
                  alt="Maison Véran bespoke wedding invitation suite on warm ivory silk"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </EditorialReveal>

            {/* Overlapping Indian Idol Heritage Card + Cotton Paper Frame */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-0 sm:grid-cols-2">
              <EditorialReveal
                direction="up"
                delay={0.12}
                className="sm:absolute sm:-bottom-12 sm:left-4 sm:w-64 lg:w-72"
              >
                <div className="overflow-hidden rounded-sm border border-[#D6B77B]/50 bg-[#FAF7F2] p-2 shadow-2xl">
                  <img
                    src="/assets/collections/traditional-radha-krishna.webp"
                    alt="Traditional Indian Radha-Krishna gold foil wedding card"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="px-2 py-2">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                      Sacred Indian Patrika
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B6258]">
                      Radha-Krishna, Sri Ganesha &amp; Temple Idol foil editions.
                    </p>
                  </div>
                </div>
              </EditorialReveal>

              <EditorialReveal
                direction="up"
                delay={0.2}
                className="sm:absolute sm:-right-6 sm:-bottom-10 sm:w-64 lg:w-72"
              >
                <div className="overflow-hidden rounded-sm border border-[#D6B77B]/45 bg-[#FAF7F2] p-2 shadow-2xl">
                  <img
                    src="/assets/collections/hindu-ganesha-ivory.webp"
                    alt="Shri Ganesh ivory and crimson traditional Indian wedding patrika"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="px-2 py-2">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                      Shri Ganesh Patrika
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B6258]">
                      Ivory cotton, sacred idol medallions &amp; hand-stamped gold foil.
                    </p>
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="space-y-6 lg:col-span-5">
            <EditorialReveal direction="left">
              <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
                THE ATELIER PHILOSOPHY
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.08] font-light text-[#24201B] sm:text-5xl">
                Every Celebration Begins with an Invitation.
              </h2>
            </EditorialReveal>

            <EditorialReveal direction="up" delay={0.1}>
              <p className="text-sm leading-relaxed text-[#6B6258] sm:text-base">
                Before the floral mandap is built or the music begins, your invitation is the first physical artefact your guests hold in their hands. At Maison Véran, we treat wedding stationery as collectible architecture — balancing heavy cotton paper, sculpted foil, and measured typographic rhythm.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#6B6258]">
                Whether crafted as a burgundy velvet palace coffret, a hand-deckled botanical suite, or an interactive 3D digital invitation, every piece is designed to feel unmistakably personal.
              </p>
            </EditorialReveal>

            <div className="grid grid-cols-3 gap-4 border-y border-[#E4DACB] py-5">
              <div>
                <p className="font-editorial text-3xl text-[#24201B]">12</p>
                <p className="text-[10px] tracking-[0.15em] text-[#6B6258] uppercase">
                  Cultural Worlds
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[#24201B]">700</p>
                <p className="text-[10px] tracking-[0.15em] text-[#6B6258] uppercase">
                  GSM Max Cotton
                </p>
              </div>
              <div>
                <p className="font-editorial text-3xl text-[#24201B]">3D+2D</p>
                <p className="text-[10px] tracking-[0.15em] text-[#6B6258] uppercase">
                  Suite Previews
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#24201B] uppercase underline decoration-[#B8924C] underline-offset-8 transition hover:text-[#5A1E24]"
              >
                Explore All 12 Collections
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
