import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { COLLECTIONS } from '../../data/collections';
import { useStore } from '../../context/StoreContext';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { savedIds, setSearchOpen, setSavedDrawerOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setCollectionsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const handleAnchor = (hash: string) => {
    setMobileOpen(false);
    if (pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#E4DACB] bg-[#FAF7F2]/94 shadow-[0_8px_30px_-20px_rgba(36,32,27,0.3)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#FAF7F2]/92 via-[#FAF7F2]/75 to-transparent backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-3 sm:h-20 sm:px-6 lg:px-10">
          {/* Mobile Menu Trigger + Minimal Studio Wordmark */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4DACB] bg-[#FAF7F2] text-[#24201B] sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link to="/" className="group flex shrink-0 flex-col whitespace-nowrap">
              <span className="font-editorial text-[15px] font-medium tracking-[0.12em] text-[#24201B] sm:text-2xl sm:tracking-[0.22em]">
                {BRAND_CONFIG.logoText}
              </span>
              <span className="hidden text-[8.5px] tracking-[0.26em] text-[#8B6832] uppercase sm:block">
                Atelier de Papeterie
              </span>
            </Link>
          </div>

          {/* Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 whitespace-nowrap text-[10.5px] font-medium tracking-[0.12em] text-[#24201B] uppercase lg:flex xl:gap-6 xl:text-[11px] xl:tracking-[0.14em]"
          >
            <Link
              to="/"
              className={`whitespace-nowrap transition hover:text-[#8B6832] ${
                pathname === '/' ? 'text-[#8B6832]' : ''
              }`}
            >
              Home
            </Link>

            {/* Collections Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCollectionsOpen((v) => !v)}
                aria-expanded={collectionsOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap uppercase transition hover:text-[#8B6832] ${
                  pathname.startsWith('/collections') ? 'text-[#8B6832]' : ''
                }`}
              >
                Collections
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${collectionsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {collectionsOpen && (
                <div className="absolute top-full left-1/2 z-50 w-[640px] -translate-x-1/2 pt-4 whitespace-normal">
                  <div className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] p-6 shadow-2xl">
                    <div className="mb-4 flex items-center justify-between border-b border-[#E4DACB] pb-3">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
                        12 Curated Stationery Worlds
                      </span>
                      <Link
                        to="/collections"
                        className="text-[10px] font-semibold tracking-[0.16em] text-[#24201B] underline underline-offset-4 hover:text-[#5A1E24]"
                      >
                        VIEW ALL DESIGNS
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                      {COLLECTIONS.map((col) => (
                        <Link
                          key={col.slug}
                          to={`/collections/${col.slug}`}
                          className="group flex items-center gap-3 rounded-sm p-1.5 transition hover:bg-[#F2ECE1]"
                        >
                          <img
                            src={col.coverImage}
                            alt={col.name}
                            className="h-10 w-10 rounded-sm object-cover"
                          />
                          <div>
                            <p className="font-editorial text-base leading-none text-[#24201B] group-hover:text-[#5A1E24]">
                              {col.name}
                            </p>
                            <p className="mt-1 line-clamp-1 text-[10px] tracking-normal text-[#6B6258] normal-case">
                              {col.subtitle}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleAnchor('#gallery-3d')}
              className="whitespace-nowrap uppercase transition hover:text-[#8B6832]"
            >
              3D Gallery
            </button>

            <Link
              to="/collections?availability=Printed"
              className="whitespace-nowrap transition hover:text-[#8B6832]"
            >
              Printed
            </Link>

            <Link
              to="/collections?availability=Digital"
              className="whitespace-nowrap transition hover:text-[#8B6832]"
            >
              Digital
            </Link>

            <button
              type="button"
              onClick={() => handleAnchor('#craftsmanship')}
              className="whitespace-nowrap uppercase transition hover:text-[#8B6832]"
            >
              Our Craft
            </button>

            <Link
              to="/lookbook"
              className={`whitespace-nowrap transition hover:text-[#8B6832] ${
                pathname === '/lookbook' ? 'text-[#8B6832]' : ''
              }`}
            >
              Lookbook
            </Link>

            <button
              type="button"
              onClick={() => handleAnchor('#footer-contact')}
              className="whitespace-nowrap uppercase transition hover:text-[#8B6832]"
            >
              Contact
            </button>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex shrink-0 items-center gap-1.5 pl-1 sm:gap-2.5 lg:pl-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search invitation designs"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DACB] bg-[#FAF7F2] text-[#24201B] transition hover:border-[#B8924C] sm:h-9 sm:w-9"
            >
              <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <button
              type="button"
              onClick={() => setSavedDrawerOpen(true)}
              aria-label="View saved designs"
              className="relative flex h-8 items-center gap-1.5 rounded-full border border-[#E4DACB] bg-[#FAF7F2] px-2.5 text-[10.5px] font-medium tracking-[0.14em] text-[#24201B] uppercase transition hover:border-[#B8924C] sm:h-9 sm:px-3"
            >
              <Heart className="h-3.5 w-3.5 text-[#5A1E24]" />
              <span className="hidden sm:inline">Saved</span>
              {savedIds.length > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#5A1E24] px-1 text-[9px] text-[#FAF7F2]">
                  {savedIds.length}
                </span>
              )}
            </button>

            <Link
              to="/enquire"
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#24201B] px-3 text-[9.5px] font-medium tracking-[0.12em] text-[#FAF7F2] uppercase transition hover:bg-[#5A1E24] sm:h-9 sm:gap-1.5 sm:px-4 sm:text-[10.5px] sm:tracking-[0.15em]"
            >
              <MessageCircle className="h-3 w-3 text-[#D6B77B] sm:h-3.5 sm:w-3.5" />
              <span>Enquire</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Deliberate Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile studio navigation"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#FAF7F2] p-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#E4DACB] pb-4">
            <div>
              <p className="font-editorial text-2xl tracking-[0.2em] text-[#24201B]">
                {BRAND_CONFIG.logoText}
              </p>
              <p className="text-[9px] tracking-[0.24em] text-[#8B6832] uppercase">
                Luxury Wedding Stationery
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close mobile menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DACB] text-[#24201B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="my-6 space-y-4">
            {[
              { label: 'Home', to: '/' },
              { label: 'All Collections', to: '/collections' },
              { label: 'Printed Invitations', to: '/collections?availability=Printed' },
              { label: 'Digital Invitations', to: '/collections?availability=Digital' },
              { label: 'Lookbook Gallery', to: '/lookbook' },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[#E4DACB]/70 pb-3 font-editorial text-2xl text-[#24201B]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => handleAnchor('#gallery-3d')}
              className="block w-full border-b border-[#E4DACB]/70 pb-3 text-left font-editorial text-2xl text-[#24201B]"
            >
              3D Experiences
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#craftsmanship')}
              className="block w-full border-b border-[#E4DACB]/70 pb-3 text-left font-editorial text-2xl text-[#24201B]"
            >
              Our Craft
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#footer-contact')}
              className="block w-full border-b border-[#E4DACB]/70 pb-3 text-left font-editorial text-2xl text-[#24201B]"
            >
              Contact Atelier
            </button>
          </div>

          <div className="mb-6">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#8B6832] uppercase">
              Browse by Cultural World
            </p>
            <div className="flex flex-wrap gap-2">
              {COLLECTIONS.map((c) => (
                <Link
                  key={c.slug}
                  to={`/collections/${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-[#E4DACB] bg-white px-3 py-1.5 text-xs text-[#24201B]"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-3 pt-4">
            <Link
              to="/enquire"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#24201B] px-5 py-3.5 text-xs font-medium tracking-[0.16em] text-[#FAF7F2] uppercase"
            >
              <Sparkles className="h-4 w-4 text-[#D6B77B]" />
              Start Invitation Enquiry
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
