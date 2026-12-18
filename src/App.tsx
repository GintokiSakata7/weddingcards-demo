import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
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

const ScrollToHashOrTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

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
          <ScrollToHashOrTop />
          <AtelierShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:slug" element={<CollectionsPage />} />
              <Route path="/design/:slug" element={<DesignDetailPage />} />
              <Route path="/lookbook" element={<LookbookPage />} />
              <Route path="/enquire" element={<EnquiryPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </AtelierShell>
        </SmoothScrollProvider>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
