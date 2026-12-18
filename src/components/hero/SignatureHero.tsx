import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { HERO_CONTENT } from '../../config/brand';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero Stage Progression:
 * 0 -> Sacred Leaf Cover ("शुभ विवाह निमंत्रण" with Betel/Peepal Leaf & Wax Seal)
 * 1 -> Leaf 1 Unfolds -> Lord Ganesha Darshan ("॥ श्री गणेशाय नमः ॥")
 * 2 -> Full 3-Leaf Patrika Spread -> Lord Ganesha + Hindi Couple Names ("अनन्या एवं अर्जुन") + Ceremonies
 */
type HeroStage = 0 | 1 | 2;

export const SignatureHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const desktopPatrikaRef = useRef<HTMLDivElement>(null);
  const mobileDeckRef = useRef<HTMLDivElement>(null);

  const [stage, setStage] = useState<HeroStage>(0);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 6, ry: -8 });

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStage(2);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from('.hero-wordmark', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
      })
        .from(
          '.hero-patrika-entrance',
          {
            y: 36,
            scale: 0.94,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .from(
          '.hero-copy-block',
          {
            y: 20,
            opacity: 0,
            stagger: 0.09,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.55'
        );

      // Desktop scroll-linked 3D elevation & parallax
      if (desktopPatrikaRef.current) {
        gsap.to(desktopPatrikaRef.current, {
          y: -34,
          rotateX: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Mobile scroll-linked depth float
      if (mobileDeckRef.current) {
        gsap.to(mobileDeckRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, el);

    // Choreographed auto-unfold: Leaf -> Lord Ganesha -> Full Couple Names Spread
    const t1 = window.setTimeout(() => setStage(1), 950);
    const t2 = window.setTimeout(() => setStage(2), 1850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ctx.revert();
    };
  }, []);

  const handleDesktopMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-12, Math.min(14, 6 - ny * 14)),
      ry: Math.max(-18, Math.min(18, nx * 20)),
    });
  };

  const resetDesktopTilt = () => setTilt({ rx: 6, ry: -6 });

  const cycleStage = () => {
    setStage((prev) => ((prev + 1) % 3) as HeroStage);
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F5EFE4] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Warm Ivory Silk & Flat-Lay Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/assets/hero/hero-suite.webp"
          alt="Luxury ivory wedding invitation suite on raw silk"
          className="h-full w-full object-cover opacity-22 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/92 via-[#F5EFE4]/80 to-[#FAF7F2]/96" />
        <div className="paper-grain absolute inset-0 opacity-45" />
      </div>

      {/* Main Signature Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Left/Bottom Editorial Narrative */}
        <div className="order-2 space-y-5 text-center lg:order-1 lg:col-span-5 lg:text-left">
          <div className="hero-wordmark inline-flex items-center gap-2.5 rounded-full border border-[#B8924C]/40 bg-[#FAF7F2]/90 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#8B6832] uppercase shadow-xs">
            <Sparkles className="h-3 w-3 text-[#B8924C]" />
            {HERO_CONTENT.eyebrow}
          </div>

          <h1 className="hero-copy-block font-editorial text-4xl leading-[1.03] font-light tracking-[-0.01em] text-[#24201B] sm:text-6xl xl:text-[70px]">
            {HERO_CONTENT.heading}
          </h1>

          <p className="hero-copy-block mx-auto max-w-md text-sm leading-relaxed text-[#6B6258] sm:text-base lg:mx-0">
            {HERO_CONTENT.subheading}
          </p>

          <div className="hero-copy-block flex flex-wrap items-center justify-center gap-3.5 pt-1 lg:justify-start">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-sm bg-[#24201B] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase shadow-lg transition hover:bg-[#5A1E24]"
            >
              {HERO_CONTENT.primaryCta}
              <ArrowRight className="h-3.5 w-3.5 text-[#D6B77B]" />
            </Link>

            <Link
              to="/enquire"
              className="inline-flex items-center gap-2 rounded-sm border border-[#24201B]/30 bg-[#FAF7F2]/85 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#24201B] uppercase backdrop-blur-sm transition hover:border-[#B8924C]"
            >
              {HERO_CONTENT.secondaryCta}
            </Link>
          </div>

          {/* Tactile Specification Strip */}
          <div className="hero-copy-block flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-[10.5px] tracking-[0.15em] text-[#6B6258] uppercase lg:justify-start">
            <span>॥ श्री गणेशाय नमः ॥</span>
            <span className="h-1 w-1 rounded-full bg-[#B8924C]" />
            <span>3D Hindi &amp; Royal Patrikas</span>
            <span className="h-1 w-1 rounded-full bg-[#B8924C]" />
            <span>600 GSM Cotton Foil</span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* DESKTOP HERO 3D: TRI-LEAF HINGED HINDI PATRIKA (lg and up)   */}
        {/* ============================================================ */}
        <div
          className="hero-patrika-entrance order-1 hidden lg:order-2 lg:col-span-7 lg:flex lg:flex-col lg:items-center"
          onMouseMove={handleDesktopMouseMove}
          onMouseLeave={resetDesktopTilt}
        >
          <div
            ref={desktopPatrikaRef}
            className="perspective-1600 relative flex h-[470px] w-full items-center justify-center"
          >
            {/* 3D Patrika Assembly */}
            <div
              className="preserve-3d relative h-[356px] w-[252px] transition-transform duration-500 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateX(${stage === 2 ? 0 : stage === 1 ? 36 : 0}px)`,
              }}
            >
              {/* Soft Cast Shadow */}
              <div
                className="pointer-events-none absolute -bottom-10 -inset-x-16 h-12 rounded-full bg-[#24201B]/25 blur-2xl"
                style={{ transform: 'rotateX(90deg) translateZ(-24px)' }}
              />

              {/* CENTER LEAF (LEAF 2): LORD GANESHA DARSHAN & COUPLE NAMES */}
              <div
                onClick={cycleStage}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    cycleStage();
                  }
                }}
                aria-label="Interact with 3D Hindi wedding invitation"
                className="preserve-3d relative z-20 flex h-full w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-[2px] border border-[#D6B77B]/70 bg-[#FAF5EB] p-5 text-center shadow-2xl"
              >
                {/* Inner Gold Hairline Frame */}
                <div className="pointer-events-none absolute inset-2.5 border border-[#B8924C]/50" />
                <div className="pointer-events-none absolute inset-3.5 border border-[#8E2222]/25" />

                <p className="relative z-10 text-[10px] font-semibold tracking-[0.18em] text-[#8E2222]">
                  ॥ श्री गणेशाय नमः ॥
                </p>

                {/* Genuine Golden-Framed Lord Ganesha Idol */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#B8924C] bg-[#3D1216] shadow-lg ring-4 ring-[#EFE3C8]/70">
                    <img
                      src="/assets/hero/ganesh-idol.webp"
                      alt="Lord Ganesha idol blessing the wedding invitation"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-2 text-[9px] font-semibold tracking-[0.22em] text-[#8B6832] uppercase">
                    शुभ विवाह · SHUBH VIVAH
                  </span>
                </div>

                {/* Couple Names in Hindi & English */}
                <div className="relative z-10 space-y-1">
                  <p className="text-[11px] font-medium text-[#5A1E24]">
                    सौ. कां. अनन्या एवं चि. अर्जुन
                  </p>
                  <p className="font-editorial text-[26px] leading-none font-medium italic text-[#24201B]">
                    Ananya &amp; Arjun
                  </p>
                  <p className="pt-1 text-[9.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                    १२ फ़रवरी २०२७ · 12 Feb 2027
                  </p>
                  <p className="text-[9px] text-[#6B6258]">
                    Taj Falaknuma Palace, Hyderabad
                  </p>
                </div>
              </div>

              {/* LEFT HINGED LEAF (LEAF 1): SACRED BETEL / PEEPAL LEAF COVER */}
              <div
                className="preserve-3d pointer-events-none absolute inset-0 z-30 origin-left transition-transform duration-1000 ease-out"
                style={{
                  transform:
                    stage >= 1
                      ? 'translateZ(6px) rotateY(-150deg)'
                      : 'translateZ(6px) rotateY(0deg)',
                }}
              >
                {/* Front Face of Leaf 1 (Visible when Closed) */}
                <div className="backface-hidden relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[2px] border border-[#D6B77B]/70 bg-gradient-to-br from-[#5A1E24] via-[#4A171C] to-[#320D11] p-6 text-center text-[#FAF7F2] shadow-2xl">
                  {/* Foil Gleam Sweep */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="animate-foil-sheen absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </div>

                  {/* Sacred Betel / Peepal Leaf Gold Filigree SVG */}
                  <svg
                    viewBox="0 0 220 300"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                    fill="none"
                  >
                    <rect x="12" y="12" width="196" height="276" stroke="#D6B77B" strokeWidth="1" />
                    <path
                      d="M110 46 C142 74 166 114 156 156 C148 188 124 206 110 216 C96 206 72 188 64 156 C54 114 78 74 110 46 Z"
                      stroke="#DFBE7E"
                      strokeWidth="1.2"
                    />
                    <path d="M110 52 V234" stroke="#DFBE7E" strokeWidth="0.9" />
                    <path
                      d="M110 92 L138 112 M110 124 L144 148 M110 156 L136 178 M110 92 L82 112 M110 124 L76 148 M110 156 L84 178"
                      stroke="#DFBE7E"
                      strokeWidth="0.7"
                    />
                  </svg>

                  <span className="relative z-10 text-[9.5px] tracking-[0.22em] text-[#D6B77B]">
                    ॥ श्री गणेशाय नमः ॥
                  </span>

                  <div className="relative z-10 space-y-2">
                    {/* Golden Wax Seal */}
                    <div
                      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#EFE3C8]/60 text-sm font-semibold text-[#FAF7F2] shadow-xl"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 30%, #EFE3C8 0%, #B8924C 55%, #6B4C1E 100%)',
                      }}
                    >
                      ॐ
                    </div>
                    <p className="pt-1 font-editorial text-2xl italic text-[#EFE3C8]">
                      शुभ विवाह
                    </p>
                    <p className="text-[9.5px] tracking-[0.2em] text-[#D6B77B] uppercase">
                      Sacred Leaf Patrika
                    </p>
                  </div>

                  <span className="relative z-10 text-[9px] tracking-[0.2em] text-[#FAF7F2]/75 uppercase">
                    MAISON VÉRAN · INDIA
                  </span>
                </div>

                {/* Inner Face of Leaf 1 (Visible when Swung Open Left) */}
                <div
                  className="backface-hidden absolute inset-0 flex flex-col items-center justify-between border border-[#B8924C]/45 bg-[#F4EAD8] p-6 text-center text-[#3D1216]"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                    ॥ मंगलाचरणम् ॥
                  </span>
                  <div className="space-y-2.5">
                    <p className="text-xs leading-relaxed font-medium text-[#5A1E24]">
                      वक्रतुण्ड महाकाय
                      <br />
                      सूर्यकोटि समप्रभ ।
                      <br />
                      निर्विघ्नं कुरु मे देव
                      <br />
                      सर्वकार्येषु सर्वदा ॥
                    </p>
                    <div className="mx-auto h-[1px] w-12 bg-[#B8924C]/60" />
                    <p className="font-editorial text-sm italic text-[#6B6258]">
                      “With the blessings of Lord Ganesha &amp; our elders, we welcome you to our sacred union.”
                    </p>
                  </div>
                  <span className="text-[9px] tracking-[0.18em] text-[#8B6832] uppercase">
                    LEAF I · BLESSING
                  </span>
                </div>
              </div>

              {/* RIGHT HINGED LEAF (LEAF 3): CEREMONY SCHEDULE IN HINDI & ENGLISH */}
              <div
                className="preserve-3d pointer-events-none absolute inset-0 z-10 origin-right transition-transform duration-1000 ease-out"
                style={{
                  transform:
                    stage >= 2
                      ? 'translateZ(2px) rotateY(148deg)'
                      : 'translateZ(2px) rotateY(0deg)',
                }}
              >
                {/* Back of Right Wing when folded behind */}
                <div className="backface-hidden h-full w-full rounded-[2px] border border-[#D6B77B]/40 bg-[#4A171C]" />

                {/* Inner Face of Leaf 3 (Visible when Unfolded Right) */}
                <div
                  className="backface-hidden absolute inset-0 flex flex-col justify-between border border-[#B8924C]/50 bg-[#FAF5EB] p-5 text-left text-[#24201B] shadow-2xl"
                  style={{ transform: 'rotateY(-180deg)' }}
                >
                  <div className="border-b border-[#B8924C]/40 pb-2 text-center">
                    <p className="text-[9.5px] font-semibold tracking-[0.18em] text-[#8E2222]">
                      ॥ मांगलिक कार्यक्रम ॥
                    </p>
                    <p className="font-editorial text-lg italic text-[#24201B]">
                      Celebration Schedule
                    </p>
                  </div>

                  <div className="space-y-2.5 text-[10.5px]">
                    <div className="border-b border-[#E4DACB] pb-1.5">
                      <p className="font-semibold text-[#8E2222]">११ फ़रवरी · हल्दी एवं मेहंदी</p>
                      <p className="text-[9.5px] text-[#6B6258]">Haldi Courtyard · 11:00 AM</p>
                    </div>
                    <div className="border-b border-[#E4DACB] pb-1.5">
                      <p className="font-semibold text-[#8E2222]">११ फ़रवरी · संगीत संध्या</p>
                      <p className="text-[9.5px] text-[#6B6258]">Royal Sangeet · 07:30 PM</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#8E2222]">१२ फ़रवरी · शुभ लग्न एवं भोज</p>
                      <p className="text-[9.5px] text-[#6B6258]">Baraat &amp; Pheras · 06:00 PM</p>
                    </div>
                  </div>

                  <p className="text-center text-[8.5px] tracking-[0.16em] text-[#8B6832] uppercase">
                    LEAF III · स्वागतम् · RSVP
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Stage Selector Bar */}
          <div className="mt-2 flex items-center gap-2 rounded-full border border-[#B8924C]/40 bg-[#FAF7F2]/95 p-1.5 shadow-sm backdrop-blur-sm">
            {[
              { id: 0 as HeroStage, label: '1. Sacred Leaf' },
              { id: 1 as HeroStage, label: '2. Shri Ganesh' },
              { id: 2 as HeroStage, label: '3. Full 3-Leaf Spread' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStage(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition ${
                  stage === item.id
                    ? 'bg-[#24201B] text-[#FAF7F2]'
                    : 'text-[#6B6258] hover:text-[#24201B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* MOBILE HERO 3D: VERTICAL CASCADING LEAF FLIP DECK (< lg)     */}
        {/* ============================================================ */}
        <div
          ref={mobileDeckRef}
          className="hero-patrika-entrance order-1 flex flex-col items-center pt-4 lg:hidden"
        >
          <div className="perspective-1600 relative h-[350px] w-full max-w-[300px] sm:h-[380px] sm:max-w-[330px]">
            {/* Base Card (Stage 2: Couple Names & Ceremonies) */}
            <div
              className="preserve-3d absolute inset-0 flex flex-col justify-between rounded-[3px] border border-[#D6B77B]/75 bg-[#FAF5EB] p-5 text-center shadow-2xl transition-all duration-700"
              style={{
                transform:
                  stage === 2
                    ? 'translateY(0px) scale(1) rotateX(0deg)'
                    : 'translateY(10px) scale(0.95) rotateX(4deg)',
              }}
            >
              <div className="pointer-events-none absolute inset-2.5 border border-[#B8924C]/45" />
              <div className="relative z-10 flex items-center justify-between text-[9px] font-semibold tracking-[0.16em] text-[#8E2222] uppercase">
                <span>॥ शुभ विवाह ॥</span>
                <span>12 · 02 · 2027</span>
              </div>

              <div className="relative z-10 space-y-2">
                <div className="mx-auto h-16 w-16 overflow-hidden rounded-full border-2 border-[#B8924C]">
                  <img
                    src="/assets/hero/ganesh-idol.webp"
                    alt="Lord Ganesha idol blessing"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-xs font-medium text-[#5A1E24]">
                  सौ. कां. अनन्या एवं चि. अर्जुन
                </p>
                <p className="font-editorial text-3xl leading-none italic text-[#24201B]">
                  Ananya &amp; Arjun
                </p>
                <p className="text-[10px] text-[#6B6258]">
                  Taj Falaknuma Palace · Hyderabad
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-1.5 border-t border-[#E4DACB] pt-2.5 text-[9.5px]">
                <div className="rounded-xs bg-[#F2ECE1] py-1">
                  <p className="font-semibold text-[#8E2222]">हल्दी</p>
                  <p className="text-[#6B6258]">Haldi</p>
                </div>
                <div className="rounded-xs bg-[#F2ECE1] py-1">
                  <p className="font-semibold text-[#8E2222]">संगीत</p>
                  <p className="text-[#6B6258]">Sangeet</p>
                </div>
                <div className="rounded-xs bg-[#F2ECE1] py-1">
                  <p className="font-semibold text-[#8E2222]">विवाह</p>
                  <p className="text-[#6B6258]">Pheras</p>
                </div>
              </div>
            </div>

            {/* Middle Flippable Leaf (Stage 1: Lord Ganesha Darshan) */}
            <div
              onClick={cycleStage}
              className="preserve-3d absolute inset-0 origin-top cursor-pointer rounded-[3px] border border-[#D6B77B]/70 bg-[#4A171C] p-5 text-center text-[#FAF7F2] shadow-2xl transition-all duration-700 ease-out"
              style={{
                transform:
                  stage >= 2
                    ? 'translateY(-18px) rotateX(108deg) scale(0.92)'
                    : 'translateY(0px) rotateX(0deg) scale(1)',
                opacity: stage >= 2 ? 0 : 1,
                pointerEvents: stage >= 2 ? 'none' : 'auto',
              }}
            >
              <div className="flex h-full flex-col items-center justify-between border border-[#D6B77B]/40 p-4">
                <span className="text-[10px] tracking-[0.2em] text-[#D6B77B]">
                  ॥ श्री गणेशाय नमः ॥
                </span>
                <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-[#D6B77B] shadow-xl">
                  <img
                    src="/assets/hero/ganesh-idol.webp"
                    alt="Lord Ganesha idol blessing the wedding"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-editorial text-xl italic text-[#EFE3C8]">
                    Blessings of Shri Ganesh
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.15em] text-[#D6B77B] uppercase">
                    Tap for Couple Names →
                  </p>
                </div>
              </div>
            </div>

            {/* Top Flippable Leaf (Stage 0: Sacred Betel Leaf Cover) */}
            <div
              onClick={() => setStage(1)}
              className="preserve-3d absolute inset-0 origin-bottom cursor-pointer rounded-[3px] border border-[#D6B77B]/75 bg-gradient-to-br from-[#5A1E24] to-[#2F0D10] p-5 text-center text-[#FAF7F2] shadow-2xl transition-all duration-700 ease-out"
              style={{
                transform:
                  stage >= 1
                    ? 'translateY(20px) rotateX(-108deg) scale(0.92)'
                    : 'translateY(0px) rotateX(0deg) scale(1)',
                opacity: stage >= 1 ? 0 : 1,
                pointerEvents: stage >= 1 ? 'none' : 'auto',
              }}
            >
              <div className="flex h-full flex-col items-center justify-between border border-[#D6B77B]/45 p-4">
                <span className="text-[10px] tracking-[0.2em] text-[#D6B77B]">
                  ॥ शुभ विवाह निमंत्रण ॥
                </span>
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-[#EFE3C8]/60 text-lg font-semibold shadow-xl"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 30%, #EFE3C8 0%, #B8924C 55%, #6B4C1E 100%)',
                  }}
                >
                  ॐ
                </div>
                <div>
                  <p className="font-editorial text-2xl italic text-[#EFE3C8]">
                    Sacred Leaf Patrika
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.16em] text-[#D6B77B] uppercase">
                    Tap to Unfold Leaf →
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Leaf Controls */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStage(0)}
              aria-label="Reset leaf patrika"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B8924C]/45 bg-[#FAF7F2] text-[#24201B]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#8B6832]" />
            </button>
            <button
              type="button"
              onClick={cycleStage}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B8924C]/45 bg-[#FAF7F2] px-4 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-[#24201B] uppercase shadow-xs"
            >
              {stage === 0
                ? 'Leaf 1/3 · Unfold to Ganesh'
                : stage === 1
                  ? 'Leaf 2/3 · Reveal Names'
                  : 'Leaf 3/3 · Replay Patrika'}
              <ChevronRight className="h-3.5 w-3.5 text-[#8B6832]" />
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
          12 Cultural Worlds · {23} Curated Editions
        </span>
      </div>
    </section>
  );
};
