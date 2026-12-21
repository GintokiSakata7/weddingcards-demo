import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Edit3,
  MessageCircle,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { LookbookItem } from '../../types';
import { AssetPickerInput } from './AssetPickerInput';
import { buildWhatsappRedirectUrl, isWhatsappConfigured } from '../../services/whatsapp';

export const AdminLookbookTab: React.FC = () => {
  const { lookbook, designs, addLookbookItem, updateLookbookItem, deleteLookbookItem } =
    useStore();
  const [editingId, setEditingId] = useState<string | 'NEW' | null>(null);
  const [form, setForm] = useState<LookbookItem>({
    id: '',
    title: '',
    category: 'Indian Idol Editions',
    caption: '',
    paperNote: '600 GSM Cotton · Gold Foil',
    image: '/assets/collections/hindu-ganesha-ivory.webp',
    aspect: 'wide',
    relatedDesignSlug: designs[0]?.slug,
  });

  const openCreate = () => {
    setForm({
      id: `lb-${Date.now().toString().slice(-5)}`,
      title: '',
      category: 'Indian Idol Editions',
      caption: '',
      paperNote: '600 GSM Cotton · Gold Foil',
      image: '/assets/collections/hindu-ganesha-ivory.webp',
      aspect: 'wide',
      relatedDesignSlug: designs[0]?.slug,
    });
    setEditingId('NEW');
  };

  const openEdit = (item: LookbookItem) => {
    setForm({ ...item });
    setEditingId(item.id);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingId === 'NEW') {
      addLookbookItem(form);
    } else if (editingId) {
      updateLookbookItem(editingId, form);
    }
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#E4DACB] bg-white p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
            CURATED PHOTOGRAPHY ({lookbook.length})
          </p>
          <h2 className="mt-0.5 font-editorial text-3xl text-[#24201B]">
            Lookbook Archive
          </h2>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-sm bg-[#24201B] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase hover:bg-[#5A1E24]"
        >
          <Plus className="h-3.5 w-3.5 text-[#D6B77B]" />
          Add Lookbook Frame
        </button>
      </div>

      {editingId !== null && (
        <form
          onSubmit={handleSave}
          className="rounded-sm border border-[#B8924C] bg-white p-6 shadow-lg"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#E4DACB] pb-3">
            <h3 className="font-editorial text-2xl text-[#24201B]">
              {editingId === 'NEW' ? 'Add Lookbook Photograph' : `Edit · ${form.title}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DACB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                Category
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                Related Design
              </label>
              <select
                value={form.relatedDesignSlug || ''}
                onChange={(e) =>
                  setForm((f) => ({ ...f, relatedDesignSlug: e.target.value || undefined }))
                }
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
              >
                <option value="">None</option>
                {designs.map((d) => (
                  <option key={d.id} value={d.slug}>
                    {d.id} — {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                Caption
              </label>
              <input
                type="text"
                value={form.caption}
                onChange={(e) => setForm((f) => ({ ...f, caption: e.target.value }))}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                Paper &amp; Finish Note
              </label>
              <input
                type="text"
                value={form.paperNote}
                onChange={(e) => setForm((f) => ({ ...f, paperNote: e.target.value }))}
                className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <AssetPickerInput
                label="Photograph"
                value={form.image}
                onChange={(val) => setForm((f) => ({ ...f, image: val }))}
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-3 border-t border-[#E4DACB] pt-4">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-sm border border-[#E4DACB] px-5 py-2 text-xs uppercase text-[#6B6258]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-sm bg-[#24201B] px-6 py-2 text-xs font-semibold uppercase text-[#FAF7F2] hover:bg-[#5A1E24]"
            >
              Save Frame
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lookbook.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-sm border border-[#E4DACB] bg-white"
          >
            <div>
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-4">
                <p className="text-[9.5px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-editorial text-xl text-[#24201B]">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#6B6258]">{item.caption}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-[#E4DACB] bg-[#FAF7F2] px-4 py-2.5">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1 rounded-sm border border-[#E4DACB] bg-white px-2.5 py-1 text-[10px] font-semibold uppercase text-[#24201B]"
              >
                <Edit3 className="h-3 w-3 text-[#8B6832]" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  if (lookbook.length > 1 && window.confirm(`Delete "${item.title}"?`)) {
                    deleteLookbookItem(item.id);
                  }
                }}
                disabled={lookbook.length <= 1}
                className="rounded-sm border border-[#E4DACB] bg-white p-1.5 text-[#6B6258] hover:text-[#5A1E24] disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminHomepageTab: React.FC = () => {
  const { heroContent, updateHeroContent, faqs, updateFaqs } = useStore();
  const [savedToast, setSavedToast] = useState(false);

  const flashSaved = () => {
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-sm border border-[#E4DACB] bg-white p-6">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DACB] pb-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
              HERO EDITORIAL COPY
            </p>
            <h2 className="mt-0.5 font-editorial text-3xl text-[#24201B]">
              Homepage Hero &amp; FAQs
            </h2>
          </div>
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Saved live
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
              Hero Eyebrow
            </label>
            <input
              type="text"
              value={heroContent.eyebrow}
              onChange={(e) => {
                updateHeroContent({ eyebrow: e.target.value });
                flashSaved();
              }}
              className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
              Hero Heading
            </label>
            <input
              type="text"
              value={heroContent.heading}
              onChange={(e) => {
                updateHeroContent({ heading: e.target.value });
                flashSaved();
              }}
              className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
              Hero Subheading
            </label>
            <textarea
              rows={2}
              value={heroContent.subheading}
              onChange={(e) => {
                updateHeroContent({ subheading: e.target.value });
                flashSaved();
              }}
              className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
              Primary CTA Label
            </label>
            <input
              type="text"
              value={heroContent.primaryCta}
              onChange={(e) => {
                updateHeroContent({ primaryCta: e.target.value });
                flashSaved();
              }}
              className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
              Secondary CTA Label
            </label>
            <input
              type="text"
              value={heroContent.secondaryCta}
              onChange={(e) => {
                updateHeroContent({ secondaryCta: e.target.value });
                flashSaved();
              }}
              className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
        </div>
      </div>

      {/* FAQs Editor */}
      <div className="rounded-sm border border-[#E4DACB] bg-white p-6">
        <div className="mb-5 flex items-center justify-between border-b border-[#E4DACB] pb-4">
          <h3 className="font-editorial text-2xl text-[#24201B]">
            Studio FAQs ({faqs.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              updateFaqs([...faqs, { q: 'New Atelier Question', a: 'Answer details...' }])
            }
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#24201B] px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase"
          >
            <Plus className="h-3.5 w-3.5 text-[#D6B77B]" />
            Add FAQ
          </button>
        </div>

        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  value={item.q}
                  onChange={(e) => {
                    const next = faqs.map((f, i) =>
                      i === idx ? { ...f, q: e.target.value } : f
                    );
                    updateFaqs(next);
                  }}
                  className="flex-1 rounded-sm border border-[#E4DACB] bg-white px-3 py-2 text-xs font-medium"
                />
                <button
                  type="button"
                  onClick={() => updateFaqs(faqs.filter((_, i) => i !== idx))}
                  className="rounded-sm border border-[#E4DACB] bg-white p-2 text-[#6B6258] hover:text-[#5A1E24]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={item.a}
                onChange={(e) => {
                  const next = faqs.map((f, i) =>
                    i === idx ? { ...f, a: e.target.value } : f
                  );
                  updateFaqs(next);
                }}
                className="w-full rounded-sm border border-[#E4DACB] bg-white px-3 py-2 text-xs text-[#6B6258]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AdminBrandSettingsTab: React.FC = () => {
  const { brandConfig, updateBrandConfig } = useStore();
  const configured = isWhatsappConfigured(brandConfig.whatsappNumber);

  return (
    <div className="rounded-sm border border-[#E4DACB] bg-white p-6">
      <div className="mb-5 border-b border-[#E4DACB] pb-4">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
          CENTRAL BRAND &amp; WHATSAPP ROUTING
        </p>
        <h2 className="mt-0.5 font-editorial text-3xl text-[#24201B]">
          Studio Identity &amp; WhatsApp Settings
        </h2>
      </div>

      <div
        className={`mb-6 rounded-sm border p-4 text-xs ${
          configured
            ? 'border-emerald-700/30 bg-emerald-50 text-emerald-950'
            : 'border-[#B8924C]/50 bg-[#EFE3C8]/50 text-[#24201B]'
        }`}
      >
        <p className="font-semibold uppercase tracking-[0.12em]">
          {configured
            ? `Live WhatsApp Redirect Active (+${brandConfig.whatsappNumber.replace(/[^\d]/g, '')})`
            : 'WhatsApp Business Number Not Configured'}
        </p>
        <p className="mt-1 opacity-80">
          Enter your international digits-only number below (for example <code>9198XXXXXXXX</code>) to direct all storefront WhatsApp enquiries straight to your studio chat.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Studio Brand Name
          </label>
          <input
            type="text"
            value={brandConfig.brandName}
            onChange={(e) => updateBrandConfig({ brandName: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Navbar Wordmark (Logo Text)
          </label>
          <input
            type="text"
            value={brandConfig.logoText}
            onChange={(e) => updateBrandConfig({ logoText: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            WhatsApp Number (Digits Only)
          </label>
          <input
            type="text"
            value={brandConfig.whatsappNumber}
            onChange={(e) => updateBrandConfig({ whatsappNumber: e.target.value })}
            placeholder="e.g. 9198XXXXXXXX"
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 font-mono text-xs"
          />
        </div>

        <div>
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Studio Email
          </label>
          <input
            type="email"
            value={brandConfig.email}
            onChange={(e) => updateBrandConfig({ email: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Tagline
          </label>
          <input
            type="text"
            value={brandConfig.tagline}
            onChange={(e) => updateBrandConfig({ tagline: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Studio Address
          </label>
          <input
            type="text"
            value={brandConfig.address}
            onChange={(e) => updateBrandConfig({ address: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Atelier Hours
          </label>
          <input
            type="text"
            value={brandConfig.atelierHours}
            onChange={(e) => updateBrandConfig({ atelierHours: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="mb-1 block text-[10px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
            Instagram Handle
          </label>
          <input
            type="text"
            value={brandConfig.instagramHandle}
            onChange={(e) => updateBrandConfig({ instagramHandle: e.target.value })}
            className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>
      </div>
    </div>
  );
};

export const AdminEnquiriesTab: React.FC = () => {
  const { demoRecords, deleteDemoEnquiry, clearDemoEnquiries, brandConfig } = useStore();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(msg);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#E4DACB] bg-white p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
            LOCAL BROWSER LOG ({demoRecords.length})
          </p>
          <h2 className="mt-0.5 font-editorial text-3xl text-[#24201B]">
            Demo Enquiry Records
          </h2>
        </div>

        {demoRecords.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Clear all local demo enquiry records?')) {
                clearDemoEnquiries();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#5A1E24]/30 px-4 py-2 text-[10.5px] font-semibold tracking-[0.14em] text-[#5A1E24] uppercase hover:bg-[#F3E5E2]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear All
          </button>
        )}
      </div>

      {demoRecords.length === 0 ? (
        <div className="rounded-sm border border-[#E4DACB] bg-white p-12 text-center">
          <p className="font-editorial text-2xl text-[#24201B]">No enquiry records yet</p>
          <p className="mt-1 text-xs text-[#6B6258]">
            Submit an enquiry through the /enquire flow to inspect generated WhatsApp briefs here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {demoRecords.map((rec) => {
            const url = buildWhatsappRedirectUrl(rec.messagePreview, brandConfig.whatsappNumber);
            return (
              <div
                key={rec.id}
                className="rounded-sm border border-[#E4DACB] bg-white p-5 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E4DACB] pb-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                      {rec.id} · {rec.createdAt}
                    </p>
                    <h3 className="mt-0.5 font-editorial text-2xl text-[#24201B]">
                      {rec.designName} ({rec.designId})
                    </h3>
                    <p className="text-xs text-[#6B6258]">
                      {rec.coupleNames} · {rec.quantityDisplay} · Client: {rec.customerName}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(rec.id, rec.messagePreview)}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#E4DACB] px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase"
                    >
                      <Copy className="h-3 w-3 text-[#8B6832]" />
                      {copiedId === rec.id ? 'Copied' : 'Copy'}
                    </button>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm bg-[#24201B] px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#FAF7F2] uppercase"
                    >
                      <MessageCircle className="h-3 w-3 text-[#D6B77B]" />
                      Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteDemoEnquiry(rec.id)}
                      className="rounded-sm border border-[#E4DACB] p-1.5 text-[#6B6258] hover:text-[#5A1E24]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <pre className="mt-3 max-h-40 overflow-y-auto whitespace-pre-wrap rounded-sm bg-[#FAF7F2] p-3 font-mono text-[10.5px] leading-relaxed text-[#24201B]">
                  {rec.messagePreview}
                </pre>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
