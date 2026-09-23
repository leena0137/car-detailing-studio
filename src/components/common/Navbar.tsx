import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Calendar, ArrowRight, Phone } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
  onOpenBooking: (prefillService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenBooking,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Services', view: 'services' },
    { label: 'Before & After', view: 'before-after' },
    { label: 'Gallery', view: 'gallery' },
    { label: 'About', view: 'about' },
    { label: 'Testimonials', view: 'testimonials' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleLinkClick = (view: string) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200/80 py-3.5'
            : 'bg-white/80 backdrop-blur-sm border-b border-neutral-100 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Studio Name */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-white font-bold text-base tracking-widest transition-transform group-hover:scale-105">
              D
            </div>
            <div>
              <span className="font-extrabold tracking-widest text-lg text-neutral-950 uppercase font-display block leading-none">
                DETAIL STUDIO
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-semibold block mt-0.5">
                Precision Automotive Care
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => handleLinkClick(link.view)}
                className={`text-sm font-medium transition-colors hover:text-neutral-950 relative py-1 ${
                  currentView === link.view
                    ? 'text-neutral-950 font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-neutral-950'
                    : 'text-neutral-600'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Area */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Admin CMS Access Link */}
            <button
              onClick={() => onNavigate(isAuthenticated ? 'admin' : 'admin-login')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200/80 transition-colors border border-neutral-200"
              title="Open Admin CMS Portal"
            >
              <Shield className="w-3.5 h-3.5 text-amber-600" />
              <span>Admin CMS</span>
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-neutral-950 hover:bg-neutral-800 shadow-sm transition-all hover:shadow hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Book a Service</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-neutral-950"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between border-l border-neutral-200">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-neutral-950 flex items-center justify-center text-white font-bold text-sm">
                    D
                  </div>
                  <span className="font-bold tracking-wider text-base uppercase text-neutral-950">
                    DETAIL STUDIO
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2 mt-6">
                {navLinks.map((link) => (
                  <button
                    key={link.view}
                    onClick={() => handleLinkClick(link.view)}
                    className={`text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      currentView === link.view
                        ? 'bg-neutral-900 text-white font-semibold'
                        : 'text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-neutral-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold text-white bg-neutral-950 shadow-sm"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Book a Service</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(isAuthenticated ? 'admin' : 'admin-login');
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
              >
                <Shield className="w-3.5 h-3.5 text-amber-600" />
                <span>Studio Admin Panel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
