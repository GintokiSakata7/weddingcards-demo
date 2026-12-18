import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRAFTSMANSHIP_DISCIPLINES } from '../../data/gallery';
import { EditorialReveal } from '../animations/Reveal';

gsap.registerPlugin(ScrollTrigger);

const FINISH_TAGS = [
  '600–700 GSM Cotton Rag',
  '24k Champagne Foil',
  'Blind Debossing',
  'Platen Letterpress',
  'Hand-Stamped Wax Seals',
  'Micro-Laser Cutting',
  'Hand-Torn Deckle Edges',
  'Lined Envelopes & Tassels',
  'Rigid Velvet Boxes',
];

export const CraftsmanshipSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const current = CRAFTSMANSHIP_DISCIPLINES[activeIdx] || CRAFTSMANSHIP_DISCIPLINES[0];

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const listEl = listWrapRef.current;
    if (!sectionEl || !listEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Scrubbed vertical champagne-gold rail progress bar
      if (railFillRef.current) {
        gsap.fromTo(
          railFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: listEl,
              start: 'top 62%',
              end: 'bottom 45%',
              scrub: true,
            },
          }
        );
      }

      // 2. Per-discipline scroll activation + subtle editorial entrance
      stepRefs.current.forEach((stepEl, idx) => {
        if (!stepEl) return;

        gsap.fromTo(
          stepEl,
          { x: -24, opacity: 0.35 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepEl,
              start: 'top 86%',
              once: true,
            },
          }
        );

        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });

      // 3. Subtle scrubbed depth & foil sheen on the sticky macro frame (desktop)
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { y: 18 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: listEl,
              start: 'top 70%',
              end: 'bottom 40%',
              scrub: true,
            },
          }
        );
      }

      // 4. Staggered reveal for studio finish pills
      gsap.from('.craft-finish-pill', {
        y: 16,
        opacity: 0,
        stagger: 0.045,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.craft-finish-grid',
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const handleSelectStep = (idx: number) => {
    setActiveIdx(idx);
    const target = stepRefs.current[idx];
    if (target && window.innerWidth >= 1024) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#E4DACB] pb-8 lg:grid-cols-12 lg:items-end">
          <EditorialReveal direction="left" className="lg:col-span-7">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
              THE ART OF CRAFTSMANSHIP
            </p>
            <h2 className="mt-2 font-editorial text-4xl leading-tight font-light text-[#24201B] sm:text-5xl">
              Tactile Details Felt at First Touch.
            </h2>
          </EditorialReveal>
          <p className="text-xs leading-relaxed text-[#6B6258] sm:text-sm lg:col-span-5">
            From raw cotton mills to sculpted brass dies, every Maison Véran card undergoes multiple studio stages so the weight, grain, and light reflection speak before a single word is read.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Scroll-Synced Discipline Timeline */}
          <div ref={listWrapRef} className="relative pl-5 sm:pl-7 lg:col-span-6">
            {/* Vertical Gold Progress Rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-24 left-1.5 w-[2px] bg-[#E4DACB]"
            >
              <div
                ref={railFillRef}
                className="h-full w-full origin-top bg-gradient-to-b from-[#8B6832] via-[#B8924C] to-[#D6B77B]"
              />
            </div>

            <div className="space-y-5 lg:space-y-10">
              {CRAFTSMANSHIP_DISCIPLINES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`group relative w-full rounded-sm border p-5 text-left transition-all duration-500 sm:p-6 ${
                      active
                        ? 'translate-x-1 border-[#B8924C] bg-[#F2ECE1] shadow-[0_14px_32px_-20px_rgba(36,32,27,0.35)]'
                        : 'border-[#E4DACB] bg-white opacity-80 hover:border-[#B8924C]/60 hover:opacity-100'
                    }`}
                  >
                    {/* Rail Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 -left-[22px] h-3 w-3 rounded-full border-2 transition-all duration-300 sm:-left-[30px] ${
                        active
                          ? 'scale-125 border-[#8B6832] bg-[#D6B77B] shadow-sm'
                          : 'border-[#D6B77B] bg-[#FAF7F2]'
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                        {item.eyebrow}
                      </p>
                      <span
                        className={`text-[9.5px] tracking-[0.16em] uppercase transition-opacity ${
                          active ? 'text-[#8B6832] opacity-100' : 'opacity-0 group-hover:opacity-60'
                        }`}
                      >
                        Active Stage
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-editorial text-2xl text-[#24201B] sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B6258] sm:text-[13px]">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Craft Finish Pills */}
            <div className="craft-finish-grid pt-8">
              <p className="mb-3 text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                Studio Finishes &amp; Techniques Available
              </p>
              <div className="flex flex-wrap gap-2">
                {FINISH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="craft-finish-pill rounded-full border border-[#E4DACB] bg-white px-3.5 py-1.5 text-[10.5px] text-[#24201B] shadow-2xs transition hover:border-[#B8924C]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky Atelier Macro Frame with Stacked Crossfade */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div
              ref={frameRef}
              className="overflow-hidden rounded-sm border border-[#E4DACB] bg-white p-2.5 shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F2ECE1]">
                {CRAFTSMANSHIP_DISCIPLINES.map((item, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                        isCurrent
                          ? 'z-10 scale-100 opacity-100'
                          : 'z-0 scale-105 opacity-0'
                      }`}
                    />
                  );
                })}

                {/* Subtle Foil Sheen Sweep */}
                <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                  <div className="animate-foil-sheen absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </div>

                {/* Stage Counter Pill */}
                <div className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-[#D6B77B]/45 bg-[#FAF7F2]/92 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#24201B] uppercase backdrop-blur-sm">
                  0{activeIdx + 1} / 0{CRAFTSMANSHIP_DISCIPLINES.length}
                </div>
              </div>

              <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs">
                <span className="font-editorial text-lg italic text-[#24201B]">
                  {current.title}
                </span>
                <span className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                  Atelier Macro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
