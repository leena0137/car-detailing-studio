import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Calendar, CheckCircle2, AlertCircle, Send, Sparkles } from 'lucide-react';
import { Service } from '../../types';
import { createBooking } from '../../services/bookingApi';
import { useToast } from '../common/Toast';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: Service[];
  prefilledService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  services,
  prefilledService,
}) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    carModel: '',
    serviceName: prefilledService || (services[0]?.name ?? 'Ceramic Coating'),
    preferredDate: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, serviceName: prefilledService }));
    } else if (services.length > 0) {
      setFormData((prev) => ({ ...prev, serviceName: services[0].name }));
    }
  }, [prefilledService, services, isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.carModel.trim()) {
      setError('Please fill out all required fields marked with *');
      return;
    }

    try {
      setLoading(true);
      const matched = services.find((s) => s.name === formData.serviceName);
      await createBooking({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        carModel: formData.carModel.trim(),
        serviceId: matched?.id || 'quick_booking',
        serviceName: formData.serviceName,
        preferredDate: formData.preferredDate || new Date().toISOString().split('T')[0],
        message: formData.message.trim() || undefined,
      });

      setSubmitted(true);
      showToast('Booking request received! Our studio concierge will call you.', 'success');
    } catch (err: any) {
      setError(err?.message || 'Failed to submit booking request.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      title={submitted ? 'Booking Confirmed' : 'Book a Detailing Service'}
      subtitle={
        submitted
          ? 'We have reserved your appointment request'
          : 'Select your preferred service and schedule a consultation slot'
      }
      maxWidth="lg"
    >
      {submitted ? (
        <div className="text-center py-8 space-y-4">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-neutral-950 font-display">
            Request Received
          </h3>
          <p className="text-sm text-neutral-600 max-w-sm mx-auto leading-relaxed">
            Thank you, <strong>{formData.name}</strong>. Our team will verify bay availability for your <strong>{formData.carModel}</strong> and contact you directly.
          </p>
          <div className="pt-2">
            <button
              onClick={handleResetAndClose}
              className="px-6 py-2.5 rounded-xl bg-neutral-950 text-white text-xs font-bold hover:bg-neutral-800 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Vikram Seth"
                value={formData.name}
                onChange={handleChange}
                name="name"
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                name="phone"
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Car Make & Model *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Porsche Macan GTS"
                value={formData.carModel}
                onChange={handleChange}
                name="carModel"
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Select Service *
              </label>
              <select
                value={formData.serviceName}
                onChange={handleChange}
                name="serviceName"
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} (₹{s.price.toLocaleString('en-IN')})
                  </option>
                ))}
                <option value="Custom Consultation">Custom Inspection</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Preferred Date *
            </label>
            <input
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              value={formData.preferredDate}
              onChange={handleChange}
              name="preferredDate"
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Notes / Special Requests (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="Any specific surface scratches, pet hair, or delivery date constraints..."
              value={formData.message}
              onChange={handleChange}
              name="message"
              className="w-full px-3.5 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-100">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 rounded-xl shadow-sm transition-all disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5 text-amber-400" />
              <span>{loading ? 'Submitting...' : 'Confirm Request'}</span>
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
