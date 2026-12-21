import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit3,
  ExternalLink,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StationeryCollection } from '../../types';
import { AssetPickerInput } from './AssetPickerInput';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const EMPTY_COLLECTION = (count: number): StationeryCollection => ({
  slug: '',
  name: '',
  subtitle: '',
  eyebrow: `COLLECTION ${String(count + 1).padStart(2, '0')} · BESPOKE SUITE`,
  description: '',
  coverImage: '/assets/collections/hindu-ganesha-ivory.webp',
  secondaryImage: '/assets/collections/traditional-radha-krishna.webp',
  themeBg: '#FAF7F2',
  themeText: '#24201B',
  themeAccent: '#8B6832',
  layoutVariant: 'warm-ivory',
  featuredFormats: ['Folded', 'Multi-Insert Suite'],
});

export const AdminCollectionsTab: React.FC = () => {
  const { collections, designs, addCollection, updateCollection, deleteCollection } =
    useStore();
  const [query, setQuery] = useState('');
  const [editingSlug, setEditingSlug] = useState<string | 'NEW' | null>(null);
  const [form, setForm] = useState<StationeryCollection>(() =>
    EMPTY_COLLECTION(collections.length)
  );
  const [formatsText, setFormatsText] = useState('Folded, Multi-Insert Suite');
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return collections;
    return collections.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q)
    );
  }, [collections, query]);

  const openCreate = () => {
    const blank = EMPTY_COLLECTION(collections.length);
    setForm(blank);
    setFormatsText(blank.featuredFormats.join(', '));
    setFormError('');
    setEditingSlug('NEW');
  };

  const openEdit = (col: StationeryCollection) => {
    setForm({ ...col });
    setFormatsText(col.featuredFormats.join(', '));
    setFormError('');
    setEditingSlug(col.slug);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const finalName = form.name.trim();
    const finalSlug = slugify(form.slug || finalName);
    if (!finalName || !finalSlug) {
      setFormError('Collection Name and URL Slug are required.');
      return;
    }

    const parsedFormats = formatsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: StationeryCollection = {
      ...form,
      name: finalName,
      slug: finalSlug,
      featuredFormats: parsedFormats.length > 0 ? parsedFormats : ['Folded'],
    };

    if (editingSlug === 'NEW') {
      if (collections.some((c) => c.slug === finalSlug)) {
        setFormError(`A collection with slug "${finalSlug}" already exists.`);
        return;
      }
      addCollection(payload);
    } else if (editingSlug) {
      updateCollection(editingSlug, payload);
    }
    setEditingSlug(null);
  };

  const handleDelete = (col: StationeryCollection) => {
    if (collections.length <= 1) return;
    if (window.confirm(`Delete collection "${col.name}"? Designs in this collection will remain in the catalogue.`)) {
      deleteCollection(col.slug);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#E4DACB] bg-white p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
            STATIONERY WORLDS ({collections.length})
          </p>
          <h2 className="mt-0.5 font-editorial text-3xl text-[#24201B]">
            Manage Collections
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B6258]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search collections..."
              className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] py-2 pr-3 pl-8 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#24201B] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
          >
            <Plus className="h-3.5 w-3.5 text-[#D6B77B]" />
            Add Collection
          </button>
        </div>
      </div>

      {/* Add / Edit Drawer Panel */}
      {editingSlug !== null && (
        <form
          onSubmit={handleSave}
          className="rounded-sm border border-[#B8924C] bg-white p-6 shadow-lg"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[#E4DACB] pb-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                {editingSlug === 'NEW' ? 'NEW COLLECTION' : `EDITING · ${editingSlug}`}
              </p>
              <h3 className="font-editorial text-2xl text-[#24201B]">
                {editingSlug === 'NEW' ? 'Create Wedding Collection' : form.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setEditingSlug(null)}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Collection Name *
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
                    slug: editingSlug === 'NEW' ? slugify(nextName) : f.slug,
                  }));
                }}
                placeholder="e.g. Royal Marwari Patrika"
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                URL Slug *
              </label>
              <input
                type="text"
                required
                disabled={editingSlug !== 'NEW'}
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) }))}
                placeholder="royal-marwari-patrika"
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] disabled:opacity-60 focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Eyebrow Tag
              </label>
              <input
                type="text"
                value={form.eyebrow}
                onChange={(e) => setForm((f) => ({ ...f, eyebrow: e.target.value }))}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Subtitle
              </label>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
                placeholder="Gold-foil Ganesha motifs, handloom silk & temple arches"
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Featured Formats (comma separated)
              </label>
              <input
                type="text"
                value={formatsText}
                onChange={(e) => setFormatsText(e.target.value)}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Editorial Description
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <AssetPickerInput
                label="Cover Image"
                value={form.coverImage}
                onChange={(val) => setForm((f) => ({ ...f, coverImage: val }))}
              />
              <AssetPickerInput
                label="Secondary Image"
                value={form.secondaryImage}
                onChange={(val) => setForm((f) => ({ ...f, secondaryImage: val }))}
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Banner Background Hex
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={form.themeBg}
                  onChange={(e) => setForm((f) => ({ ...f, themeBg: e.target.value }))}
                  className="h-9 w-12 cursor-pointer rounded-sm border border-[#E4DACB]"
                />
                <input
                  type="text"
                  value={form.themeBg}
                  onChange={(e) => setForm((f) => ({ ...f, themeBg: e.target.value }))}
                  className="flex-1 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Text Hex
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={form.themeText}
                  onChange={(e) => setForm((f) => ({ ...f, themeText: e.target.value }))}
                  className="h-9 w-12 cursor-pointer rounded-sm border border-[#E4DACB]"
                />
                <input
                  type="text"
                  value={form.themeText}
                  onChange={(e) => setForm((f) => ({ ...f, themeText: e.target.value }))}
                  className="flex-1 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                Accent / Foil Hex
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={form.themeAccent}
                  onChange={(e) => setForm((f) => ({ ...f, themeAccent: e.target.value }))}
                  className="h-9 w-12 cursor-pointer rounded-sm border border-[#E4DACB]"
                />
                <input
                  type="text"
                  value={form.themeAccent}
                  onChange={(e) => setForm((f) => ({ ...f, themeAccent: e.target.value }))}
                  className="flex-1 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-[#E4DACB] pt-4">
            <button
              type="button"
              onClick={() => setEditingSlug(null)}
              className="rounded-sm border border-[#E4DACB] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#6B6258] uppercase hover:text-[#24201B]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-sm bg-[#24201B] px-6 py-2.5 text-xs font-semibold tracking-[0.15em] text-[#FAF7F2] uppercase hover:bg-[#5A1E24]"
            >
              {editingSlug === 'NEW' ? 'Save New Collection' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      {/* Collections Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((col) => {
          const cardCount = designs.filter((d) => d.collectionSlug === col.slug).length;
          return (
            <div
              key={col.slug}
              className="flex flex-col justify-between overflow-hidden rounded-sm border border-[#E4DACB] bg-white shadow-2xs transition hover:border-[#B8924C]"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F2ECE1]">
                  <img
                    src={col.coverImage}
                    alt={col.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/92 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#24201B] uppercase">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: col.themeBg }}
                    />
                    {cardCount} {cardCount === 1 ? 'card' : 'cards'}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                    {col.eyebrow}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl text-[#24201B]">
                    {col.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#6B6258]">{col.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E4DACB] bg-[#FAF7F2] px-4 py-2.5">
                <Link
                  to={`/collections/${col.slug}`}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-[#6B6258] uppercase hover:text-[#24201B]"
                >
                  View
                  <ExternalLink className="h-3 w-3" />
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(col)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#E4DACB] bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase hover:border-[#B8924C]"
                  >
                    <Edit3 className="h-3 w-3 text-[#8B6832]" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(col)}
                    disabled={collections.length <= 1}
                    title="Delete collection"
                    className="rounded-sm border border-[#E4DACB] bg-white p-1.5 text-[#6B6258] hover:border-[#5A1E24] hover:text-[#5A1E24] disabled:opacity-40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
