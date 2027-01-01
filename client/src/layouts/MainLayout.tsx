import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import FloatingWhatsApp from "../components/layout/FloatingWhatsApp";
import FloatingIndiaMart from "../components/layout/FloatingIndiaMart";
import FloatingMaps from "../components/layout/FloatingMaps";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-20">{children}</main>

      {/* Floating Buttons - Home Page Only */}
      {isHomePage && (
        <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
          <FloatingMaps />
          <FloatingIndiaMart />
          <FloatingWhatsApp />
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
