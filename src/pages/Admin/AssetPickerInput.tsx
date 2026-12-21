import React, { useRef, useState } from 'react';
import { Image as ImageIcon, Upload, X } from 'lucide-react';

export const STUDIO_ASSET_LIBRARY = [
  { label: 'Hero Silk Suite', path: '/assets/hero/hero-suite.webp' },
  { label: 'Shri Ganesh Ivory', path: '/assets/collections/hindu-ganesha-ivory.webp' },
  { label: 'Vrindavan Krishna', path: '/assets/collections/hindu-vrindavan-krishna.webp' },
  { label: 'Temple Gopuram', path: '/assets/collections/hindu-temple-gopuram.webp' },
  { label: 'Radha-Krishna Patrika', path: '/assets/collections/traditional-radha-krishna.webp' },
  { label: 'Ganesh Textured Card', path: '/assets/collections/traditional-ganesha-card.webp' },
  { label: 'Royal Indian Burgundy', path: '/assets/collections/royal-indian.webp' },
  { label: 'Velvet Box & Ganesha', path: '/assets/collections/luxury-box.webp' },
  { label: 'South Indian Kalyanam', path: '/assets/collections/south-indian.webp' },
  { label: 'Mehendi Potli Tray', path: '/assets/collections/indian-mehendi-box.webp' },
  { label: 'Muslim Nikah Filigree', path: '/assets/collections/muslim-nikah.webp' },
  { label: 'Christian Cathedral', path: '/assets/collections/christian-chapel.webp' },
  { label: 'Minimal & Modern', path: '/assets/collections/minimal-modern.webp' },
  { label: 'Floral Romance', path: '/assets/collections/floral-romance.webp' },
  { label: 'Destination Watercolour', path: '/assets/collections/destination-suite.webp' },
  { label: 'Laser-Cut Gatefold', path: '/assets/collections/laser-cut.webp' },
  { label: 'Hardcover Book Suite', path: '/assets/cards/book-suite.webp' },
  { label: 'Wax & Gold Foil Macro', path: '/assets/gallery/craft-wax-foil.webp' },
  { label: 'Cotton Deckle Paper', path: '/assets/paper-textures/cotton-deckle.webp' },
  { label: 'Antique Tray Suite', path: '/assets/gallery/unsplash-antique-tray.jpg' },
];

interface AssetPickerInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
}

export const AssetPickerInput: React.FC<AssetPickerInputProps> = ({
  label,
  value,
  onChange,
}) => {
  const [libraryOpen, setLibraryOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          onChange(canvas.toDataURL('image/webp', 0.84));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-[#E4DACB] bg-[#F2ECE1]">
          {value ? (
            <img src={value} alt={label} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#6B6258]">
              <ImageIcon className="h-4 w-4" />
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/assets/collections/... or https://..."
          className="min-w-0 flex-1 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setLibraryOpen((v) => !v)}
          className="shrink-0 rounded-sm border border-[#E4DACB] bg-white px-2.5 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase hover:border-[#B8924C]"
        >
          Library
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          title="Upload image from computer"
          className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-[#E4DACB] bg-white px-2.5 py-2 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase hover:border-[#B8924C]"
        >
          <Upload className="h-3.5 w-3.5 text-[#8B6832]" />
          <span className="hidden sm:inline">Upload</span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
      </div>

      {libraryOpen && (
        <div className="mt-2 rounded-sm border border-[#B8924C]/45 bg-[#FAF7F2] p-3 shadow-md">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
              Choose Studio Asset
            </span>
            <button
              type="button"
              onClick={() => setLibraryOpen(false)}
              className="text-[#6B6258] hover:text-[#24201B]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid max-h-48 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-5">
            {STUDIO_ASSET_LIBRARY.map((asset) => (
              <button
                key={asset.path}
                type="button"
                onClick={() => {
                  onChange(asset.path);
                  setLibraryOpen(false);
                }}
                className={`group overflow-hidden rounded-sm border text-left transition ${
                  value === asset.path
                    ? 'border-[#5A1E24] ring-1 ring-[#5A1E24]'
                    : 'border-[#E4DACB] hover:border-[#B8924C]'
                }`}
              >
                <img
                  src={asset.path}
                  alt={asset.label}
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="truncate bg-white px-1.5 py-1 text-[9px] text-[#24201B]">
                  {asset.label}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
