import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Sticky Apply Button */}
      <Link to="/contact">
        <button className="fixed bottom-6 right-6 bg-accent text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-accent/90 transition font-medium z-30 flex items-center gap-2">
          <span>Apply Now</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </Link>

      <Footer />
    </div>
  );
}
