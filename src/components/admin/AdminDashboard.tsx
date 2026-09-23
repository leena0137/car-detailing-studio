import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  Image as ImageIcon,
  Images,
  MessageSquareQuote,
  ArrowRight,
  Clock,
  Calendar,
  Phone,
  Car,
} from 'lucide-react';
import { useServices } from '../../hooks/useServices';
import { useWebsiteImages } from '../../hooks/useWebsiteImages';
import { useGallery } from '../../hooks/useGallery';
import { useTestimonials } from '../../hooks/useTestimonials';
import { getBookings } from '../../services/bookingApi';
import { BookingInquiry } from '../../types';
import { AdminTab } from './AdminSidebar';

interface AdminDashboardProps {
  onNavigateTab: (tab: AdminTab) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateTab }) => {
  const { services, activeServices } = useServices();
  const { images } = useWebsiteImages();
  const { gallery } = useGallery();
  const { testimonials } = useTestimonials();
  const [bookings, setBookings] = useState<BookingInquiry[]>([]);

  useEffect(() => {
    getBookings().then(setBookings);
  }, []);

  const inactiveCount = services.length - activeServices.length;

  const stats = [
    {
      label: 'Total Services',
      value: services.length,
      subtext: `${activeServices.length} active on site`,
      icon: Sparkles,
      tab: 'services' as AdminTab,
      color: 'text-neutral-900',
    },
    {
      label: 'Active Services',
      value: activeServices.length,
      subtext: 'Visible to customers',
      icon: CheckCircle2,
      tab: 'services' as AdminTab,
      color: 'text-emerald-700',
    },
    {
      label: 'Inactive Services',
      value: inactiveCount,
      subtext: 'Hidden from public site',
      icon: XCircle,
      tab: 'services' as AdminTab,
      color: 'text-neutral-500',
    },
    {
      label: 'Website Images',
      value: images.length,
      subtext: 'Managed image slots',
      icon: ImageIcon,
      tab: 'images' as AdminTab,
      color: 'text-amber-700',
    },
    {
      label: 'Gallery Photos',
      value: gallery.length,
      subtext: 'Portfolio showcase items',
      icon: Images,
      tab: 'gallery' as AdminTab,
      color: 'text-neutral-900',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title & Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
            Studio Overview
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Manage your automotive services, replace public website images, and monitor bookings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('services')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 transition-colors shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Manage Services</span>
          </button>
          <button
            onClick={() => onNavigateTab('images')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-neutral-800 bg-white border border-neutral-300 hover:bg-neutral-50 transition-colors shadow-sm"
          >
            <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
            <span>Website Images</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              onClick={() => onNavigateTab(stat.tab)}
              className="bg-white p-5 rounded-2xl border border-neutral-200/90 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-neutral-500 truncate">{stat.label}</span>
                <div className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-700 group-hover:bg-neutral-950 group-hover:text-white transition-colors">
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className={`text-2xl font-extrabold font-display ${stat.color}`}>
                {stat.value}
              </div>
              <p className="text-[11px] text-neutral-400 mt-1 truncate">{stat.subtext}</p>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout: Quick Actions & Recent Booking Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Bookings */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-neutral-200/90 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <div>
              <h3 className="text-base font-bold text-neutral-950 font-display">
                Recent Customer Booking Inquiries
              </h3>
              <p className="text-xs text-neutral-500">
                Incoming reservations submitted from public website
              </p>
            </div>
            <span className="text-xs font-bold text-neutral-700 bg-neutral-100 px-2.5 py-1 rounded-full">
              {bookings.length} Inquiries
            </span>
          </div>

          {bookings.length > 0 ? (
            <div className="space-y-3">
              {bookings.slice(0, 5).map((booking) => (
                <div
                  key={booking.id}
                  className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-neutral-900 text-sm">{booking.name}</span>
                      <span className="px-2 py-0.5 rounded-full font-semibold uppercase text-[10px] bg-amber-100 text-amber-800">
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-neutral-500">
                      <span className="flex items-center gap-1 font-medium text-neutral-800">
                        <Car className="w-3.5 h-3.5 text-neutral-400" />
                        {booking.carModel}
                      </span>
                      <span className="flex items-center gap-1 text-amber-700 font-semibold">
                        {booking.serviceName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-neutral-400" />
                        {booking.preferredDate}
                      </span>
                    </div>
                  </div>

                  <a
                    href={`tel:${booking.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-neutral-800 bg-white border border-neutral-300 hover:bg-neutral-100 transition-colors shrink-0"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{booking.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-neutral-400 text-xs">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No customer bookings submitted yet.</p>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Submissions from the public booking form will appear here in real-time.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Quick Status & Primary Management Modules */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick Management Links */}
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/90 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-neutral-950 font-display">
              Primary Studio Modules
            </h3>
            <div className="space-y-2.5">
              <button
                onClick={() => onNavigateTab('services')}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-amber-700 transition-colors">
                      Services Management
                    </h4>
                    <p className="text-[11px] text-neutral-500">
                      Add, edit, reorder, or toggle active/inactive services
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateTab('images')}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-blue-700 transition-colors">
                      Website Images (Hero, About, CTA, B&A)
                    </h4>
                    <p className="text-[11px] text-neutral-500">
                      Replace any image used across the public showroom
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateTab('gallery')}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
                    <Images className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-purple-700 transition-colors">
                      Automotive Portfolio Gallery
                    </h4>
                    <p className="text-[11px] text-neutral-500">
                      Upload photos, set categories, and reorder grid
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateTab('testimonials')}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <MessageSquareQuote className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors">
                      Customer Testimonials
                    </h4>
                    <p className="text-[11px] text-neutral-500">
                      Manage client quotes, ratings, and avatar photos
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
