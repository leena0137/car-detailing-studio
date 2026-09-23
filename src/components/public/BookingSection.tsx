import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { INITIAL_SETTINGS } from '../../services/initialData';
import { Service } from '../../types';
import { createBooking } from '../../services/bookingApi';
import { useToast } from '../common/Toast';

interface BookingSectionProps {
  services: Service[];
  prefilledService?: string;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  services,
  prefilledService,
}) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carModel: '',
    serviceName: prefilledService || '',
    preferredDate: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, serviceName: prefilledService }));
    } else if (services.length > 0 && !formData.serviceName) {
      setFormData((prev) => ({ ...prev, serviceName: services[0].name }));
    }
  }, [prefilledService, services]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim()) {
      setError('Please provide your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!formData.carModel.trim()) {
      setError('Please specify your car make & model (e.g. BMW M3 or Hyundai Tucson).');
      return;
    }
    if (!formData.preferredDate) {
      setError('Please choose your preferred appointment date.');
      return;
    }

    try {
      setLoading(true);
      const matchedService = services.find((s) => s.name === formData.serviceName);

      const result = await createBooking({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        carModel: formData.carModel.trim(),
        serviceId: matchedService?.id || 'general_inquiry',
        serviceName: formData.serviceName || 'General Detailing Consultation',
        preferredDate: formData.preferredDate,
        message: formData.message.trim() || undefined,
      });

      setSuccessBookingId(result.id);
      showToast('Booking request submitted successfully! We will contact you shortly.', 'success');

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        carModel: '',
        serviceName: services[0]?.name || '',
        preferredDate: '',
        message: '',
      });
    } catch (err: any) {
      setError(err?.message || 'Failed to submit booking request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-section" className="py-20 lg:py-28 bg-[#FAFAFA] border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-neutral-800 bg-white border border-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Concierge Booking
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Reserve Your Detailing Slot
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Fill out the consultation form below or connect directly via WhatsApp. We will confirm slot availability within 2 business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Booking Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-neutral-200/90 shadow-lg">
            {successBookingId ? (
              <div className="text-center py-10 space-y-4 animate-in fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-950 font-display">
                  Booking Request Received!
                </h3>
                <p className="text-neutral-600 max-w-md mx-auto text-sm leading-relaxed">
                  Thank you for entrusting your vehicle to Detail Studio. Our master detailer has received your inquiry (Ref: #{successBookingId.slice(-6)}) and will call you to confirm bay scheduling and paint inspection.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSuccessBookingId(null)}
                    className="px-6 py-2.5 rounded-xl bg-neutral-950 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-neutral-950 font-display">
                    Vehicle & Consultation Details
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    All fields marked with an asterisk are required.
                  </p>
                </div>

                {error && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Car Model */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                      Vehicle Make & Model *
                    </label>
                    <input
                      type="text"
                      name="carModel"
                      required
                      placeholder="e.g. BMW M3 / Thar Roxx / Creta"
                      value={formData.carModel}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Service Selection */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                      Desired Service *
                    </label>
                    <select
                      name="serviceName"
                      value={formData.serviceName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name} (₹{s.price.toLocaleString('en-IN')})
                        </option>
                      ))}
                      <option value="Custom Consultation / Not Sure">
                        Custom Consultation / Inspection Only
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Preferred Date */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                    />
                  </div>

                  {/* Optional Email */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                    Additional Notes / Current Paint Condition
                  </label>
                  <textarea
                    rows={3}
                    name="message"
                    placeholder="Mention specific areas of concern (e.g. swirl marks on hood, pet hair in back seat, water spots, etc.)..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 placeholder:text-neutral-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl font-bold text-white bg-neutral-950 hover:bg-neutral-800 shadow-md hover:shadow-lg disabled:opacity-60 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>{loading ? 'Submitting Request...' : 'Request a Booking'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Studio Contact & Location Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Info Box */}
            <div className="bg-white p-8 rounded-3xl border border-neutral-200/90 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-neutral-950 font-display">
                Studio Headquarters
              </h3>

              <div className="space-y-4 text-sm text-neutral-600">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-900 shrink-0">
                    <MapPin className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-900 block">Studio Location</span>
                    <span className="leading-relaxed text-xs">{INITIAL_SETTINGS.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-900 shrink-0">
                    <Phone className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-900 block">Phone & WhatsApp</span>
                    <a
                      href={`tel:${INITIAL_SETTINGS.phone}`}
                      className="text-xs hover:text-neutral-950 transition-colors block"
                    >
                      {INITIAL_SETTINGS.phone}
                    </a>
                    <a
                      href={`https://wa.me/${INITIAL_SETTINGS.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1 mt-0.5"
                    >
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-900 shrink-0">
                    <Mail className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-900 block">Concierge Email</span>
                    <a
                      href={`mailto:${INITIAL_SETTINGS.email}`}
                      className="text-xs hover:text-neutral-950 transition-colors"
                    >
                      {INITIAL_SETTINGS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-900 shrink-0">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <span className="font-bold text-neutral-900 block">Operating Hours</span>
                    <span className="text-xs">{INITIAL_SETTINGS.openingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map Visual Placeholder */}
            <div className="bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-sm">
              <div className="relative h-56 bg-neutral-100 flex flex-col items-center justify-center p-6 text-center">
                {/* Stylized vector map grid background */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 space-y-2">
                  <div className="w-12 h-12 rounded-full bg-neutral-950 text-amber-400 flex items-center justify-center mx-auto shadow-md">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <h4 className="text-sm font-bold text-neutral-950">
                    Detail Studio Showroom Bay
                  </h4>
                  <p className="text-xs text-neutral-500 max-w-xs">
                    Located inside Apex Motorpark, Avenue Road. Secured parking & private client lounge with espresso bar.
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 hover:underline pt-1"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
