import { BrandConfig } from '../types';

/**
 * Central Brand & WhatsApp Studio Configuration
 * ---------------------------------------------------------------------------
 * Keep the studio name, contact metadata, and WhatsApp business number
 * configurable in this single central file.
 *
 * IMPORTANT:
 * - Leave WHATSAPP_NUMBER empty ("") until a verified studio WhatsApp number
 *   is provided (international digits-only format, e.g. "9198XXXXXXXX").
 * - No real business phone numbers are invented here.
 */
export const WHATSAPP_NUMBER = '';

export const BRAND_CONFIG: BrandConfig = {
  brandName: 'Maison Véran',
  logoText: 'MAISON VÉRAN',
  tagline: 'Luxury Wedding Invitation & Bespoke Stationery Atelier',
  establishedNote: 'Bespoke Printed Suites · Tactile Boxes · 3D Digital Invitations',
  studioCredit: 'Crafted by Majin Studios',
  whatsappNumber: WHATSAPP_NUMBER,
  contactPhoneDisplay: 'WhatsApp Studio Number Not Configured (Demo Mode)',
  email: 'atelier@maisonveran-stationery.example',
  address: 'Atelier Salon · Heritage Paper House, Hyderabad & Jaipur (Demo Address)',
  atelierHours: 'Tuesday – Sunday · 10:30 AM to 7:30 PM (By Appointment)',
  instagramHandle: '@maisonveran.invites',
  instagramUrl: 'https://instagram.com',
  pinterestUrl: 'https://pinterest.com',
};

export const HERO_CONTENT = {
  eyebrow: 'MAISON VÉRAN · ATELIER DE PAPETERIE',
  heading: 'An Invitation to Forever.',
  subheading:
    'Thoughtfully designed wedding invitations, crafted to make your first impression unforgettable.',
  primaryCta: 'EXPLORE OUR COLLECTION',
  secondaryCta: 'CREATE YOUR INVITATION',
};

export const STUDIO_FAQS = [
  {
    q: 'Can I customise a design from your collection?',
    a: 'Every Maison Véran suite is tailored to your celebration. Colours, paper stock, foil tones, regional motifs, monograms, language scripts, and ceremony inserts can all be adapted during your studio consultation.',
  },
  {
    q: 'Are both physical printed invitations and digital invitations available?',
    a: 'Yes. We craft physical cotton-paper, gatefold, scroll, and velvet box invitations alongside static, animated video, and interactive 3D digital invitations — or coordinated suites combining both.',
  },
  {
    q: 'Can I choose different paper stocks and printing finishes?',
    a: 'You may choose from 450–700 GSM handmade cotton rag, linen-pressed boards, translucent vellum wraps, hot gold or champagne foil, blind debossing, letterpress, laser-cut lattices, and hand-stamped wax seals.',
  },
  {
    q: 'Can I order matching invitation inserts and coordinated stationery?',
    a: 'Yes. Every design expands into a complete suite including Save-the-Date cards, ceremony inserts (Haldi, Mehendi, Sangeet, Wedding, Reception), RSVP cards, lined envelopes, luggage tags, and thank-you notes.',
  },
  {
    q: 'Can I request a custom quantity?',
    a: 'Whether you are planning an intimate 50-guest destination gathering or a 500+ family celebration, you can select preset tiers or specify your exact custom card count in our enquiry consultation.',
  },
  {
    q: 'How do I share my wedding details with the atelier?',
    a: 'Use our step-by-step Enquire experience to choose your design, format, finishes, and event schedule. Your structured brief opens directly in WhatsApp so our stationery directors can review everything immediately.',
  },
  {
    q: 'How do I receive a quotation?',
    a: 'Because paper weight, foil coverage, box construction, and custom artwork vary per celebration, we provide transparent bespoke quotations directly after reviewing your enquiry brief.',
  },
];
