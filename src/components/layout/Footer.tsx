import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Sliders } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { brandConfig, collections } = useStore();
  return (
    <footer
      id="footer-contact"
      className="relative overflow-hidden border-t border-[#D6B77B]/30 bg-[#2C221D] text-[#FAF7F2]"
    >
      {/* Subtle Foil Hairline */}
      <div className="hairline-gold" />

      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        {/* Top Consultation Strip */}
        <div className="mb-14 grid grid-cols-1 items-center gap-8 border-b border-[#FAF7F2]/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[10.5px] font-semibold tracking-[0.24em] text-[#D6B77B] uppercase">
              PRIVATE STATIONERY CONCIERGE
            </p>
            <h2 className="mt-2 font-editorial text-3xl leading-tight font-light sm:text-4xl lg:text-5xl">
              Begin Your Bespoke Wedding Suite Consultation.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <Link
              to="/enquire"
              className="inline-flex items-center gap-2 rounded-sm bg-[#D6B77B] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#24201B] uppercase transition hover:bg-[#EFE3C8]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry Studio
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 rounded-sm border border-[#FAF7F2]/30 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase transition hover:border-[#D6B77B]"
            >
              Browse Catalogue
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Multi-Column Atelier Directory */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div>
              <p className="font-editorial text-2xl tracking-[0.2em] text-[#FAF7F2]">
                {brandConfig.logoText}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.22em] text-[#D6B77B] uppercase">
                {brandConfig.tagline}
              </p>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#FAF7F2]/72">
              An editorial wedding invitation atelier dedicated to tactile cotton rag papers, sculpted brass foil, velvet presentation coffrets, and interactive 3D digital experiences.
            </p>
            <div className="space-y-2 pt-2 text-xs text-[#FAF7F2]/75">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B77B]" />
                <span>{brandConfig.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#D6B77B]" />
                <span>{brandConfig.email}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[10.5px] font-semibold tracking-[0.2em] text-[#D6B77B] uppercase">
              Signature Collections
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#FAF7F2]/75">
              {collections.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/collections/${c.slug}`}
                    className="transition hover:text-[#EFE3C8]"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[10.5px] font-semibold tracking-[0.2em] text-[#D6B77B] uppercase">
              Atelier Services
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#FAF7F2]/75">
              <li>
                <Link to="/collections?availability=Printed" className="hover:text-[#EFE3C8]">
                  Printed Cotton &amp; Foil Suites
                </Link>
              </li>
              <li>
                <Link to="/collections/luxury-box" className="hover:text-[#EFE3C8]">
                  Rigid Velvet Box Invitations
                </Link>
              </li>
              <li>
                <Link to="/collections?availability=Digital" className="hover:text-[#EFE3C8]">
                  Interactive &amp; Video Digital Invites
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className="hover:text-[#EFE3C8]">
                  Stationery Lookbook
                </Link>
              </li>
              <li>
                <Link to="/enquire" className="hover:text-[#EFE3C8]">
                  Custom Design Commission
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-[#D6B77B] hover:text-[#EFE3C8]"
                >
                  <Sliders className="h-3 w-3" />
                  Studio Admin CMS
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10.5px] font-semibold tracking-[0.2em] text-[#D6B77B] uppercase">
              Atelier Hours &amp; Social
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#FAF7F2]/75">
              {brandConfig.atelierHours}
            </p>
            <div className="mt-5 flex flex-col gap-2 text-xs text-[#FAF7F2]/80">
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D6B77B]"
              >
                Instagram ({brandConfig.instagramHandle})
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={brandConfig.pinterestUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#D6B77B]"
              >
                Pinterest Lookboards
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF7F2]/12 pt-6 text-[11px] text-[#FAF7F2]/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brandConfig.brandName}. Demonstration Wedding Stationery Showcase.
          </p>
          <p>{brandConfig.studioCredit} · Configurable Brand &amp; WhatsApp Atelier</p>
        </div>
      </div>
    </footer>
  );
};
