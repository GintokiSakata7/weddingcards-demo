import { BRAND_CONFIG } from '../config/brand';
import { EnquiryDraft, InvitationDesign } from '../types';

export function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `91${digits}`;
  }
  return digits;
}

export function isWhatsappConfigured(customNumber?: string): boolean {
  const target = customNumber ?? BRAND_CONFIG.whatsappNumber;
  return sanitizeWhatsappNumber(target).length >= 8;
}

export function resolveQuantitySummary(draft: EnquiryDraft): string {
  const isDigitalOnly =
    draft.productType === 'Digital Wedding Invitation' ||
    draft.invitationFormat === 'Digital wedding cards' ||
    draft.invitationFormat === 'Animated/video invitations';

  const count = draft.quantity === 'Custom' ? draft.customQuantity.trim() || 'Custom' : draft.quantity;

  if (isDigitalOnly) {
    return `${draft.digitalScopeNote || '1 Primary Digital Suite'} (Variant count: ${count})`;
  }
  return `${count} cards`;
}

export function buildInvitationWhatsappMessage(params: {
  draft: EnquiryDraft;
  design?: InvitationDesign;
  brandName?: string;
}): string {
  const { draft, design, brandName = BRAND_CONFIG.brandName } = params;
  const designName = design?.name || 'Custom Bespoke Invitation';
  const designId = design?.id || draft.selectedDesignId || 'CUSTOM';
  const quantityDisplay = resolveQuantitySummary(draft);
  const finishesDisplay =
    draft.finishes.length > 0 ? draft.finishes.join(', ') : 'Studio Recommendation';
  const eventsDisplay =
    draft.events.length > 0 ? draft.events.join(', ') : `${draft.numberOfEvents || '1'} Event(s)`;

  const venueLine = [draft.weddingVenue, draft.weddingCity].filter(Boolean).join(', ') || 'To be finalised';

  const contactParts = [
    draft.customerName ? `Name: ${draft.customerName}` : '',
    draft.customerPhone ? `Phone/WhatsApp: ${draft.customerPhone}` : '',
    draft.customerEmail ? `Email: ${draft.customerEmail}` : '',
  ].filter(Boolean);

  const lines = [
    `Hello ${brandName},`,
    '',
    'I am interested in ordering wedding invitations.',
    '',
    'SELECTED DESIGN:',
    designName,
    '',
    'DESIGN ID:',
    designId,
    '',
    'INVITATION TYPE:',
    `${draft.productType} (${draft.invitationFormat})`,
    '',
    'PREFERRED EXPERIENCE:',
    draft.preferredPresentation,
    '',
    'QUANTITY:',
    quantityDisplay,
    '',
    'FINISHING:',
    finishesDisplay,
    '',
    'BRIDE:',
    draft.brideName || 'To be shared',
    '',
    'GROOM:',
    draft.groomName || 'To be shared',
    '',
    'WEDDING DATE:',
    draft.weddingDate || 'To be finalised',
    '',
    'VENUE:',
    venueLine,
    '',
    'LANGUAGE:',
    draft.preferredLanguage || 'English',
    '',
    'CULTURAL STYLE:',
    draft.culturalStyle || design?.categoryLabel || 'Custom',
    '',
    'ADDITIONAL EVENTS:',
    eventsDisplay,
    '',
    'CONTACT:',
    contactParts.length > 0 ? contactParts.join(' | ') : 'Customer details pending',
    '',
    'ADDITIONAL REQUIREMENTS:',
    [draft.weddingNotes, draft.additionalRequirements].filter(Boolean).join(' — ') ||
      'Custom colour combination and family details.',
    '',
    'Please share the quotation and customisation details.',
    '',
    'Thank you.',
  ];

  return lines.join('\n');
}

export function buildWaMeUrl(message: string, customNumber?: string): string | null {
  const digits = sanitizeWhatsappNumber(customNumber ?? BRAND_CONFIG.whatsappNumber);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsappRedirectUrl(message: string, customNumber?: string): string {
  const direct = buildWaMeUrl(message, customNumber);
  if (direct) return direct;
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
}
