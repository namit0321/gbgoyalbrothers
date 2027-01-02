import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import FloatingWhatsApp from "../components/layout/FloatingWhatsApp";
import FloatingIndiaMart from "../components/layout/FloatingIndiaMart";
import FloatingMaps from "../components/layout/FloatingMaps";
import MobileActionBar from "../components/layout/MobileActionBar";
import AnnouncementBar from "../components/store/AnnouncementBar";
import QuoteAddedNote from "../components/quote/QuoteAddedNote";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="flex min-h-screen flex-col bg-paper pb-20 text-ink lg:pb-0">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <AnnouncementBar />
        {children}
      </main>

      {/* Floating Buttons - Home Page Only */}
      {isHomePage && (
        <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 lg:flex">
          <FloatingMaps />
          <FloatingIndiaMart />
          <FloatingWhatsApp />
        </div>
      )}

      {/* Short note after a product goes on the quote list */}
      <QuoteAddedNote />

      {/* Call, WhatsApp and quote bar on phones */}
      <MobileActionBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
