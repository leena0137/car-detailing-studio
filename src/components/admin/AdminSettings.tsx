import React, { useState, useEffect } from 'react';
import {
  Save,
  RotateCcw,
  Building,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { StudioSettings } from '../../types';
import { getSettings, updateSettings, resetAllData } from '../../services/storage';
import { Modal } from '../common/Modal';
import { useToast } from '../common/Toast';

export const AdminSettings: React.FC = () => {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<StudioSettings | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  if (!settings) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => (prev ? { ...prev, [name]: value } : null));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      setSaving(true);
      await updateSettings(settings);
      showToast('Studio settings saved successfully!', 'success');
    } catch (err: any) {
      showToast(err?.message || 'Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmFullReset = () => {
    resetAllData();
    setSettings(getSettings());
    setShowResetModal(false);
    showToast('All services, images, and settings reset to factory demo defaults!', 'info');
    // Reload page to refresh all active hooks smoothly
    setTimeout(() => {
      window.location.reload();
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
          Studio Settings
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Configure business contact info, location, working hours, and social channels.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Studio Info */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200/90 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-neutral-100">
            <Building className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
              Studio Identity & Branding
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Studio Brand Name
              </label>
              <input
                type="text"
                name="studioName"
                value={settings.studioName}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Tagline / Slogan
              </label>
              <input
                type="text"
                name="tagline"
                value={settings.tagline}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Contact & Hours */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200/90 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-neutral-100">
            <Phone className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
              Contact Concierge & Operating Bay
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Phone Number
              </label>
              <input
                type="text"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                WhatsApp Hotline
              </label>
              <input
                type="text"
                name="whatsapp"
                value={settings.whatsapp}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Full Physical Address
              </label>
              <input
                type="text"
                name="address"
                value={settings.address}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Working Hours
              </label>
              <input
                type="text"
                name="openingHours"
                value={settings.openingHours}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200/90 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-neutral-100">
            <Instagram className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
              Social Media Profiles
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Instagram URL
              </label>
              <input
                type="url"
                name="instagramUrl"
                value={settings.instagramUrl}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Facebook URL
              </label>
              <input
                type="url"
                name="facebookUrl"
                value={settings.facebookUrl}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                YouTube URL
              </label>
              <input
                type="url"
                name="youtubeUrl"
                value={settings.youtubeUrl}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons & Danger Zone */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore All Demo Data</span>
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 shadow-sm transition-all"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>{saving ? 'Saving Settings...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset All Studio Data?"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <p className="leading-relaxed">
              This will restore all default services, images, gallery items, testimonials, and settings back to their factory demo state. Any custom services or replaced images will be overwritten.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setShowResetModal(false)}
              className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmFullReset}
              className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm"
            >
              Reset Everything
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
