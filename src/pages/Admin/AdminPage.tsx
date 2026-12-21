import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  FileText,
  Home as HomeIcon,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Plus,
  RotateCcw,
  Settings,
  Sparkles,
  Upload,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { AdminCollectionsTab } from './AdminCollectionsTab';
import { AdminDesignsTab } from './AdminDesignsTab';
import {
  AdminBrandSettingsTab,
  AdminEnquiriesTab,
  AdminHomepageTab,
  AdminLookbookTab,
} from './AdminContentTabs';
import { isWhatsappConfigured } from '../../services/whatsapp';

type AdminTab =
  | 'overview'
  | 'collections'
  | 'designs'
  | 'lookbook'
  | 'homepage'
  | 'settings'
  | 'enquiries';

export const AdminPage: React.FC = () => {
  const {
    collections,
    designs,
    lookbook,
    brandConfig,
    heroContent,
    faqs,
    demoRecords,
    savedIds,
    resetAllStudioData,
    importStudioJson,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const idolCount = designs.filter((d) => d.hasIndianIdol).length;
  const waReady = isWhatsappConfigured(brandConfig.whatsappNumber);

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode; badge?: number }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    {
      id: 'collections',
      label: 'Collections',
      icon: <Layers className="h-4 w-4" />,
      badge: collections.length,
    },
    {
      id: 'designs',
      label: 'Invitation Cards',
      icon: <FileText className="h-4 w-4" />,
      badge: designs.length,
    },
    {
      id: 'lookbook',
      label: 'Lookbook',
      icon: <ImageIcon className="h-4 w-4" />,
      badge: lookbook.length,
    },
    { id: 'homepage', label: 'Hero & FAQs', icon: <HomeIcon className="h-4 w-4" /> },
    { id: 'settings', label: 'Brand & WhatsApp', icon: <Settings className="h-4 w-4" /> },
    {
      id: 'enquiries',
      label: 'Enquiries',
      icon: <MessageSquare className="h-4 w-4" />,
      badge: demoRecords.length,
    },
  ];

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      brandConfig,
      heroContent,
      faqs,
      collections,
      designs,
      lookbook,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'maison-veran-studio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported studio JSON backup.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importStudioJson(String(reader.result));
      setStatusMessage(res.ok ? 'Imported studio backup cleanly.' : `Import failed: ${res.error}`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#24201B]">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[#E4DACB] bg-[#FAF7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DACB] bg-white px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#24201B] uppercase transition hover:border-[#B8924C]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#8B6832]" />
              View Storefront
            </Link>
            <div className="hidden sm:block">
              <p className="font-editorial text-xl tracking-[0.16em] text-[#24201B]">
                {brandConfig.logoText} · STUDIO CMS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#E4DACB] bg-white px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase hover:border-[#B8924C]"
            >
              <Download className="h-3.5 w-3.5 text-[#8B6832]" />
              <span className="hidden sm:inline">Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => importRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#E4DACB] bg-white px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#24201B] uppercase hover:border-[#B8924C]"
            >
              <Upload className="h-3.5 w-3.5 text-[#8B6832]" />
              <span className="hidden sm:inline">Import</span>
            </button>
            <input
              ref={importRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all Collections, Designs, Lookbook, and Settings to defaults?')) {
                  resetAllStudioData();
                  setStatusMessage('Restored default Maison Véran studio data.');
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#5A1E24]/30 bg-white px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#5A1E24] uppercase hover:bg-[#F3E5E2]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Navigation Rail */}
        <aside className="lg:col-span-3 xl:col-span-2">
          <nav className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-sm border px-4 py-2.5 text-left text-xs font-medium transition ${
                    active
                      ? 'border-[#24201B] bg-[#24201B] text-[#FAF7F2] shadow-sm'
                      : 'border-[#E4DACB] bg-white text-[#24201B] hover:border-[#B8924C]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={active ? 'text-[#D6B77B]' : 'text-[#8B6832]'}>
                      {item.icon}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        active
                          ? 'bg-[#D6B77B] text-[#24201B]'
                          : 'bg-[#F2ECE1] text-[#6B6258]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="space-y-6 lg:col-span-9 xl:col-span-10">
          {statusMessage && (
            <div className="flex items-center justify-between rounded-sm border border-[#B8924C]/50 bg-[#EFE3C8] px-4 py-2.5 text-xs text-[#24201B]">
              <span>{statusMessage}</span>
              <button
                type="button"
                onClick={() => setStatusMessage(null)}
                className="text-[10px] font-semibold uppercase"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="rounded-sm border border-[#E4DACB] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-[#8B6832] uppercase">
                      LOCAL STUDIO WORKSPACE · PERSISTED IN BROWSER
                    </p>
                    <h1 className="mt-1 font-editorial text-4xl font-light text-[#24201B]">
                      {brandConfig.brandName} Catalogue Control
                    </h1>
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#6B6258]">
                      Add or update wedding collections, 3D invitation cards, Indian idol motifs, lookbook photography, and WhatsApp studio routing. Every change updates the live storefront immediately.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab('collections')}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#24201B] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#FAF7F2] uppercase hover:bg-[#5A1E24]"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#D6B77B]" />
                      New Collection
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('designs')}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#24201B]/25 bg-[#FAF7F2] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#24201B] uppercase hover:border-[#B8924C]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#8B6832]" />
                      New Card Design
                    </button>
                  </div>
                </div>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { label: 'Collections', value: collections.length },
                  { label: 'Card Designs', value: designs.length },
                  { label: 'Hindu Idol Cards', value: idolCount },
                  { label: 'Lookbook Frames', value: lookbook.length },
                  { label: 'Saved Shortlist', value: savedIds.length },
                  { label: 'Enquiries', value: demoRecords.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-sm border border-[#E4DACB] bg-white p-4"
                  >
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8B6832] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-editorial text-4xl text-[#24201B]">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* WhatsApp Status Callout */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#E4DACB] bg-white p-5">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6832] uppercase">
                    WHATSAPP STATUS
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#24201B]">
                    {waReady
                      ? `Connected to +${brandConfig.whatsappNumber.replace(/[^\d]/g, '')}`
                      : 'Running in Demo Compose Mode (No fixed recipient number set yet)'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className="rounded-sm border border-[#E4DACB] bg-[#FAF7F2] px-4 py-2 text-[10.5px] font-semibold tracking-[0.14em] text-[#24201B] uppercase hover:border-[#B8924C]"
                >
                  Configure WhatsApp
                </button>
              </div>
            </div>
          )}

          {activeTab === 'collections' && <AdminCollectionsTab />}
          {activeTab === 'designs' && <AdminDesignsTab />}
          {activeTab === 'lookbook' && <AdminLookbookTab />}
          {activeTab === 'homepage' && <AdminHomepageTab />}
          {activeTab === 'settings' && <AdminBrandSettingsTab />}
          {activeTab === 'enquiries' && <AdminEnquiriesTab />}
        </main>
      </div>
    </div>
  );
};
