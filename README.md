# Maison Véran — Luxury Wedding Invitation Atelier

A bespoke luxury wedding invitation and stationery web experience built by **Majin Studios** using React, TypeScript, Tailwind CSS, GSAP, Lenis, and interactive CSS 3D card geometry.

## Key Features
- **Signature Hero Invitation Reveal**: Choreographed 3D envelope opening, gold wax seal, sliding invitation card, and layered ceremony inserts.
- **Interactive 3D & 2D Card Showcase**: Drag-to-rotate 360° cards with visible paper thickness, opening gatefolds, rigid velvet presentation boxes, hardcover page-turning books, lined envelopes, and instant `[ 3D EXPERIENCE ]` / `[ FLAT DESIGN ]` switching.
- **12 Curated Stationery Collections & 18 Seeded Editions**: Filterable catalogue across Royal Indian, Traditional Heritage, Minimal & Modern, Floral Romance, South Indian, Muslim Nikah, Christian Chapel, Pastel & Botanical, Luxury Box, Contemporary Editorial, Destination Weddings, and Custom Creations.
- **5-Step WhatsApp Consultation & Enquiry Builder**: Dynamically generates URL-encoded `wa.me` enquiry briefs from selected designs, card formats, quantities, finishes, and wedding details, with a safe demo fallback and localStorage enquiry history when `WHATSAPP_NUMBER` is unconfigured.

## Development
```bash
npm install
npm run dev
npm run build
```

Configure the studio brand details and `WHATSAPP_NUMBER` in `src/config/brand.ts`.
