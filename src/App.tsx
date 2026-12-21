import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { SmoothScrollProvider } from './components/animations/SmoothScrollProvider';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { SearchModal } from './components/navigation/SearchModal';
import { SavedDesignsDrawer } from './components/cards/SavedDesignsDrawer';
import { QuickPreviewModal } from './components/cards/QuickPreviewModal';
import { HomePage } from './pages/Home/HomePage';
import { CollectionsPage } from './pages/Collections/CollectionsPage';
import { DesignDetailPage } from './pages/DesignDetails/DesignDetailPage';
import { LookbookPage } from './pages/Lookbook/LookbookPage';
import { EnquiryPage } from './pages/Enquiry/EnquiryPage';
import { AdminPage } from './pages/Admin/AdminPage';

const AtelierShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#24201B]">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
    <SearchModal />
    <SavedDesignsDrawer />
    <QuickPreviewModal />
  </div>
);

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <SmoothScrollProvider>
            <Routes>
              <Route path="/" element={<AtelierShell><HomePage /></AtelierShell>} />
              <Route path="/collections" element={<AtelierShell><CollectionsPage /></AtelierShell>} />
              <Route path="/collections/:slug" element={<AtelierShell><CollectionsPage /></AtelierShell>} />
              <Route path="/design/:slug" element={<AtelierShell><DesignDetailPage /></AtelierShell>} />
              <Route path="/lookbook" element={<AtelierShell><LookbookPage /></AtelierShell>} />
              <Route path="/enquire" element={<AtelierShell><EnquiryPage /></AtelierShell>} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<AtelierShell><HomePage /></AtelierShell>} />
            </Routes>
        </SmoothScrollProvider>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
