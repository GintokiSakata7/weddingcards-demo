import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  buildInvitationWhatsappMessage,
  buildWaMeUrl,
  buildWhatsappRedirectUrl,
  isWhatsappConfigured,
  resolveQuantitySummary,
} from '../../services/whatsapp';
import { EnquiryDraft } from '../../types';

const QUANTITY_PRESETS = ['50', '100', '150', '200', '300', '500', 'Custom'];

const FINISH_OPTIONS = [
  'Standard premium printing',
  'Gold foil',
  'Silver foil',
  'Embossing',
  'Letterpress',
  'Wax seal',
  'Premium envelope',
  'Custom finish',
];

const EVENT_CHIPS = [
  'Haldi',
  'Mehendi',
  'Sangeet',
  'Wedding',
  'Reception',
  'Nikah',
  'Walima',
  'Muhurtham',
];

export const EnquiryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    collections,
    designs,
    brandConfig,
    enquiryDraft,
    updateEnquiryDraft,
    selectDesignForEnquiry,
    demoRecords,
    recordDemoEnquiry,
  } = useStore();

  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<{
    configured: boolean;
    waUrl: string | null;
  } | null>(null);

  useEffect(() => {
    const slug = searchParams.get('design');
    const isCustom = searchParams.get('custom') === 'true';
    if (slug) {
      const found = designs.find((d) => d.slug === slug);
      if (found) selectDesignForEnquiry(found);
    } else if (isCustom) {
      updateEnquiryDraft({
        productType: 'Custom Bespoke Creation',
        invitationFormat: 'Custom-designed invitations',
      });
    }
  }, [searchParams, designs]);

  const selectedDesign = useMemo(
    () => designs.find((d) => d.id === enquiryDraft.selectedDesignId) || designs[0],
    [designs, enquiryDraft.selectedDesignId]
  );

  const whatsappMessage = useMemo(
    () =>
      buildInvitationWhatsappMessage({
        draft: enquiryDraft,
        design: selectedDesign,
        brandName: brandConfig.brandName,
      }),
    [enquiryDraft, selectedDesign, brandConfig.brandName]
  );

  const waConfigured = isWhatsappConfigured(brandConfig.whatsappNumber);

  const toggleFinish = (finish: string) => {
    const exists = enquiryDraft.finishes.includes(finish);
    updateEnquiryDraft({
      finishes: exists
        ? enquiryDraft.finishes.filter((f) => f !== finish)
        : [...enquiryDraft.finishes, finish],
    });
  };

  const toggleEvent = (ev: string) => {
    const exists = enquiryDraft.events.includes(ev);
    updateEnquiryDraft({
      events: exists
        ? enquiryDraft.events.filter((e) => e !== ev)
        : [...enquiryDraft.events, ev],
    });
  };

  const validateStep = (targetStep: number): boolean => {
    const errs: string[] = [];
    if (targetStep === 2) {
      if (enquiryDraft.quantity === 'Custom' && !enquiryDraft.customQuantity.trim()) {
        errs.push('Please enter your custom invitation quantity.');
      }
    }
    setErrors(errs);
    return errs.length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleSendWhatsapp = () => {
    setErrors([]);
    const configuredUrl = buildWaMeUrl(whatsappMessage, brandConfig.whatsappNumber);
    const redirectUrl = buildWhatsappRedirectUrl(whatsappMessage, brandConfig.whatsappNumber);

    recordDemoEnquiry({
      id: `DEMO-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString(),
      designId: selectedDesign.id,
      designName: selectedDesign.name,
      invitationType: enquiryDraft.productType,
      quantityDisplay: resolveQuantitySummary(enquiryDraft),
      coupleNames:
        enquiryDraft.brideName || enquiryDraft.groomName
          ? `${enquiryDraft.brideName || 'Bride'} & ${enquiryDraft.groomName || 'Groom'}`
          : 'Couple details to be shared',
      customerName: enquiryDraft.customerName || 'Guest Enquiry',
      whatsappUrlGenerated: Boolean(configuredUrl),
      messagePreview: whatsappMessage,
      isLocalDemoRecord: true,
    });

    setSubmittedNotice({ configured: Boolean(configuredUrl), waUrl: redirectUrl });

    // Redirect to WhatsApp with the full pre-filled message
    const opened = window.open(redirectUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = redirectUrl;
    }
  };

  const stepLabels = [
    '1. Select Invitation',
    '2. Card Requirements',
    '3. Wedding Details',
    '4. Contact Details',
    '5. Review & Send',
  ];

  const isDigitalOnly =
    enquiryDraft.productType === 'Digital Wedding Invitation' ||
    enquiryDraft.invitationFormat === 'Digital wedding cards' ||
    enquiryDraft.invitationFormat === 'Animated/video invitations';

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-20">
      <section className="border-b border-[#E4DACB] bg-[#F2ECE1] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10">
          <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#8B6832] uppercase">
            MAISON VÉRAN · BESPOKE CONSULTATION
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-light text-[#24201B] sm:text-5xl">
            Design Your Wedding Invitation Enquiry
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#6B6258] sm:text-sm">
            Configure your preferred suite, format, finishes, and celebration details. We compose a structured brief ready to send straight to our atelier on WhatsApp.
          </p>

          {/* Stepper */}
          <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
            {stepLabels.map((label, idx) => {
              const sNum = idx + 1;
              const active = step === sNum;
              const done = step > sNum;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setErrors([]);
                    setStep(sNum);
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[10.5px] font-medium tracking-[0.13em] uppercase transition ${
                    active
                      ? 'border-[#24201B] bg-[#24201B] text-[#FAF7F2]'
                      : done
                        ? 'border-[#B8924C] bg-[#EFE3C8] text-[#24201B]'
                        : 'border-[#E4DACB] bg-white text-[#6B6258]'
                  }`}
                >
                  {done && <Check className="h-3 w-3 text-[#8B6832]" />}
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 grid max-w-[1200px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Main Consultation Form */}
        <div className="rounded-sm border border-[#E4DACB] bg-white p-6 shadow-md sm:p-8 lg:col-span-8">
          {errors.length > 0 && (
            <div className="mb-6 rounded-sm border border-[#5A1E24]/30 bg-[#F3E5E2] p-4 text-xs text-[#5A1E24]">
              {errors.map((err) => (
                <p key={err} className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {err}
                </p>
              ))}
            </div>
          )}

          {/* STEP 1 — SELECT YOUR INVITATION */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-editorial text-3xl text-[#24201B]">
                  Step 1 · Select Your Invitation
                </h2>
                <p className="mt-1 text-xs text-[#6B6258]">
                  Choose a base design from our collection or select a custom bespoke commission.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                    Selected Design
                  </label>
                  <select
                    value={enquiryDraft.selectedDesignId}
                    onChange={(e) => {
                      const d = designs.find((item) => item.id === e.target.value);
                      if (d) selectDesignForEnquiry(d);
                    }}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-3 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  >
                    {designs.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.id} — {d.name} ({d.cardFormat})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                    Collection Inspiration
                  </label>
                  <select
                    value={enquiryDraft.selectedCollectionSlug}
                    onChange={(e) => {
                      const col = collections.find((c) => c.slug === e.target.value);
                      updateEnquiryDraft({
                        selectedCollectionSlug: e.target.value,
                        culturalStyle: col?.name || enquiryDraft.culturalStyle,
                      });
                    }}
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-3 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  >
                    {collections.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                  Product Category (Physical vs Digital)
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {(
                    [
                      'Printed Wedding Invitation',
                      'Digital Wedding Invitation',
                      'Printed + Digital Suite',
                      'Custom Bespoke Creation',
                    ] as EnquiryDraft['productType'][]
                  ).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updateEnquiryDraft({ productType: opt })}
                      className={`rounded-sm border p-3.5 text-left text-xs font-medium transition ${
                        enquiryDraft.productType === opt
                          ? 'border-[#5A1E24] bg-[#F3E5E2]/60 text-[#24201B]'
                          : 'border-[#E4DACB] bg-[#FAF7F2] text-[#6B6258] hover:border-[#B8924C]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — CARD REQUIREMENTS */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-editorial text-3xl text-[#24201B]">
                  Step 2 · Card Format, Quantity &amp; Finishes
                </h2>
                <p className="mt-1 text-xs text-[#6B6258]">
                  Specify how your invitation will be crafted and presented to your guests.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                  Invitation Format
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(
                    [
                      'Printed wedding cards',
                      'Digital wedding cards',
                      'Animated/video invitations',
                      'Premium invitation boxes',
                      'Custom-designed invitations',
                    ] as EnquiryDraft['invitationFormat'][]
                  ).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => updateEnquiryDraft({ invitationFormat: fmt })}
                      className={`rounded-sm border px-4 py-3 text-left text-xs transition ${
                        enquiryDraft.invitationFormat === fmt
                          ? 'border-[#24201B] bg-[#24201B] text-[#FAF7F2]'
                          : 'border-[#E4DACB] bg-[#FAF7F2] text-[#24201B] hover:border-[#B8924C]'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                  Preferred Viewing / Presentation Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      '2D design',
                      '3D / interactive digital experience',
                      '3D + 2D',
                      'Not sure — advise me',
                    ] as EnquiryDraft['preferredPresentation'][]
                  ).map((pres) => (
                    <button
                      key={pres}
                      type="button"
                      onClick={() => updateEnquiryDraft({ preferredPresentation: pres })}
                      className={`rounded-full border px-4 py-2 text-xs transition ${
                        enquiryDraft.preferredPresentation === pres
                          ? 'border-[#5A1E24] bg-[#5A1E24] text-[#FAF7F2]'
                          : 'border-[#E4DACB] bg-[#FAF7F2] text-[#6B6258] hover:border-[#B8924C]'
                      }`}
                    >
                      {pres}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                  {isDigitalOnly ? 'Digital Versions / Event Variants' : 'Printed Card Quantity'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUANTITY_PRESETS.map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => updateEnquiryDraft({ quantity: qty })}
                      className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                        enquiryDraft.quantity === qty
                          ? 'border-[#24201B] bg-[#24201B] text-[#FAF7F2]'
                          : 'border-[#E4DACB] bg-[#FAF7F2] text-[#24201B] hover:border-[#B8924C]'
                      }`}
                    >
                      {qty === 'Custom' ? 'Custom Quantity' : isDigitalOnly ? `${qty} guests / variants` : `${qty} cards`}
                    </button>
                  ))}
                </div>

                {enquiryDraft.quantity === 'Custom' && (
                  <input
                    type="number"
                    min={1}
                    value={enquiryDraft.customQuantity}
                    onChange={(e) => updateEnquiryDraft({ customQuantity: e.target.value })}
                    placeholder="Enter exact quantity (e.g. 250)"
                    className="mt-3 w-full max-w-xs rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                )}

                {isDigitalOnly && (
                  <input
                    type="text"
                    value={enquiryDraft.digitalScopeNote}
                    onChange={(e) => updateEnquiryDraft({ digitalScopeNote: e.target.value })}
                    placeholder="Specify digital scope (e.g., 1 interactive suite + 3 language versions)"
                    className="mt-3 w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                )}
              </div>

              <div>
                <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.15em] text-[#8B6832] uppercase">
                  Finishing Preferences (Select Multiple)
                </label>
                <div className="flex flex-wrap gap-2">
                  {FINISH_OPTIONS.map((fin) => {
                    const active = enquiryDraft.finishes.includes(fin);
                    return (
                      <button
                        key={fin}
                        type="button"
                        onClick={() => toggleFinish(fin)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs transition ${
                          active
                            ? 'border-[#B8924C] bg-[#EFE3C8] font-medium text-[#24201B]'
                            : 'border-[#E4DACB] bg-[#FAF7F2] text-[#6B6258] hover:border-[#B8924C]'
                        }`}
                      >
                        {active && <Check className="h-3 w-3 text-[#8B6832]" />}
                        {fin}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — WEDDING DETAILS */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-editorial text-3xl text-[#24201B]">
                  Step 3 · Wedding Celebration Details
                </h2>
                <p className="mt-1 text-xs text-[#6B6258]">
                  Share the couple’s names, dates, venue, and ceremonies for personalised layouts.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Bride’s Name *
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.brideName}
                    onChange={(e) => updateEnquiryDraft({ brideName: e.target.value })}
                    placeholder="e.g. Ananya"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Groom’s Name *
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.groomName}
                    onChange={(e) => updateEnquiryDraft({ groomName: e.target.value })}
                    placeholder="e.g. Arjun"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Wedding Date
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.weddingDate}
                    onChange={(e) => updateEnquiryDraft({ weddingDate: e.target.value })}
                    placeholder="e.g. 12 February 2027"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Wedding City
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.weddingCity}
                    onChange={(e) => updateEnquiryDraft({ weddingCity: e.target.value })}
                    placeholder="e.g. Hyderabad"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Wedding Venue (Optional)
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.weddingVenue}
                    onChange={(e) => updateEnquiryDraft({ weddingVenue: e.target.value })}
                    placeholder="e.g. Taj Falaknuma Palace"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Preferred Language
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.preferredLanguage}
                    onChange={(e) => updateEnquiryDraft({ preferredLanguage: e.target.value })}
                    placeholder="e.g. English, Hindi, Tamil, Arabic"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                  Events Included in Suite
                </label>
                <div className="flex flex-wrap gap-2">
                  {EVENT_CHIPS.map((ev) => {
                    const active = enquiryDraft.events.includes(ev);
                    return (
                      <button
                        key={ev}
                        type="button"
                        onClick={() => toggleEvent(ev)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                          active
                            ? 'border-[#24201B] bg-[#24201B] text-[#FAF7F2]'
                            : 'border-[#E4DACB] bg-[#FAF7F2] text-[#6B6258]'
                        }`}
                      >
                        {ev}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                  Special Notes or Monogram Ideas
                </label>
                <textarea
                  rows={3}
                  value={enquiryDraft.weddingNotes}
                  onChange={(e) => updateEnquiryDraft({ weddingNotes: e.target.value })}
                  placeholder="Share colour combinations, bilingual verses, or family insert preferences..."
                  className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 4 — CONTACT DETAILS */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-editorial text-3xl text-[#24201B]">
                  Step 4 · Your Contact Information
                </h2>
                <p className="mt-1 text-xs text-[#6B6258]">
                  So our studio director can respond promptly with paper samples and a custom quote.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={enquiryDraft.customerName}
                    onChange={(e) => updateEnquiryDraft({ customerName: e.target.value })}
                    placeholder="Full name"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                    WhatsApp / Contact Number *
                  </label>
                  <input
                    type="tel"
                    value={enquiryDraft.customerPhone}
                    onChange={(e) => updateEnquiryDraft({ customerPhone: e.target.value })}
                    placeholder="e.g. +91 98XXXXXXXX"
                    className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={enquiryDraft.customerEmail}
                  onChange={(e) => updateEnquiryDraft({ customerEmail: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-semibold tracking-[0.14em] text-[#8B6832] uppercase">
                  Additional Requirements (Optional)
                </label>
                <textarea
                  rows={3}
                  value={enquiryDraft.additionalRequirements}
                  onChange={(e) => updateEnquiryDraft({ additionalRequirements: e.target.value })}
                  placeholder="Delivery timeline, international shipping, sweet boxes, or digital video add-ons..."
                  className="w-full rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#24201B] focus:border-[#B8924C] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 5 — REVIEW AND SEND */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-3xl text-[#24201B]">
                    Step 5 · Review &amp; Send on WhatsApp
                  </h2>
                  <p className="mt-1 text-xs text-[#6B6258]">
                    Review your invitation brief below before sending to {brandConfig.brandName}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DACB] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#24201B] uppercase hover:border-[#B8924C]"
                >
                  <Edit3 className="h-3 w-3 text-[#8B6832]" />
                  Edit Details
                </button>
              </div>

              {/* Clean Summary Grid */}
              <div className="grid grid-cols-1 gap-4 rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-5 text-xs sm:grid-cols-2">
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                    Selected Invitation
                  </p>
                  <p className="mt-1 font-medium text-[#24201B]">
                    {selectedDesign.name} ({selectedDesign.id})
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                    Format &amp; Experience
                  </p>
                  <p className="mt-1 font-medium text-[#24201B]">
                    {enquiryDraft.invitationFormat} · {enquiryDraft.preferredPresentation}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                    Quantity
                  </p>
                  <p className="mt-1 font-medium text-[#24201B]">
                    {resolveQuantitySummary(enquiryDraft)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                    Finishes
                  </p>
                  <p className="mt-1 font-medium text-[#24201B]">
                    {enquiryDraft.finishes.join(', ') || 'Studio Recommendation'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                    Couple &amp; Date
                  </p>
                  <p className="mt-1 font-medium text-[#24201B]">
                    {enquiryDraft.brideName || '—'} &amp; {enquiryDraft.groomName || '—'} ·{' '}
                    {enquiryDraft.weddingDate || 'Date TBD'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-[#8B6832] uppercase">
                    Contact
                  </p>
                  <p className="mt-1 font-medium text-[#24201B]">
                    {enquiryDraft.customerName || '—'} · {enquiryDraft.customerPhone || '—'}
                  </p>
                </div>
              </div>

              {/* Message Preview */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                    Generated WhatsApp Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#24201B] uppercase hover:text-[#5A1E24]"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#8B6832]" />
                        Copy Message
                      </>
                    )}
                  </button>
                </div>
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-4 font-mono text-[11px] leading-relaxed text-[#24201B]">
                  {whatsappMessage}
                </pre>
              </div>

              {/* Missing Business WhatsApp Number Config Guidance */}
              {!waConfigured && (
                <div className="rounded-sm border border-[#B8924C]/50 bg-[#EFE3C8]/50 p-4 text-xs text-[#24201B]">
                  <p className="font-semibold tracking-[0.12em] uppercase text-[#8B6832]">
                    Studio WhatsApp Number Not Yet Configured (Demo Mode)
                  </p>
                  <p className="mt-1 leading-relaxed text-[#6B6258]">
                    <code>WHATSAPP_NUMBER</code> in <code>src/config/brand.ts</code> is currently empty. Clicking below saves a local demo enquiry record and opens WhatsApp with your complete pre-filled enquiry message ready to send (or copy the message directly).
                  </p>
                </div>
              )}

              {submittedNotice && (
                <div className="rounded-sm border border-emerald-700/30 bg-emerald-50 p-4 text-xs text-emerald-950">
                  <p className="font-semibold">
                    Local Demo Enquiry Recorded
                  </p>
                  <p className="mt-1">
                    {submittedNotice.configured
                      ? 'WhatsApp was opened in a new tab with your pre-filled consultation brief.'
                      : 'WhatsApp was opened with your pre-filled enquiry message, and a local demo record was saved in your browser.'}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSendWhatsapp}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#24201B] px-6 py-4 text-xs font-semibold tracking-[0.16em] text-[#FAF7F2] uppercase shadow-lg transition hover:bg-[#5A1E24]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D6B77B]" />
                  SEND ENQUIRY ON WHATSAPP
                </button>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#24201B]/30 px-5 py-4 text-xs font-medium tracking-[0.14em] text-[#24201B] uppercase hover:border-[#24201B]"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy Enquiry'}
                </button>
              </div>
            </div>
          )}

          {/* Step Footer Navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DACB] pt-5">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setErrors([]);
                  setStep((s) => s - 1);
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.15em] text-[#6B6258] uppercase hover:text-[#24201B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Step
              </button>
            ) : (
              <span />
            )}

            {step < 5 && (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#24201B]/30 bg-[#FAF7F2] px-5 py-3 text-xs font-medium tracking-[0.15em] text-[#24201B] uppercase transition hover:border-[#24201B]"
                >
                  Next Step
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleSendWhatsapp}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#24201B] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D6B77B]" />
                  Continue to WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Sticky Selected Design Card + Demo Records */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-sm border border-[#E4DACB] bg-white p-5 shadow-sm">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
              SELECTED SUITE PREVIEW
            </p>
            <div className="mt-3 overflow-hidden rounded-sm border border-[#E4DACB]">
              <img
                src={selectedDesign.mainImage}
                alt={selectedDesign.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                {selectedDesign.id} · {selectedDesign.cardFormat}
              </p>
              <h3 className="mt-1 font-editorial text-2xl text-[#24201B]">
                {selectedDesign.name}
              </h3>
              <p className="mt-1 text-xs text-[#6B6258]">{selectedDesign.paperType}</p>
              <Link
                to={`/design/${selectedDesign.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.15em] text-[#24201B] uppercase underline underline-offset-4 hover:text-[#5A1E24]"
              >
                <Sparkles className="h-3 w-3 text-[#B8924C]" />
                Inspect in 3D / 2D
              </Link>
            </div>
          </div>

          {/* Local Demo Records Drawer */}
          <div className="rounded-sm border border-[#E4DACB] bg-[#F2ECE1] p-5">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
              Saved Local Demo Enquiries ({demoRecords.length})
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#6B6258]">
              Stored locally in browser <code>localStorage</code> for frontend demonstration only (not transmitted to any server).
            </p>
            {demoRecords.length > 0 && (
              <div className="mt-3 space-y-2">
                {demoRecords.slice(0, 3).map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-sm border border-[#E4DACB] bg-white p-3 text-[11px]"
                  >
                    <p className="font-semibold text-[#24201B]">
                      {rec.designName} · {rec.quantityDisplay}
                    </p>
                    <p className="text-[#6B6258]">
                      {rec.coupleNames} · {rec.createdAt}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
