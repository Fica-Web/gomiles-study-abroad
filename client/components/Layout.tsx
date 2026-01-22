import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-primary">GOMILES</h1>
                <p className="text-xs text-muted-foreground">Study Abroad</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#why-study" className="text-foreground hover:text-primary transition">
                Why Study
              </a>
              <a href="#universities" className="text-foreground hover:text-primary transition">
                Universities
              </a>
              <a href="#programs" className="text-foreground hover:text-primary transition">
                Programs
              </a>
              <a href="#fees" className="text-foreground hover:text-primary transition">
                Fees
              </a>
              <a href="#admission" className="text-foreground hover:text-primary transition">
                Admission
              </a>
            </nav>
            <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition font-medium">
              Apply Now
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Sticky Apply Button */}
      <button className="fixed bottom-6 right-6 bg-accent text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:bg-accent/90 transition font-medium z-30 flex items-center gap-2">
        <span>Apply Now</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>

      {/* Footer */}
      <footer className="bg-primary text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="text-2xl font-bold mb-4">GOMILES</h3>
              <p className="text-white/80 mb-4">
                Your trusted partner in international education
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone size={18} />
                  <a href="tel:+905456097227" className="hover:text-accent transition">
                    +90 545 609 7227
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={18} />
                  <a href="mailto:admission@gomilesinternational.com" className="hover:text-accent transition">
                    admission@gomilesinternational.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  <span>Turkey</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a href="#why-study" className="hover:text-accent transition">
                    Why Study in Turkey
                  </a>
                </li>
                <li>
                  <a href="#universities" className="hover:text-accent transition">
                    Partner Universities
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-accent transition">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="#cities" className="hover:text-accent transition">
                    Student Cities
                  </a>
                </li>
                <li>
                  <a href="#fees" className="hover:text-accent transition">
                    Fees & Costs
                  </a>
                </li>
              </ul>
            </div>

            {/* Additional Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Information</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a href="#scholarships" className="hover:text-accent transition">
                    Scholarships
                  </a>
                </li>
                <li>
                  <a href="#admission" className="hover:text-accent transition">
                    Admission Process
                  </a>
                </li>
                <li>
                  <a href="#visa" className="hover:text-accent transition">
                    Visa Information
                  </a>
                </li>
                <li>
                  <a href="#student-life" className="hover:text-accent transition">
                    Student Life
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-accent transition">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <p className="text-center text-white/70">
              © 2026 Gomiles International LLC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
