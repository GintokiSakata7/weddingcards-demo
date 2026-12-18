import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { EditorialReveal } from '../animations/Reveal';

export const CinematicFilmSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      vid.pause();
      setPlaying(false);
      return;
    }
    const playPromise = vid.play();
    if (playPromise) {
      playPromise.catch(() => {
        setPlaying(false);
      });
    }
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <section className="relative overflow-hidden bg-[#191512] py-20 text-[#FAF7F2] sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-sm border border-[#D6B77B]/30 bg-[#120F0D] shadow-2xl">
          {/* Full-width Stationery Motion Film */}
          <div className="relative aspect-[16/9] min-h-[340px] w-full overflow-hidden">
            <video
              ref={videoRef}
              src="/assets/videos/stationery-film.mp4"
              poster="/assets/videos/stationery-film-poster.webp"
              loop
              muted={muted}
              playsInline
              preload="metadata"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120F0D] via-[#120F0D]/35 to-[#120F0D]/55" />

            {/* Top Left Eyebrow */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between sm:top-8 sm:left-8 sm:right-8">
              <span className="rounded-full border border-[#D6B77B]/40 bg-[#120F0D]/70 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D6B77B] uppercase backdrop-blur-sm">
                ATELIER FILM · PAPER, WAX &amp; FOIL
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? 'Pause stationery film' : 'Play stationery film'}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF7F2]/30 bg-[#120F0D]/70 text-[#FAF7F2] backdrop-blur-sm transition hover:border-[#D6B77B]"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute film' : 'Mute film'}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF7F2]/30 bg-[#120F0D]/70 text-[#FAF7F2] backdrop-blur-sm transition hover:border-[#D6B77B]"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Bottom Campaign Overlay */}
            <div className="absolute inset-x-5 bottom-5 flex flex-col justify-between gap-6 sm:inset-x-8 sm:bottom-8 md:flex-row md:items-end">
              <EditorialReveal direction="up" className="max-w-xl">
                <h2 className="font-editorial text-3xl leading-tight font-light sm:text-5xl">
                  Sealed in Wax. Imprinted in Champagne Gold.
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#FAF7F2]/80 sm:text-sm">
                  An intimate study of hand-torn cotton rag, brass hot-foil stamping, and silk ribbon wrapping inside the Maison Véran stationery studio.
                </p>
              </EditorialReveal>

              <Link
                to="/lookbook"
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#D6B77B] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#24201B] uppercase transition hover:bg-[#EFE3C8]"
              >
                Explore Studio Lookbook
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
