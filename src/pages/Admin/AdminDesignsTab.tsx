import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit3,
  ExternalLink,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  CardFormat,
  DesignStyle,
  InvitationDesign,
  MotifStyle,
  Presentation3DMode,
  ProductAvailability,
} from '../../types';
import { AssetPickerInput } from './AssetPickerInput';
import { Invitation3DStage } from '../../components/card-3d/Invitation3DStage';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const CARD_FORMATS: CardFormat[] = [
  'Single-Sheet',
  'Folded',
  'Gatefold',
  'Book-Style',
  'Multi-Insert Suite',
  'Scroll',
  'Box Invitation',
  'Laser-Cut',
  'Animated Digital',
  'Interactive Digital',
];

const PRESENTATION_MODES: Presentation3DMode[] = [
  'portrait',
  'landscape',
  'folded',
  'gatefold',
  'box',
  'book',
];

const MOTIF_STYLES: Array<{ value: MotifStyle; label: string }> = [
  { value: 'ganesha-idol', label: 'Sri Ganesha Idol' },
  { value: 'radha-krishna', label: 'Radha-Krishna Crown & Flute' },
  { value: 'balaji-gopuram', label: 'Temple Gopuram & Namam' },
  { value: 'mughal-arch', label: 'Mughal Scalloped Arch' },
  { value: 'lotus-temple', label: 'Sacred Lotus & Temple' },
  { value: 'arabesque', label: 'Islamic Geometric Arabesque' },
  { value: 'botanical-crest', label: 'Botanical Laurel Crest' },
  { value: 'cathedral-arch', label: 'Cathedral Arch' },
  { value: 'marigold-frame', label: 'Marigold Heritage Frame' },
  { value: 'monogram-seal', label: 'Monogram Crest Seal' },
  { value: 'architectural-line', label: 'Minimal Architectural Line' },
];

const makeEmptyDesign = (
  nextIdx: number,
  defaultCollectionSlug: string,
  defaultCategoryLabel: string
): InvitationDesign => ({
  id: `MV-${String(nextIdx).padStart(3, '0')}`,
  name: '',
  slug: '',
  collectionSlug: defaultCollectionSlug,
  categoryLabel: defaultCategoryLabel,
  designStyle: 'Traditional',
  traditionalOrModern: 'Traditional',
  productAvailability: 'Printed & Digital',
  cardFormat: 'Folded',
  digitalFormatsAvailable: ['Animated Digital', 'Interactive Digital'],
  presentation3D: 'folded',
  supports3D: true,
  supports2D: true,
  mainImage: '/assets/collections/hindu-ganesha-ivory.webp',
  frontArtworkImage: '/assets/collections/hindu-ganesha-ivory.webp',
  backArtworkImage: '/assets/paper-textures/cotton-deckle.webp',
  insideArtworkImages: ['/assets/gallery/craft-wax-foil.webp'],
  envelopeImage: '/assets/hero/hero-suite.webp',
  colourPalette: ['#FAF5EC', '#B8924C', '#5A1E24'],
  paletteFilterTag: 'Saffron & Ivory',
  typographyStyle: 'Classic Heritage Serif & Gold Foil',
  paperType: '600 GSM Cotton Board',
  availableFinishes: ['Gold foil', 'Embossing', 'Wax seal', 'Premium envelope'],
  suitePieces: ['Main Wedding Card', 'Haldi Insert', 'RSVP Card', 'Lined Envelope'],
  description: '',
  craftNote: 'Crafted on archival cotton stock with hot champagne-gold foil.',
  pricingLabel: 'Request a Quote',
  featured: true,
  hasIndianIdol: true,
  idolMotifLabel: 'Sri Ganesha Idol',
  surface: {
    paperHex: '#FAF5EC',
    innerHex: '#FFFDF8',
    inkHex: '#35221B',
    foilHex: '#B8924C',
    envelopeHex: '#5A1E24',
    envelopeLinerHex: '#EFE3C8',
    waxSealHex: '#9E332B',
    waxMonogram: 'ॐ',
    motif: 'ganesha-idol',
    thicknessMm: '1.8 mm',
    surfaceLabel: '600 GSM Ivory Cotton · Gold Foil',
    frontEyebrow: '॥ श्री गणेशाय नमः ॥',
    frontHeadline: 'Ananya & Arjun',
    frontSubline: 'Request the honour of your presence at their sacred wedding',
    brideSample: 'Ananya',
    groomSample: 'Arjun',
    dateSample: '12 February 2027',
    venueSample: 'Hyderabad Heritage Courtyard',
    insideQuote: 'With the blessings of elders, two families unite in celebration.',
    insideSchedule: [
      { time: '11:00 AM', event: 'Haldi & Floral Brunch' },
      { time: '7:00 PM', event: 'Varmala & Shubh Vivah' },
    ],
    rsvpNote: 'Kindly respond via WhatsApp Concierge',
  },
});

