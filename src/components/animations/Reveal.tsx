import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'clip';
  delay?: number;
}

export const EditorialReveal: React.FC<MaskRevealProps> = ({
  children,
  className = '',
  direction = 'clip',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (direction === 'clip') {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)', opacity: 0.25 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            duration: 0.95,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      } else if (direction === 'left') {
        gsap.fromTo(
          el,
          { x: -32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            delay,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [direction, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
