import React, { useState, useEffect } from 'react';
import { ToastProvider } from './components/common/Toast';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HeroSection } from './components/public/HeroSection';
import { StatsSection } from './components/public/StatsSection';
import { ServicesSection } from './components/public/ServicesSection';
import { ServiceDetailsView } from './components/public/ServiceDetailsView';
import { BeforeAfterSection } from './components/public/BeforeAfterSection';
import { WhyChooseUsSection } from './components/public/WhyChooseUsSection';
import { ProcessSection } from './components/public/ProcessSection';
import { GallerySection } from './components/public/GallerySection';
import { AboutSection } from './components/public/AboutSection';
import { TestimonialsSection } from './components/public/TestimonialsSection';
import { CtaSection } from './components/public/CtaSection';
import { BookingSection } from './components/public/BookingSection';
import { BookingModal } from './components/public/BookingModal';

import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminSidebar, AdminTab } from './components/admin/AdminSidebar';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminServices } from './components/admin/AdminServices';
import { AdminWebsiteImages } from './components/admin/AdminWebsiteImages';
import { AdminGallery } from './components/admin/AdminGallery';
import { AdminTestimonials } from './components/admin/AdminTestimonials';
import { AdminSettings } from './components/admin/AdminSettings';

import { useServices } from './hooks/useServices';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { services, activeServices } = useServices();
  const { isAuthenticated, loading: authLoading } = useAuth();

  // Navigation State
  // Public Views: 'home' | 'services' | 'service-details' | 'before-after' | 'gallery' | 'about' | 'contact'
  // Admin Views: 'admin-login' | 'admin'
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null);
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');

  // Booking Modal State
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);

  // Sync with browser hash if user uses direct anchors or refresh
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('admin/')) {
        const tab = hash.replace('admin/', '') as AdminTab;
        setCurrentView('admin');
        setAdminTab(tab);
      } else if (hash === 'admin') {
        setCurrentView('admin');
      } else if (hash.startsWith('services/')) {
        const slug = hash.replace('services/', '');
        setSelectedServiceSlug(slug);
        setCurrentView('service-details');
      } else if (hash) {
        setCurrentView(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: string, param?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (view === 'service-details' && param) {
      setSelectedServiceSlug(param);
      setCurrentView('service-details');
      window.location.hash = `services/${param}`;
      return;
    }

    if (view.startsWith('admin')) {
      if (view === 'admin-login') {
        setCurrentView('admin-login');
        window.location.hash = 'admin-login';
      } else {
        setCurrentView('admin');
        window.location.hash = 'admin';
      }
      return;
    }

    // Scroll to section on home if user clicked a section link while on home
    if (view === 'contact') {
      const el = document.getElementById('contact-section');
      if (el && currentView === 'home') {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    } else if (view === 'services' && currentView === 'home') {
      const el = document.getElementById('services-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    } else if (view === 'before-after' && currentView === 'home') {
      const el = document.getElementById('before-after-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    } else if (view === 'gallery' && currentView === 'home') {
      const el = document.getElementById('gallery-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    } else if (view === 'about' && currentView === 'home') {
      const el = document.getElementById('about-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    setCurrentView(view);
    window.location.hash = view === 'home' ? '' : view;
  };

  const handleOpenBooking = (serviceName?: string) => {
    setPrefilledService(serviceName);
    setBookingModalOpen(true);
  };

  // Resolve service for dedicated service details page
  const activeDetailService = selectedServiceSlug
    ? services.find((s) => s.slug === selectedServiceSlug) || services[0]
    : null;

  // Render Admin space
  if (currentView === 'admin-login' || (currentView === 'admin' && !isAuthenticated)) {
    return (
      <ToastProvider>
        <AdminLogin
          onSuccess={() => {
            setCurrentView('admin');
            setAdminTab('dashboard');
            window.location.hash = 'admin';
          }}
          onBackToSite={() => handleNavigate('home')}
        />
      </ToastProvider>
    );
  }

  if (currentView === 'admin' && isAuthenticated) {
    return (
      <ToastProvider>
        <AdminLayout
          currentTab={adminTab}
          onSelectTab={(tab) => {
            setAdminTab(tab);
            window.location.hash = `admin/${tab}`;
          }}
          onViewPublicSite={() => handleNavigate('home')}
        >
          {adminTab === 'dashboard' && (
            <AdminDashboard onNavigateTab={(tab) => setAdminTab(tab)} />
          )}
          {adminTab === 'services' && <AdminServices />}
          {adminTab === 'images' && <AdminWebsiteImages />}
          {adminTab === 'gallery' && <AdminGallery />}
          {adminTab === 'testimonials' && <AdminTestimonials />}
          {adminTab === 'settings' && <AdminSettings />}
        </AdminLayout>
      </ToastProvider>
    );
  }

  // Render Public Website
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-neutral-900 font-sans selection:bg-amber-100 selection:text-amber-900">
        {/* Navigation Bar */}
        <Navbar
          currentView={currentView}
          onNavigate={handleNavigate}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Dynamic Views */}
        <main className="flex-1">
          {currentView === 'home' && (
            <>
              <HeroSection
                onOpenBooking={() => handleOpenBooking()}
                onExploreServices={() => handleNavigate('services')}
              />
              <StatsSection />
              <ServicesSection
                services={activeServices}
                onViewDetails={(slug) => handleNavigate('service-details', slug)}
                onBook={(serviceName) => handleOpenBooking(serviceName)}
              />
              <BeforeAfterSection />
              <WhyChooseUsSection />
              <ProcessSection />
              <GallerySection />
              <AboutSection
                onOpenBooking={() => handleOpenBooking()}
                onExploreServices={() => handleNavigate('services')}
              />
              <TestimonialsSection />
              <CtaSection onOpenBooking={() => handleOpenBooking()} />
              <BookingSection
                services={activeServices}
                prefilledService={prefilledService}
              />
            </>
          )}

          {currentView === 'services' && (
            <div className="pt-8">
              <ServicesSection
                services={activeServices}
                onViewDetails={(slug) => handleNavigate('service-details', slug)}
                onBook={(serviceName) => handleOpenBooking(serviceName)}
              />
              <CtaSection onOpenBooking={() => handleOpenBooking()} />
            </div>
          )}

          {currentView === 'service-details' && activeDetailService && (
            <ServiceDetailsView
              service={activeDetailService}
              onBack={() => handleNavigate('services')}
              onBook={(serviceName) => handleOpenBooking(serviceName)}
            />
          )}

          {currentView === 'before-after' && (
            <div className="pt-24 pb-12">
              <BeforeAfterSection />
              <CtaSection onOpenBooking={() => handleOpenBooking()} />
            </div>
          )}

          {currentView === 'gallery' && (
            <div className="pt-24 pb-12">
              <GallerySection />
              <CtaSection onOpenBooking={() => handleOpenBooking()} />
            </div>
          )}

          {currentView === 'about' && (
            <div className="pt-24 pb-12">
              <AboutSection
                onOpenBooking={() => handleOpenBooking()}
                onExploreServices={() => handleNavigate('services')}
              />
              <WhyChooseUsSection />
              <ProcessSection />
              <CtaSection onOpenBooking={() => handleOpenBooking()} />
            </div>
          )}

          {currentView === 'contact' && (
            <div className="pt-24 pb-12">
              <BookingSection
                services={activeServices}
                prefilledService={prefilledService}
              />
            </div>
          )}
        </main>

        {/* Global Floating/Header Booking Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          services={activeServices}
          prefilledService={prefilledService}
        />

        {/* Footer */}
        <Footer
          services={activeServices}
          onNavigate={handleNavigate}
          onOpenBooking={handleOpenBooking}
        />
      </div>
    </ToastProvider>
  );
}