export const AdminDesignsTab: React.FC = () => {
  const { collections, designs, addDesign, updateDesign, deleteDesign } = useStore();
  const [query, setQuery] = useState('');
  const [filterCollection, setFilterCollection] = useState('All');
  const [editingId, setEditingId] = useState<string | 'NEW' | null>(null);
  const [form, setForm] = useState<InvitationDesign>(() =>
    makeEmptyDesign(
      designs.length + 1,
      collections[0]?.slug || 'traditional-heritage',
      collections[0]?.name || 'Traditional Heritage'
    )
  );
  const [finishesText, setFinishesText] = useState('');
  const [suiteText, setSuiteText] = useState('');
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return designs.filter((d) => {
      if (filterCollection !== 'All' && d.collectionSlug !== filterCollection) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.id.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.cardFormat.toLowerCase().includes(q)
      );
    });
  }, [designs, query, filterCollection]);

  const openCreate = () => {
    const defaultCol = collections[0];
    const blank = makeEmptyDesign(
      designs.length + 1,
      defaultCol?.slug || 'traditional-heritage',
      defaultCol?.name || 'Traditional Heritage'
    );
    setForm(blank);
    setFinishesText(blank.availableFinishes.join(', '));
    setSuiteText(blank.suitePieces.join(', '));
    setFormError('');
    setEditingId('NEW');
  };

  const openEdit = (d: InvitationDesign) => {
    setForm({
      ...d,
      surface: {
        ...d.surface,
        insideSchedule: [...d.surface.insideSchedule],
      },
    });
    setFinishesText(d.availableFinishes.join(', '));
    setSuiteText(d.suitePieces.join(', '));
    setFormError('');
    setEditingId(d.id);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const finalName = form.name.trim();
    const finalId = form.id.trim().toUpperCase();
    const finalSlug = slugify(form.slug || finalName);
    if (!finalName || !finalId || !finalSlug) {
      setFormError('Design ID, Name, and URL Slug are required.');
      return;
    }

    const col = collections.find((c) => c.slug === form.collectionSlug);
    const payload: InvitationDesign = {
      ...form,
      id: finalId,
      name: finalName,
      slug: finalSlug,
      categoryLabel: col?.name || form.categoryLabel,
      availableFinishes: finishesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      suitePieces: suiteText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colourPalette: [
        form.surface.paperHex,
        form.surface.foilHex,
        form.surface.envelopeHex,
      ],
    };

    if (editingId === 'NEW') {
      if (designs.some((d) => d.id === finalId || d.slug === finalSlug)) {
        setFormError(`Design ID "${finalId}" or slug "${finalSlug}" already exists.`);
        return;
      }
      addDesign(payload);
    } else if (editingId) {
      updateDesign(editingId, payload);
    }
    setEditingId(null);
  };

  const handleDelete = (d: InvitationDesign) => {
    if (designs.length <= 1) return;
    if (window.confirm(`Delete wedding card "${d.name}" (${d.id})?`)) {
      deleteDesign(d.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#E4DACB] bg-white p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
            WEDDING STATIONERY CATALOGUE ({designs.length})
          </p>
          <h2 className="mt-0.5 font-editorial text-3xl text-[#24201B]">
            Manage Invitation Cards
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B6258]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or ID..."
              className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] py-2 pr-3 pl-8 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
            />
          </div>

          <select
            value={filterCollection}
            onChange={(e) => setFilterCollection(e.target.value)}
            className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
          >
            <option value="All">All Collections</option>
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#24201B] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
          >
            <Plus className="h-3.5 w-3.5 text-[#D6B77B]" />
            Add Card Design
          </button>
        </div>
      </div>

      {/* Create / Edit Workspace with Live 3D Card Preview */}
      {editingId !== null && (
        <form
          onSubmit={handleSave}
          className="rounded-sm border border-[#B8924C] bg-white p-6 shadow-lg"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[#E4DACB] pb-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                {editingId === 'NEW' ? 'NEW WEDDING INVITATION CARD' : `EDITING · ${editingId}`}
              </p>
              <h3 className="font-editorial text-2xl text-[#24201B]">
                {form.name || 'Untitled Invitation Suite'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DACB] text-[#24201B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {formError && (
            <div className="mb-4 rounded-sm border border-[#5A1E24]/30 bg-[#F3E5E2] px-4 py-2.5 text-xs text-[#5A1E24]">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Fields */}
            <div className="space-y-5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Design ID *
                  </label>
                  <input
                    type="text"
                    required
                    disabled={editingId !== 'NEW'}
                    value={form.id}
                    onChange={(e) => setForm((f) => ({ ...f, id: e.target.value.toUpperCase() }))}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs font-semibold uppercase disabled:opacity-60"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Design Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      const nextName = e.target.value;
                      setForm((f) => ({
                        ...f,
                        name: nextName,
                        slug: editingId === 'NEW' ? slugify(nextName) : f.slug,
                      }));
                    }}
                    placeholder="e.g. The Royal Ganesh Patrika"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Collection
                  </label>
                  <select
                    value={form.collectionSlug}
                    onChange={(e) => {
                      const col = collections.find((c) => c.slug === e.target.value);
                      setForm((f) => ({
                        ...f,
                        collectionSlug: e.target.value,
                        categoryLabel: col?.name || f.categoryLabel,
                      }));
                    }}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  >
                    {collections.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Card Format
                  </label>
                  <select
                    value={form.cardFormat}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, cardFormat: e.target.value as CardFormat }))
                    }
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  >
                    {CARD_FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Availability
                  </label>
                  <select
                    value={form.productAvailability}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        productAvailability: e.target.value as ProductAvailability,
                      }))
                    }
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  >
                    <option value="Printed & Digital">Printed &amp; Digital</option>
                    <option value="Printed">Printed Only</option>
                    <option value="Digital">Digital Only</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    3D Geometry Mode
                  </label>
                  <select
                    value={form.presentation3D}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        presentation3D: e.target.value as Presentation3DMode,
                      }))
                    }
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  >
                    {PRESENTATION_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    3D Motif Artwork
                  </label>
                  <select
                    value={form.surface.motif}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        surface: { ...f.surface, motif: e.target.value as MotifStyle },
                      }))
                    }
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  >
                    {MOTIF_STYLES.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Style
                  </label>
                  <select
                    value={form.designStyle}
                    onChange={(e) => {
                      const val = e.target.value as DesignStyle;
                      setForm((f) => ({
                        ...f,
                        designStyle: val,
                        traditionalOrModern:
                          val === 'Traditional' || val === 'Heritage'
                            ? 'Traditional'
                            : 'Modern',
                      }));
                    }}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  >
                    <option value="Traditional">Traditional</option>
                    <option value="Heritage">Heritage</option>
                    <option value="Editorial">Editorial</option>
                    <option value="Botanical">Botanical</option>
                    <option value="Modern">Modern</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <AssetPickerInput
                  label="Main Card Photo"
                  value={form.mainImage}
                  onChange={(val) =>
                    setForm((f) => ({ ...f, mainImage: val, frontArtworkImage: val }))
                  }
                />
                <AssetPickerInput
                  label="Envelope / Secondary Photo"
                  value={form.envelopeImage}
                  onChange={(val) => setForm((f) => ({ ...f, envelopeImage: val }))}
                />
              </div>

              {/* 3D Surface Colors & Sample Text */}
              <div className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-4 space-y-4">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  3D Card Surface Colours &amp; Sample Typography
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { key: 'paperHex' as const, label: 'Paper' },
                    { key: 'foilHex' as const, label: 'Foil' },
                    { key: 'envelopeHex' as const, label: 'Envelope' },
                    { key: 'waxSealHex' as const, label: 'Wax Seal' },
                  ].map((c) => (
                    <div key={c.key}>
                      <label className="mb-1 block text-[10px] text-[#6B6258]">{c.label}</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={form.surface[c.key]}
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              surface: { ...f.surface, [c.key]: e.target.value },
                            }))
                          }
                          className="h-8 w-10 cursor-pointer rounded-sm border border-[#E4DACB]"
                        />
                        <span className="font-mono text-[10px] text-[#6B6258]">
                          {form.surface[c.key]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-[10px] text-[#6B6258]">
                      Card Top Blessing
                    </label>
                    <input
                      type="text"
                      value={form.surface.frontEyebrow}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          surface: { ...f.surface, frontEyebrow: e.target.value },
                        }))
                      }
                      className="w-full rounded-sm border border-[#E4DACB] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] text-[#6B6258]">
                      Couple Headline
                    </label>
                    <input
                      type="text"
                      value={form.surface.frontHeadline}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          surface: { ...f.surface, frontHeadline: e.target.value },
                        }))
                      }
                      className="w-full rounded-sm border border-[#E4DACB] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] text-[#6B6258]">
                      Wax Seal Initials / ॐ
                    </label>
                    <input
                      type="text"
                      value={form.surface.waxMonogram}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          surface: { ...f.surface, waxMonogram: e.target.value },
                        }))
                      }
                      className="w-full rounded-sm border border-[#E4DACB] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Paper Type
                  </label>
                  <input
                    type="text"
                    value={form.paperType}
                    onChange={(e) => setForm((f) => ({ ...f, paperType: e.target.value }))}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Finishes (comma separated)
                  </label>
                  <input
                    type="text"
                    value={finishesText}
                    onChange={(e) => setFinishesText(e.target.value)}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#24201B]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                    className="accent-[#5A1E24]"
                  />
                  Featured on Homepage
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#24201B]">
                  <input
                    type="checkbox"
                    checked={Boolean(form.hasIndianIdol)}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, hasIndianIdol: e.target.checked }))
                    }
                    className="accent-[#5A1E24]"
                  />
                  Indian Idol Edition
                </label>

                {form.hasIndianIdol && (
                  <input
                    type="text"
                    value={form.idolMotifLabel || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, idolMotifLabel: e.target.value }))
                    }
                    placeholder="Idol badge label (e.g. Sri Ganesha Idol)"
                    className="flex-1 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-1.5 text-xs"
                  />
                )}
              </div>
            </div>

            {/* Live 3D Card Preview */}
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live 3D Card Preview
                </span>
                <span className="text-[10px] text-[#6B6258]">{form.presentation3D}</span>
              </div>
              <Invitation3DStage design={form} compact />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-[#E4DACB] pt-4">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-sm border border-[#E4DACB] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#6B6258] uppercase hover:text-[#24201B]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-sm bg-[#24201B] px-6 py-2.5 text-xs font-semibold tracking-[0.15em] text-[#FAF7F2] uppercase hover:bg-[#5A1E24]"
            >
              {editingId === 'NEW' ? 'Add Card Design' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      {/* Design List Table / Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((d) => (
          <div
            key={d.id}
            className="flex flex-col justify-between overflow-hidden rounded-sm border border-[#E4DACB] bg-white shadow-2xs transition hover:border-[#B8924C]"
          >
            <div className="flex gap-4 p-4">
              <img
                src={d.mainImage}
                alt={d.name}
                className="h-24 w-20 shrink-0 rounded-sm border border-[#E4DACB] object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                  <span>{d.id}</span>
                  <span>·</span>
                  <span>{d.cardFormat}</span>
                  {d.hasIndianIdol && (
                    <span className="rounded-full bg-[#3D1216] px-2 py-0.5 text-[8.5px] text-[#EFE3C8]">
                      Idol
                    </span>
                  )}
                </div>
                <h3 className="mt-1 truncate font-editorial text-xl text-[#24201B]">
                  {d.name}
                </h3>
                <p className="text-[11px] text-[#6B6258]">{d.categoryLabel}</p>
                <p className="mt-1 text-[10px] text-[#8B6832]">{d.productAvailability}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E4DACB] bg-[#FAF7F2] px-4 py-2.5">
              <Link
                to={`/design/${d.slug}`}
                className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-[#6B6258] uppercase hover:text-[#24201B]"
              >
                Inspect 3D
                <ExternalLink className="h-3 w-3" />
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(d)}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#E4DACB] bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase hover:border-[#B8924C]"
                >
                  <Edit3 className="h-3 w-3 text-[#8B6832]" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(d)}
                  disabled={designs.length <= 1}
                  title="Delete card design"
                  className="rounded-sm border border-[#E4DACB] bg-white p-1.5 text-[#6B6258] hover:border-[#5A1E24] hover:text-[#5A1E24] disabled:opacity-40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
