import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, MailOpen, RotateCcw, Sparkles } from 'lucide-react';
import { HERO_CONTENT } from '../../config/brand';

gsap.registerPlugin(ScrollTrigger);

export const SignatureHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const suiteRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setRevealed(true),
      });

      tl.from('.hero-wordmark', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
      })
        .from(
          '.hero-envelope-stage',
          {
            y: 42,
            scale: 0.94,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .from(
          '.hero-copy-block',
          {
            y: 22,
            opacity: 0,
            stagger: 0.1,
            duration: 0.75,
            ease: 'power2.out',
          },
          '-=0.55'
        );

      // Subtle scroll-linked lift as visitor scrolls toward the atelier intro
      if (suiteRef.current) {
        gsap.to(suiteRef.current, {
          y: -36,
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, el);

    // Automatically trigger the tactile envelope opening 1.1s after entrance
    const openTimer = window.setTimeout(() => {
      setRevealed(true);
    }, 1150);

    return () => {
      window.clearTimeout(openTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F5EFE4] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Tactile Silk & Flat-Lay Photographic Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/assets/hero/hero-suite.webp"
          alt="Luxury ivory wedding invitation suite on silk"
          className="h-full w-full object-cover opacity-25 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/90 via-[#F5EFE4]/78 to-[#FAF7F2]/96" />
        <div className="paper-grain absolute inset-0 opacity-45" />
      </div>

      {/* Main Signature Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left/Top Editorial Narrative */}
        <div className="order-2 space-y-6 text-center lg:order-1 lg:col-span-5 lg:text-left">
          <div className="hero-wordmark inline-flex items-center gap-2.5 rounded-full border border-[#B8924C]/40 bg-[#FAF7F2]/90 px-4 py-1.5 text-[10px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase shadow-xs">
            <Sparkles className="h-3 w-3 text-[#B8924C]" />
            {HERO_CONTENT.eyebrow}
          </div>

          <h1 className="hero-copy-block font-editorial text-5xl leading-[1.02] font-light tracking-[-0.01em] text-[#24201B] sm:text-6xl xl:text-[72px]">
            {HERO_CONTENT.heading}
          </h1>

          <p className="hero-copy-block mx-auto max-w-md text-sm leading-relaxed text-[#6B6258] sm:text-base lg:mx-0">
            {HERO_CONTENT.subheading}
          </p>

          <div className="hero-copy-block flex flex-wrap items-center justify-center gap-3.5 pt-2 lg:justify-start">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-sm bg-[#24201B] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase shadow-lg transition hover:bg-[#5A1E24]"
            >
              {HERO_CONTENT.primaryCta}
              <ArrowRight className="h-3.5 w-3.5 text-[#D6B77B]" />
            </Link>

            <Link
              to="/enquire"
              className="inline-flex items-center gap-2 rounded-sm border border-[#24201B]/30 bg-[#FAF7F2]/80 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#24201B] uppercase backdrop-blur-sm transition hover:border-[#B8924C]"
            >
              {HERO_CONTENT.secondaryCta}
            </Link>
          </div>

          {/* Tactile Specification Strip */}
          <div className="hero-copy-block flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-[10.5px] tracking-[0.16em] text-[#6B6258] uppercase lg:justify-start">
            <span>600 GSM Cotton Rag</span>
            <span className="h-1 w-1 rounded-full bg-[#B8924C]" />
            <span>24k Champagne Foil</span>
            <span className="h-1 w-1 rounded-full bg-[#B8924C]" />
            <span>Printed &amp; 3D Digital</span>
          </div>
        </div>

        {/* Center/Right: Interactive 3D Envelope & Invitation Suite Reveal */}
        <div className="hero-envelope-stage order-1 pt-10 sm:pt-6 lg:order-2 lg:col-span-7 lg:pt-0">
          <div
            ref={suiteRef}
            className="perspective-1600 relative mx-auto flex h-[430px] w-full max-w-[620px] items-center justify-center sm:h-[520px]"
          >
            {/* Layered Photographic Reference Plate */}
            <div
              className={`pointer-events-none absolute right-2 bottom-4 hidden w-48 overflow-hidden rounded-sm border border-[#D6B77B]/40 bg-white p-1.5 shadow-xl transition-all duration-1000 sm:block ${
                revealed ? 'translate-x-0 rotate-6 opacity-100' : '-translate-x-6 rotate-0 opacity-0'
              }`}
            >
              <img
                src="/assets/gallery/craft-wax-foil.webp"
                alt="Gold foil and wax seal macro detail"
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="pt-1.5 text-center text-[8.5px] tracking-[0.18em] text-[#6B6258] uppercase">
                Wax &amp; Brass Foil
              </p>
            </div>

            {/* Layered RSVP Insert Card sliding out to the left */}
            <div
              className={`preserve-3d pointer-events-none absolute left-2 bottom-8 z-10 w-44 rounded-[2px] border border-[#B8924C]/40 bg-[#FAF7F2] p-4 text-center shadow-xl transition-all duration-1000 ease-out sm:left-6 sm:w-52 ${
                revealed
                  ? '-translate-x-1 -rotate-6 opacity-100 sm:-translate-x-4'
                  : 'translate-x-12 rotate-0 opacity-0'
              }`}
            >
              <p className="text-[8px] font-semibold tracking-[0.22em] text-[#8B6832] uppercase">
                CEREMONY INSERT
              </p>
              <p className="mt-2 font-editorial text-lg italic text-[#24201B]">
                Haldi · Sangeet · Vows
              </p>
              <div className="my-2.5 h-[1px] w-full bg-[#E4DACB]" />
              <p className="text-[9.5px] leading-relaxed text-[#6B6258]">
                Taj Falaknuma Palace
                <br />
                12 February 2027
              </p>
            </div>

            {/* Main 3D Envelope + Emerging Invitation */}
            <div
              onClick={() => setRevealed((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setRevealed((v) => !v);
                }
              }}
              aria-label={revealed ? 'Close invitation envelope' : 'Open invitation envelope'}
              className="preserve-3d group relative z-20 h-[270px] w-[240px] cursor-pointer transition-transform duration-1000 sm:h-[320px] sm:w-[290px]"
              style={{
                transform: revealed
                  ? 'rotateX(7deg) rotateY(-10deg) translateY(34px)'
                  : 'rotateX(12deg) rotateY(-6deg) translateY(0px)',
              }}
            >
              {/* Soft Cast Shadow */}
              <div
                className="pointer-events-none absolute -bottom-8 inset-x-4 h-10 rounded-full bg-[#24201B]/25 blur-xl"
                style={{ transform: 'rotateX(90deg) translateZ(-20px)' }}
              />

              {/* Envelope Back & Liner */}
              <div className="preserve-3d absolute inset-0 rounded-[2px] border border-[#C9B99F] bg-[#3D1216] shadow-2xl">
                <div className="absolute inset-2 border border-[#D6B77B]/30 bg-[#5A1E24]" />
              </div>

              {/* Emerging Main Gold-Foil Invitation Card */}
              <div
                className={`preserve-3d absolute inset-x-3 top-4 bottom-4 z-20 rounded-[2px] border border-[#D6B77B]/60 bg-[#FAF7F2] p-4 text-center shadow-2xl transition-all duration-1000 ease-out sm:p-5 ${
                  revealed ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transform: revealed
                    ? 'translateY(-92px) translateZ(18px) rotateZ(-1.5deg)'
                    : 'translateY(12px) translateZ(4px) rotateZ(0deg)',
                }}
              >
                {/* Specular Gold Foil Gleam */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="animate-foil-sheen absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                </div>

                {/* Inner Gold Frame */}
                <div className="flex h-full flex-col items-center justify-between border border-[#B8924C]/45 p-3 sm:p-3.5">
                  <span className="text-[8px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
                    THE ROYAL HERITAGE
                  </span>

                  <div className="space-y-1.5">
                    <p className="font-editorial text-2xl leading-tight font-medium italic text-[#24201B] sm:text-[28px]">
                      Ananya &amp; Arjun
                    </p>
                    <p className="text-[9.5px] leading-relaxed text-[#6B6258]">
                      Together with their families invite you to celebrate their wedding vows
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                      12 · 02 · 2027
                    </p>
                    <p className="text-[8.5px] tracking-[0.14em] text-[#6B6258] uppercase">
                      Hyderabad · India
                    </p>
                  </div>
                </div>
              </div>

              {/* Envelope Front Pocket (covers bottom of emerging card) */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[68%] rounded-b-[2px] border-t border-[#D6B77B]/40 bg-[#4E181D] shadow-inner"
                style={{
                  transform: 'translateZ(26px)',
                  clipPath: 'polygon(0 0, 50% 24%, 100% 0, 100% 100%, 0 100%)',
                }}
              />

              {/* Hinged Top Envelope Flap (3D rotateX open) */}
              <div
                className="preserve-3d pointer-events-none absolute inset-x-0 top-0 z-40 h-[44%] origin-top transition-transform duration-900 ease-out sm:h-[52%]"
                style={{
                  transform: revealed
                    ? 'translateZ(28px) rotateX(158deg)'
                    : 'translateZ(28px) rotateX(0deg)',
                }}
              >
                <div
                  className="backface-hidden h-full w-full border-b border-[#D6B77B]/40 bg-[#5A1E24] shadow-md"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
                <div
                  className="backface-hidden absolute inset-0 bg-[#EFE3C8]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    transform: 'rotateX(180deg)',
                  }}
                />
              </div>

              {/* Wax Seal */}
              <div
                className={`pointer-events-none absolute top-[48%] left-1/2 z-50 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFE3C8]/50 text-[10px] font-semibold tracking-widest text-[#FAF7F2] shadow-xl transition-all duration-700 ${
                  revealed ? 'scale-90 opacity-80' : 'scale-100 opacity-100'
                }`}
                style={{
                  transform: revealed
                    ? 'translate(-50%, 38px) translateZ(34px)'
                    : 'translate(-50%, -50%) translateZ(34px)',
                  background:
                    'radial-gradient(circle at 30% 30%, #EFE3C8 0%, #B8924C 55%, #6B4C1E 100%)',
                }}
              >
                MV
              </div>
            </div>

            {/* Interactive Envelope Control Pill */}
            <button
              type="button"
              onClick={() => setRevealed((v) => !v)}
              className="absolute bottom-0 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#B8924C]/40 bg-[#FAF7F2]/95 px-4 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#24201B] uppercase shadow-sm backdrop-blur-sm transition hover:border-[#24201B]"
            >
              {revealed ? (
                <>
                  <RotateCcw className="h-3 w-3 text-[#8B6832]" />
                  Close Envelope
                </>
              ) : (
                <>
                  <MailOpen className="h-3 w-3 text-[#8B6832]" />
                  Open Invitation
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-6 flex w-full max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <a
          href="#brand-intro"
          className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#6B6258] uppercase transition hover:text-[#24201B]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#B8924C]/45">
            <ArrowDown className="h-3 w-3 text-[#8B6832]" />
          </span>
          Scroll to Enter the Atelier
        </a>
        <span className="hidden text-[10px] tracking-[0.2em] text-[#6B6258] uppercase sm:inline">
          12 Cultural Worlds · 18 Curated Editions
        </span>
      </div>
    </section>
  );
};
