import React from 'react';
import { MotifStyle } from '../../types';

interface CardMotifOverlayProps {
  motif: MotifStyle;
  color: string;
  opacity?: number;
}

export const CardMotifOverlay: React.FC<CardMotifOverlayProps> = ({
  motif,
  color,
  opacity = 0.72,
}) => {
  switch (motif) {
    case 'mughal-arch':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="14" y="14" width="292" height="412" stroke={color} strokeWidth="0.9" strokeOpacity="0.45" />
          <path
            d="M36 410 V142 C36 108 62 94 82 78 C108 58 134 40 160 28 C186 40 212 58 238 78 C258 94 284 108 284 142 V410 Z"
            stroke={color}
            strokeWidth="1.25"
          />
          <path
            d="M46 400 V148 C46 118 68 104 88 88 C112 68 136 52 160 40 C184 52 208 68 232 88 C252 104 274 118 274 148 V400 Z"
            stroke={color}
            strokeWidth="0.7"
            strokeDasharray="3 3"
          />
          <circle cx="160" cy="64" r="5" stroke={color} strokeWidth="1" />
          <path d="M148 64 L160 52 L172 64 L160 76 Z" stroke={color} strokeWidth="0.75" />
        </svg>
      );

    case 'lotus-temple':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="16" y="16" width="288" height="408" stroke={color} strokeWidth="1" />
          <rect x="24" y="24" width="272" height="392" stroke={color} strokeWidth="0.6" strokeOpacity="0.6" />
          {/* Top Lotus Emblem */}
          <path
            d="M160 42 C152 56 146 68 160 80 C174 68 168 56 160 42 Z"
            stroke={color}
            strokeWidth="1.1"
          />
          <path
            d="M142 54 C140 66 148 76 160 80 C154 66 148 58 142 54 Z M178 54 C180 66 172 76 160 80 C166 66 172 58 178 54 Z"
            stroke={color}
            strokeWidth="0.95"
          />
          <path d="M96 86 H224" stroke={color} strokeWidth="0.7" strokeOpacity="0.6" />
          <path d="M96 382 H224" stroke={color} strokeWidth="0.7" strokeOpacity="0.6" />
        </svg>
      );

    case 'arabesque':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="16" y="16" width="288" height="408" stroke={color} strokeWidth="1" />
          <path
            d="M42 406 V130 C42 82 104 64 160 32 C216 64 278 82 278 130 V406 Z"
            stroke={color}
            strokeWidth="1.1"
          />
          <polygon
            points="160,52 170,66 186,66 174,77 179,92 160,82 141,92 146,77 134,66 150,66"
            stroke={color}
            strokeWidth="0.9"
          />
          <circle cx="42" cy="42" r="8" stroke={color} strokeWidth="0.8" />
          <circle cx="278" cy="42" r="8" stroke={color} strokeWidth="0.8" />
          <circle cx="42" cy="398" r="8" stroke={color} strokeWidth="0.8" />
          <circle cx="278" cy="398" r="8" stroke={color} strokeWidth="0.8" />
        </svg>
      );

    case 'botanical-crest':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="18" y="18" width="284" height="404" stroke={color} strokeWidth="0.7" strokeOpacity="0.45" />
          <path
            d="M120 74 C104 54 114 36 136 44 C136 62 126 70 120 74 Z M200 74 C216 54 206 36 184 44 C184 62 194 70 200 74 Z"
            stroke={color}
            strokeWidth="0.9"
          />
          <path d="M124 78 Q160 96 196 78" stroke={color} strokeWidth="0.85" />
          <path
            d="M44 388 C62 368 88 370 96 392 M276 388 C258 368 232 370 224 392"
            stroke={color}
            strokeWidth="0.85"
          />
        </svg>
      );

    case 'cathedral-arch':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <path
            d="M28 412 V146 C28 74 86 28 160 28 C234 28 292 74 292 146 V412 Z"
            stroke={color}
            strokeWidth="1.15"
          />
          <path
            d="M40 400 V150 C40 86 92 42 160 42 C228 42 280 86 280 150 V400 Z"
            stroke={color}
            strokeWidth="0.6"
            strokeOpacity="0.65"
          />
        </svg>
      );

    case 'marigold-frame':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="14" y="14" width="292" height="412" stroke={color} strokeWidth="1.2" />
          <rect x="24" y="24" width="272" height="392" stroke={color} strokeWidth="0.8" />
          {[
            [36, 36],
            [284, 36],
            [36, 404],
            [284, 404],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="10" stroke={color} strokeWidth="0.9" />
              <circle cx={cx} cy={cy} r="4" stroke={color} strokeWidth="0.8" />
            </g>
          ))}
        </svg>
      );

    case 'monogram-seal':
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="18" y="18" width="284" height="404" stroke={color} strokeWidth="0.9" />
          <circle cx="160" cy="72" r="24" stroke={color} strokeWidth="1" />
          <circle cx="160" cy="72" r="19" stroke={color} strokeWidth="0.55" strokeDasharray="2 2" />
        </svg>
      );

    case 'architectural-line':
    default:
      return (
        <svg
          viewBox="0 0 320 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity }}
          fill="none"
        >
          <rect x="18" y="18" width="284" height="404" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />
          <line x1="60" y1="92" x2="260" y2="92" stroke={color} strokeWidth="0.6" strokeOpacity="0.5" />
          <line x1="110" y1="360" x2="210" y2="360" stroke={color} strokeWidth="0.6" strokeOpacity="0.5" />
        </svg>
      );
  }
};
