import React from 'react';
import { Box, Layers } from 'lucide-react';

interface PresentationToggleProps {
  mode: '3d' | '2d';
  onChange: (mode: '3d' | '2d') => void;
  size?: 'sm' | 'md';
}

export const PresentationToggle: React.FC<PresentationToggleProps> = ({
  mode,
  onChange,
  size = 'md',
}) => {
  const pad = size === 'sm' ? 'px-3 py-1.5 text-[10px]' : 'px-4 py-2 text-[11px]';

  return (
    <div
      role="tablist"
      aria-label="Invitation viewing mode"
      className="inline-flex items-center rounded-full border border-[#B8924C]/40 bg-[#FAF7F2] p-1 shadow-sm"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === '3d'}
        onClick={() => onChange('3d')}
        className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-[0.14em] uppercase transition ${pad} ${
          mode === '3d'
            ? 'bg-[#24201B] text-[#FAF7F2] shadow-sm'
            : 'text-[#6B6258] hover:text-[#24201B]'
        }`}
      >
        <Box className="h-3.5 w-3.5 text-[#D6B77B]" />
        3D Experience
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === '2d'}
        onClick={() => onChange('2d')}
        className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-[0.14em] uppercase transition ${pad} ${
          mode === '2d'
            ? 'bg-[#24201B] text-[#FAF7F2] shadow-sm'
            : 'text-[#6B6258] hover:text-[#24201B]'
        }`}
      >
        <Layers className="h-3.5 w-3.5 text-[#B8924C]" />
        Flat Design
      </button>
    </div>
  );
};
