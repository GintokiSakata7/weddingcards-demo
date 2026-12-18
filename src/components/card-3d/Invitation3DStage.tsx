import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FlipHorizontal,
  MailOpen,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { InvitationDesign } from '../../types';
import { CardMotifOverlay } from './CardMotifs';

interface Invitation3DStageProps {
  design: InvitationDesign;
  compact?: boolean;
  initialOpened?: boolean;
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 125;
}

export const Invitation3DStage: React.FC<Invitation3DStageProps> = ({
  design,
  compact = false,
  initialOpened = false,
}) => {
  const { surface, presentation3D } = design;
  const darkFront = isDarkHex(surface.paperHex);
  const frontTextColor = darkFront ? '#FAF7F2' : surface.inkHex;
  const frontMutedColor = darkFront ? 'rgba(250,247,242,0.72)' : 'rgba(36,32,27,0.65)';

  const [rotY, setRotY] = useState<number>(-14);
  const [rotX, setRotX] = useState<number>(8);
  const [isOpened, setIsOpened] = useState<boolean>(initialOpened);
  const [showEnvelope, setShowEnvelope] = useState<boolean>(true);
  const [activeInsertIdx, setActiveInsertIdx] = useState<number>(0);
  const [bookPage, setBookPage] = useState<number>(0); // 0 = closed cover, 1 = spread 1, 2 = spread 2
  const draggingRef = useRef<{ active: boolean; x: number; y: number; startY: number; startX: number }>({
    active: false,
    x: 0,
    y: 0,
    startY: -14,
    startX: 8,
  });

  useEffect(() => {
    setRotY(-14);
    setRotX(8);
    setIsOpened(initialOpened);
    setActiveInsertIdx(0);
    setBookPage(initialOpened ? 1 : 0);
  }, [design.id, initialOpened]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = {
      active: true,
      x: e.clientX,
      y: e.clientY,
      startY: rotY,
      startX: rotX,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.x;
    const dy = e.clientY - draggingRef.current.y;
    setRotY(draggingRef.current.startY + dx * 0.48);
    setRotX(Math.max(-28, Math.min(32, draggingRef.current.startX - dy * 0.25)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current.active) {
      draggingRef.current.active = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const normalizedYaw = ((rotY % 360) + 360) % 360;
  const viewingBack = normalizedYaw > 95 && normalizedYaw < 265;

  const flipFrontBack = () => {
    setRotY(viewingBack ? 0 : 180);
    setRotX(6);
  };

  const resetView = () => {
    setRotY(-14);
    setRotX(8);
    setIsOpened(false);
    setBookPage(0);
    setActiveInsertIdx(0);
  };

  const toggleOpen = () => {
    if (presentation3D === 'book') {
      const nextPage = bookPage === 0 ? 1 : 0;
      setBookPage(nextPage);
      setIsOpened(nextPage > 0);
      setRotY(nextPage > 0 ? 0 : -16);
      return;
    }
    const next = !isOpened;
    setIsOpened(next);
    if (next) {
      setRotY(presentation3D === 'box' ? -8 : 0);
      setRotX(presentation3D === 'box' ? 18 : 6);
    }
  };

  const cycleInsert = (dir: 1 | -1) => {
    const max = Math.max(1, design.suitePieces.length);
    setActiveInsertIdx((prev) => (prev + dir + max) % max);
  };

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 540 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 540);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isLandscape = presentation3D === 'landscape';
  const cardWidth = isMobileViewport
    ? isLandscape
      ? 220
      : 168
    : compact
      ? isLandscape
        ? 245
        : 186
      : isLandscape
        ? 310
        : 226;
  const cardHeight = isMobileViewport
    ? isLandscape
      ? 156
      : 238
    : compact
      ? isLandscape
        ? 174
        : 262
      : isLandscape
        ? 220
        : 318;
  const stageHeightClass = compact ? 'h-[410px] sm:h-[440px]' : 'h-[480px] sm:h-[540px]';

  // Light sheen shift driven by yaw
  const sheenOffset = Math.max(-50, Math.min(50, rotY * 0.4));

  return (
    <div className="flex flex-col">
      {/* Interactive 3D Canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative ${stageHeightClass} w-full cursor-grab select-none overflow-hidden rounded-sm border border-[#E4DACB] bg-[radial-gradient(circle_at_35%_25%,#FAF7F2_0%,#EFE7DA_58%,#E2D6C3_100%)] active:cursor-grabbing`}
        style={{ touchAction: 'none' }}
      >
        {/* Subtle stone & silk shadow backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35 paper-grain"
        />

        {/* Top-left Physical Spec Badge */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#B8924C]/40 bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-[#24201B] uppercase backdrop-blur-sm">
            {design.cardFormat} · {surface.thicknessMm}
          </span>
          <span className="hidden rounded-full bg-[#24201B]/80 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#FAF7F2] uppercase sm:inline-block">
            {viewingBack ? 'Back Colophon' : isOpened ? 'Opened Suite' : 'Front Presentation'}
          </span>
        </div>

        {/* Top-right Drag Hint */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 z-20 hidden items-center gap-1.5 rounded-full bg-[#FAF7F2]/85 px-3 py-1 text-[10px] tracking-[0.14em] text-[#6B6258] uppercase sm:flex">
          <Sparkles className="h-3 w-3 text-[#B8924C]" />
          Drag to rotate 360°
        </div>

        {/* 3D Perspective Viewport */}
        <div className="perspective-1600 flex h-full w-full items-center justify-center pb-12 sm:pb-10">
          <div
            className="preserve-3d relative transition-transform duration-300 ease-out"
            style={{
              width: `${cardWidth}px`,
              height: `${cardHeight}px`,
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
            }}
          >
            {/* Ambient cast shadow under object */}
            <div
              className="pointer-events-none absolute inset-x-4 -bottom-7 h-10 rounded-full bg-[#24201B]/25 blur-xl"
              style={{ transform: 'rotateX(90deg) translateZ(-26px)' }}
            />

            {/* Optional Lined Envelope tucked behind the invitation */}
            {showEnvelope && presentation3D !== 'box' && (
              <div
                className="preserve-3d pointer-events-none absolute inset-0 transition-transform duration-500"
                style={{
                  transform: `translateZ(-24px) translateX(${isOpened ? -36 : 24}px) translateY(${isOpened ? 14 : -10}px) rotateZ(${isOpened ? -6 : 4}deg)`,
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden rounded-[2px] border border-black/15 shadow-xl"
                  style={{ backgroundColor: surface.envelopeHex }}
                >
                  {/* Envelope inner liner triangle */}
                  <div
                    className="absolute inset-x-0 top-0 h-24 opacity-90"
                    style={{
                      backgroundColor: surface.envelopeLinerHex,
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    }}
                  />
                  {/* Envelope Wax Seal */}
                  <div
                    className="absolute top-[74px] left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 text-[9px] font-semibold tracking-wider text-[#FAF7F2] shadow-md"
                    style={{
                      background: `radial-gradient(circle at 32% 32%, #E9D9B0 0%, ${surface.waxSealHex} 55%, #5E431E 100%)`,
                    }}
                  >
                    {surface.waxMonogram}
                  </div>
                </div>
              </div>
            )}

            {/* ======================== */}
            {/* PRESENTATION MODE: BOX   */}
            {/* ======================== */}
            {presentation3D === 'box' && (
              <div className="preserve-3d relative h-full w-full">
                {/* Box Base Tray */}
                <div
                  className="preserve-3d absolute inset-0 rounded-[3px] border border-[#D6B77B]/40 shadow-2xl"
                  style={{
                    backgroundColor: surface.paperHex,
                    transform: 'translateZ(-14px)',
                  }}
                >
                  {/* Inner Satin Insert Bed */}
                  <div
                    className="absolute inset-3 flex flex-col justify-between border border-[#D6B77B]/50 p-4 text-center"
                    style={{
                      backgroundColor: surface.innerHex,
                      color: surface.inkHex,
                      transform: 'translateZ(10px)',
                    }}
                  >
                    <div className="text-[9px] tracking-[0.24em] uppercase opacity-70">
                      {surface.frontEyebrow}
                    </div>
                    <div>
                      <p className="font-editorial text-2xl font-medium italic">
                        {surface.frontHeadline}
                      </p>
                      <p className="mt-1 text-[10px] opacity-75">{surface.dateSample}</p>
                      <p className="mt-0.5 text-[9px] opacity-65">{surface.venueSample}</p>
                    </div>
                    <div className="space-y-1 border-t border-black/10 pt-2 text-[9px]">
                      {surface.insideSchedule.slice(0, 2).map((s) => (
                        <div key={s.event} className="flex justify-between gap-2">
                          <span className="font-medium">{s.time}</span>
                          <span className="truncate opacity-75">{s.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Box Front/Side Depth Walls */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-7 origin-bottom border-t border-[#D6B77B]/30"
                    style={{
                      backgroundColor: surface.envelopeHex,
                      transform: 'rotateX(-90deg)',
                    }}
                  />
                  <div
                    className="absolute inset-y-0 right-0 w-7 origin-right border-l border-[#D6B77B]/30"
                    style={{
                      backgroundColor: surface.envelopeHex,
                      transform: 'rotateY(90deg)',
                    }}
                  />
                </div>

                {/* Hinged Velvet Box Lid */}
                <div
                  className="preserve-3d absolute inset-0 origin-top rounded-[3px] border border-[#D6B77B]/50 shadow-2xl transition-transform duration-700 ease-out"
                  style={{
                    backgroundColor: surface.paperHex,
                    transform: isOpened
                      ? 'translateZ(12px) rotateX(116deg)'
                      : 'translateZ(16px) rotateX(0deg)',
                  }}
                >
                  <div className="backface-hidden relative flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.6} />
                    <span className="relative z-10 text-[9px] tracking-[0.26em] uppercase" style={{ color: surface.foilHex }}>
                      MAISON VÉRAN · COFFRET
                    </span>
                    <div className="relative z-10">
                      <div
                        className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border text-xs tracking-widest"
                        style={{ borderColor: surface.foilHex, color: surface.foilHex }}
                      >
                        {surface.waxMonogram}
                      </div>
                      <h4 className="font-editorial text-2xl italic" style={{ color: '#FAF7F2' }}>
                        {surface.frontHeadline}
                      </h4>
                    </div>
                    {/* Brass Clasp */}
                    <div
                      className="relative z-10 h-3 w-10 rounded-full border border-white/40 shadow"
                      style={{ backgroundColor: surface.foilHex }}
                    />
                  </div>
                  {/* Lid Underside */}
                  <div
                    className="backface-hidden absolute inset-0 flex items-center justify-center p-6 text-center"
                    style={{
                      backgroundColor: surface.envelopeHex,
                      transform: 'rotateX(180deg)',
                      color: surface.foilHex,
                    }}
                  >
                    <p className="font-editorial text-base italic opacity-85">
                      “{surface.insideQuote}”
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ============================ */}
            {/* PRESENTATION MODE: GATEFOLD  */}
            {/* ============================ */}
            {presentation3D === 'gatefold' && (
              <div className="preserve-3d relative h-full w-full">
                {/* Base Inner Card */}
                <div
                  className="preserve-3d absolute inset-0 rounded-[2px] border border-[#D6B77B]/40 shadow-2xl"
                  style={{ backgroundColor: surface.innerHex }}
                >
                  <div
                    className="backface-hidden relative flex h-full w-full flex-col justify-between p-5 text-center"
                    style={{ color: surface.inkHex }}
                  >
                    <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.35} />
                    <div className="relative z-10 text-[9px] tracking-[0.22em] uppercase opacity-70">
                      {surface.frontEyebrow}
                    </div>
                    <div className="relative z-10 space-y-1.5">
                      <p className="font-editorial text-[26px] leading-tight font-medium italic">
                        {surface.frontHeadline}
                      </p>
                      <p className="text-[10px] leading-relaxed opacity-75">{surface.frontSubline}</p>
                      <p className="pt-1 text-[10px] font-semibold tracking-[0.14em] uppercase" style={{ color: surface.foilHex }}>
                        {surface.dateSample}
                      </p>
                      <p className="text-[9px] opacity-70">{surface.venueSample}</p>
                    </div>
                    <div className="relative z-10 space-y-1 border-t border-black/10 pt-2 text-[8.5px]">
                      {surface.insideSchedule.map((item) => (
                        <div key={item.event} className="flex items-baseline justify-between gap-2 text-left">
                          <span className="shrink-0 whitespace-nowrap font-medium opacity-80">{item.time}</span>
                          <span className="text-right opacity-75">{item.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Back Face */}
                  <div
                    className="backface-hidden absolute inset-0 flex flex-col items-center justify-between p-6 text-center"
                    style={{
                      backgroundColor: surface.paperHex,
                      color: frontTextColor,
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <span className="text-[9px] tracking-[0.22em] uppercase opacity-70">
                      ATELIER EDITION · {design.id}
                    </span>
                    <div className="space-y-2">
                      <div
                        className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border text-[11px] tracking-widest"
                        style={{ borderColor: surface.foilHex, color: surface.foilHex }}
                      >
                        {surface.waxMonogram}
                      </div>
                      <p className="font-editorial text-lg italic">{design.name}</p>
                      <p className="text-[10px] opacity-75">{surface.surfaceLabel}</p>
                    </div>
                    <span className="text-[9px] tracking-[0.2em] uppercase opacity-60">
                      MAISON VÉRAN
                    </span>
                  </div>
                </div>

                {/* Left Gatefold Door */}
                <div
                  className="preserve-3d absolute inset-y-0 left-0 w-1/2 origin-left transition-transform duration-700 ease-out"
                  style={{
                    transform: isOpened
                      ? `translateZ(4px) rotateY(-${isMobileViewport ? 112 : 120}deg)`
                      : 'translateZ(4px) rotateY(0deg)',
                  }}
                >
                  <div
                    className="backface-hidden relative h-full w-full overflow-hidden border-r border-[#D6B77B]/45"
                    style={{ backgroundColor: surface.paperHex }}
                  >
                    <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.75} />
                    <div className="flex h-full items-center justify-end pr-2">
                      <div className="h-24 w-[1px]" style={{ backgroundColor: surface.foilHex, opacity: 0.5 }} />
                    </div>
                  </div>
                  <div
                    className="backface-hidden absolute inset-0 flex items-center justify-center border-l border-black/10 p-3 text-center"
                    style={{
                      backgroundColor: surface.innerHex,
                      color: surface.inkHex,
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <p className="font-editorial text-xs italic opacity-80">“{surface.insideQuote}”</p>
                  </div>
                </div>

                {/* Right Gatefold Door */}
                <div
                  className="preserve-3d absolute inset-y-0 right-0 w-1/2 origin-right transition-transform duration-700 ease-out"
                  style={{
                    transform: isOpened
                      ? `translateZ(4px) rotateY(${isMobileViewport ? 112 : 120}deg)`
                      : 'translateZ(4px) rotateY(0deg)',
                  }}
                >
                  <div
                    className="backface-hidden relative h-full w-full overflow-hidden border-l border-[#D6B77B]/45"
                    style={{ backgroundColor: surface.paperHex }}
                  >
                    <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.75} />
                  </div>
                  <div
                    className="backface-hidden absolute inset-0 flex items-center justify-center border-r border-black/10 p-3 text-center"
                    style={{
                      backgroundColor: surface.innerHex,
                      color: surface.inkHex,
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <p className="text-[9px] tracking-[0.16em] uppercase opacity-75">{surface.rsvpNote}</p>
                  </div>
                </div>

                {/* Central Wax Seal (fades & lifts when doors open) */}
                <button
                  type="button"
                  onClick={toggleOpen}
                  aria-label={isOpened ? 'Close gatefold doors' : 'Open gatefold doors'}
                  className={`absolute top-1/2 left-1/2 z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 text-[10px] font-semibold tracking-widest text-[#FAF7F2] shadow-lg transition-all duration-500 ${
                    isOpened ? 'pointer-events-none scale-75 opacity-0' : 'scale-100 opacity-100 hover:scale-105'
                  }`}
                  style={{
                    transform: 'translate(-50%, -50%) translateZ(14px)',
                    background: `radial-gradient(circle at 30% 30%, #EFE3C8 0%, ${surface.waxSealHex} 55%, #4A3114 100%)`,
                  }}
                >
                  {surface.waxMonogram}
                </button>
              </div>
            )}

            {/* ===================================== */}
            {/* PRESENTATION MODE: FOLDED & BOOK      */}
            {/* ===================================== */}
            {(presentation3D === 'folded' || presentation3D === 'book') && (
              <div className="preserve-3d relative h-full w-full">
                {/* Base Right-Hand Inside Spread */}
                <div
                  className="preserve-3d absolute inset-0 rounded-[2px] border border-[#D6B77B]/35 shadow-2xl"
                  style={{ backgroundColor: surface.innerHex }}
                >
                  <div
                    className="backface-hidden relative flex h-full w-full flex-col justify-between p-5 text-center"
                    style={{ color: surface.inkHex }}
                  >
                    <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.3} />
                    <span className="relative z-10 text-[9px] tracking-[0.2em] uppercase opacity-65">
                      {presentation3D === 'book' && bookPage === 2
                        ? 'CHAPTER II · CELEBRATION SCHEDULE'
                        : 'INVITATION SUITE DETAILS'}
                    </span>

                    {presentation3D === 'book' && bookPage === 2 ? (
                      <div className="relative z-10 space-y-2.5 text-left">
                        {surface.insideSchedule.map((item) => (
                          <div key={item.event} className="border-b border-black/10 pb-1.5">
                            <p className="text-[9px] font-semibold tracking-[0.14em] uppercase" style={{ color: surface.foilHex }}>
                              {item.time}
                            </p>
                            <p className="font-editorial text-base">{item.event}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative z-10 space-y-1.5">
                        <p className="font-editorial text-2xl font-medium italic">
                          {surface.frontHeadline}
                        </p>
                        <p className="text-[10px] leading-relaxed opacity-75">{surface.frontSubline}</p>
                        <p className="pt-1 text-[10px] font-semibold tracking-[0.14em] uppercase" style={{ color: surface.foilHex }}>
                          {surface.dateSample}
                        </p>
                        <p className="text-[9px] opacity-70">{surface.venueSample}</p>
                      </div>
                    )}
                    <p className="relative z-10 text-[9px] opacity-65">{surface.rsvpNote}</p>
                  </div>

                  {/* Back Cover */}
                  <div
                    className="backface-hidden absolute inset-0 flex flex-col items-center justify-between p-6 text-center"
                    style={{
                      backgroundColor: surface.paperHex,
                      color: frontTextColor,
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <span className="text-[9px] tracking-[0.2em] uppercase opacity-70">
                      {design.id} · {design.categoryLabel}
                    </span>
                    <div>
                      <p className="font-editorial text-xl italic">{design.name}</p>
                      <p className="mt-1 text-[10px] opacity-75">{surface.surfaceLabel}</p>
                    </div>
                    <span className="text-[9px] tracking-[0.2em] uppercase opacity-60">MAISON VÉRAN</span>
                  </div>
                </div>

                {/* Hinged Front Cover */}
                <div
                  className="preserve-3d absolute inset-0 origin-left transition-transform duration-700 ease-out"
                  style={{
                    transform:
                      isOpened || bookPage > 0
                        ? 'translateZ(5px) rotateY(-155deg)'
                        : 'translateZ(5px) rotateY(0deg)',
                  }}
                >
                  <div
                    className="backface-hidden relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[2px] border border-[#D6B77B]/45 p-6 text-center shadow-2xl"
                    style={{ backgroundColor: surface.paperHex, color: frontTextColor }}
                  >
                    <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.72} />
                    {/* Spine crease on book */}
                    {presentation3D === 'book' && (
                      <div className="pointer-events-none absolute inset-y-0 left-3 w-[1px] bg-black/20" />
                    )}
                    <span className="relative z-10 text-[9px] tracking-[0.24em] uppercase" style={{ color: surface.foilHex }}>
                      {surface.frontEyebrow}
                    </span>
                    <div className="relative z-10">
                      <p className="font-editorial text-[28px] leading-tight italic">
                        {surface.frontHeadline}
                      </p>
                      <p className="mt-1.5 text-[10px] tracking-[0.14em] uppercase" style={{ color: frontMutedColor }}>
                        {surface.dateSample}
                      </p>
                    </div>
                    <span className="relative z-10 text-[9px] tracking-[0.2em] uppercase opacity-65">
                      {presentation3D === 'book' ? 'Click Open to Turn Pages' : 'Click to Open Card'}
                    </span>
                  </div>

                  {/* Inside Front Left Cover */}
                  <div
                    className="backface-hidden absolute inset-0 flex flex-col items-center justify-center border-l border-black/10 p-6 text-center"
                    style={{
                      backgroundColor: surface.innerHex,
                      color: surface.inkHex,
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <p className="font-editorial text-lg leading-relaxed italic opacity-85">
                      “{surface.insideQuote}”
                    </p>
                    <div className="mt-4 h-[1px] w-12 bg-[#B8924C]/50" />
                  </div>
                </div>
              </div>
            )}

            {/* =========================================== */}
            {/* PRESENTATION MODE: PORTRAIT / LANDSCAPE     */}
            {/* =========================================== */}
            {(presentation3D === 'portrait' || presentation3D === 'landscape') && (
              <div className="preserve-3d relative h-full w-full">
                {/* Secondary Layered Insert Card sliding out when Opened */}
                <div
                  className="preserve-3d pointer-events-none absolute inset-2 rounded-[2px] border border-[#B8924C]/35 shadow-xl transition-transform duration-500"
                  style={{
                    backgroundColor: surface.innerHex,
                    color: surface.inkHex,
                    transform: isOpened
                      ? `translateZ(-8px) translateX(${isLandscape ? 54 : 44}px) translateY(14px) rotateZ(4deg)`
                      : 'translateZ(-8px) translateX(8px) translateY(6px)',
                  }}
                >
                  <div className="flex h-full flex-col justify-between p-4 text-right">
                    <span className="text-[8px] tracking-[0.2em] uppercase opacity-65">
                      {design.suitePieces[activeInsertIdx] || 'CEREMONY INSERT'}
                    </span>
                    <div className="space-y-1 text-left">
                      {surface.insideSchedule.map((item) => (
                        <div key={item.event} className="text-[9px]">
                          <span className="font-semibold" style={{ color: surface.foilHex }}>
                            {item.time}
                          </span>{' '}
                          <span className="opacity-75">· {item.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Thick Main Card Slab (Front + Back + Visible Paper Edges) */}
                <div
                  className="backface-hidden relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2px] border border-[#D6B77B]/45 p-6 text-center shadow-2xl"
                  style={{
                    backgroundColor: surface.paperHex,
                    color: frontTextColor,
                    transform: 'translateZ(4px)',
                  }}
                >
                  <CardMotifOverlay motif={surface.motif} color={surface.foilHex} opacity={0.68} />
                  {/* Dynamic Specular Sheen responding to rotation */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25 transition-transform duration-300"
                    style={{
                      background:
                        'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.6) 50%, transparent 70%)',
                      transform: `translateX(${sheenOffset}%)`,
                    }}
                  />

                  <span className="relative z-10 text-[9px] tracking-[0.24em] uppercase" style={{ color: surface.foilHex }}>
                    {surface.frontEyebrow}
                  </span>

                  <div className="relative z-10 my-auto space-y-2">
                    <p className="font-editorial text-[28px] leading-tight font-medium italic">
                      {surface.frontHeadline}
                    </p>
                    <p className="mx-auto max-w-[22ch] text-[10px] leading-relaxed" style={{ color: frontMutedColor }}>
                      {surface.frontSubline}
                    </p>
                    <div className="pt-1 text-[10px] font-semibold tracking-[0.16em] uppercase" style={{ color: surface.foilHex }}>
                      {surface.dateSample}
                    </div>
                    <p className="text-[9px]" style={{ color: frontMutedColor }}>
                      {surface.venueSample}
                    </p>
                  </div>

                  <span className="relative z-10 text-[8.5px] tracking-[0.18em] uppercase opacity-65">
                    {surface.surfaceLabel}
                  </span>
                </div>

                {/* Visible Paper Thickness Right Edge */}
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-[6px] origin-right border-y border-black/10"
                  style={{
                    backgroundColor: '#DFD4C3',
                    transform: 'translateZ(4px) rotateY(90deg)',
                  }}
                />

                {/* Back Side of Card */}
                <div
                  className="backface-hidden absolute inset-0 flex flex-col items-center justify-between rounded-[2px] border border-[#D6B77B]/40 p-6 text-center shadow-2xl"
                  style={{
                    backgroundColor: surface.innerHex,
                    color: surface.inkHex,
                    transform: 'translateZ(-2px) rotateY(180deg)',
                  }}
                >
                  <span className="text-[9px] tracking-[0.22em] uppercase opacity-65">
                    VERSO · ATELIER COLOPHON
                  </span>
                  <div className="space-y-2">
                    <div
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border text-[11px] font-medium tracking-widest"
                      style={{ borderColor: surface.foilHex, color: surface.foilHex }}
                    >
                      {surface.waxMonogram}
                    </div>
                    <p className="font-editorial text-lg italic">“{surface.insideQuote}”</p>
                    <p className="text-[10px] opacity-70">{design.craftNote}</p>
                  </div>
                  <span className="text-[9px] tracking-[0.18em] uppercase opacity-60">
                    {design.id} · {design.paperType}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Interactive Controls inside Stage */}
        <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={toggleOpen}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#24201B] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
            >
              <BookOpen className="h-3 w-3 text-[#D6B77B]" />
              {presentation3D === 'book'
                ? bookPage === 0
                  ? 'Open Book'
                  : 'Close Book'
                : presentation3D === 'portrait' || presentation3D === 'landscape'
                  ? isOpened
                    ? 'Stack Inserts'
                    : 'Spread Suite'
                  : isOpened
                    ? 'Close'
                    : 'Open'}
            </button>

            <button
              type="button"
              onClick={flipFrontBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#24201B]/20 bg-[#FAF7F2]/95 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#24201B] uppercase backdrop-blur-sm transition hover:border-[#B8924C]"
            >
              <FlipHorizontal className="h-3 w-3 text-[#8B6832]" />
              {viewingBack ? 'Front' : 'Back'}
            </button>

            {presentation3D === 'book' && bookPage > 0 && (
              <button
                type="button"
                onClick={() => setBookPage((p) => (p === 1 ? 2 : 1))}
                className="inline-flex items-center gap-1 rounded-full border border-[#B8924C] bg-[#EFE3C8]/90 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#24201B] uppercase"
              >
                Turn Page {bookPage}/2
              </button>
            )}

            {(presentation3D === 'portrait' || presentation3D === 'landscape') && isOpened && (
              <div className="inline-flex items-center rounded-full border border-[#24201B]/15 bg-[#FAF7F2]/95 px-1 py-0.5">
                <button
                  type="button"
                  onClick={() => cycleInsert(-1)}
                  aria-label="Previous insert"
                  className="p-1 text-[#24201B] hover:text-[#8B6832]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 text-[9.5px] font-medium tracking-[0.12em] uppercase text-[#6B6258]">
                  Insert {activeInsertIdx + 1}/{design.suitePieces.length}
                </span>
                <button
                  type="button"
                  onClick={() => cycleInsert(1)}
                  aria-label="Next insert"
                  className="p-1 text-[#24201B] hover:text-[#8B6832]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {presentation3D !== 'box' && (
              <button
                type="button"
                onClick={() => setShowEnvelope((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase transition ${
                  showEnvelope
                    ? 'border-[#B8924C] bg-[#EFE3C8]/90 text-[#24201B]'
                    : 'border-[#24201B]/20 bg-[#FAF7F2]/90 text-[#6B6258]'
                }`}
              >
                <MailOpen className="h-3 w-3" />
                Envelope
              </button>
            )}
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset 3D view"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#24201B]/20 bg-[#FAF7F2]/90 text-[#24201B] transition hover:border-[#B8924C]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Accessibility Rotation Quick Scrub */}
      <div className="mt-2.5 flex items-center justify-between gap-3 px-1 text-[11px] text-[#6B6258]">
        <span className="tracking-[0.12em] uppercase">Angle Control</span>
        <input
          type="range"
          min={-180}
          max={180}
          value={Math.round(((rotY + 180) % 360) - 180)}
          onChange={(e) => setRotY(Number(e.target.value))}
          aria-label="Rotate invitation angle"
          className="h-1 flex-1 accent-[#B8924C]"
        />
        <span className="w-10 text-right font-mono text-[10px]">{Math.round(rotY)}°</span>
      </div>
    </div>
  );
};
