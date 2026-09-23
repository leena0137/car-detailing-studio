import React, { useState, useEffect, useRef } from 'react';
import { Modal } from '../common/Modal';
import {
  Plus,
  X,
  Upload,
  Check,
  AlertCircle,
  Sparkles,
  Image as ImageIcon,
  CheckCircle2,
  FolderOpen,
  Info,
} from 'lucide-react';
import { Service } from '../../types';
import { ImageUploaderModal } from '../common/ImageUploaderModal';
import {
  normalizeImageUrl,
  PRESET_STUDIO_IMAGES,
  FALLBACK_SERVICE_IMAGE,
  NormalizedImageResult,
} from '../../utils/imageUrl';

interface ServiceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceToEdit?: Service | null;
  onSave: (serviceData: any) => Promise<void> | void;
}

export const ServiceFormModal: React.FC<ServiceFormModalProps> = ({
  isOpen,
  onClose,
  serviceToEdit,
  onSave,
}) => {
  const isEditing = !!serviceToEdit;

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Paint Protection');
  const [price, setPrice] = useState<number>(15000);
  const [duration, setDuration] = useState('2 Days');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [conversionInfo, setConversionInfo] = useState<NormalizedImageResult | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [featureInput, setFeatureInput] = useState('');
  const [active, setActive] = useState(true);
  const [featured, setFeatured] = useState(false);

  const [showImageUploader, setShowImageUploader] = useState(false);
  const [showPresetPicker, setShowPresetPicker] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const directFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (serviceToEdit) {
      setName(serviceToEdit.name);
      setCategory(serviceToEdit.category);
      setPrice(serviceToEdit.price);
      setDuration(serviceToEdit.duration);
      setShortDescription(serviceToEdit.shortDescription);
      setFullDescription(serviceToEdit.fullDescription || serviceToEdit.shortDescription);

      const normalized = normalizeImageUrl(serviceToEdit.imageUrl);
      setImageUrl(normalized.url);
      setConversionInfo(normalized.isConverted ? normalized : null);

      setFeatures(serviceToEdit.features || []);
      setActive(serviceToEdit.active);
      setFeatured(serviceToEdit.featured);
    } else {
      // Default new service state
      setName('');
      setCategory('Paint Protection');
      setPrice(12000);
      setDuration('1-2 Days');
      setShortDescription('');
      setFullDescription('');
      setImageUrl(FALLBACK_SERVICE_IMAGE);
      setConversionInfo(null);
      setFeatures([
        'Multi-stage surface decontamination',
        'Machine gloss refinement',
        'Hydrophobic protective seal',
      ]);
      setActive(true);
      setFeatured(false);
    }
    setError(null);
    setShowPresetPicker(false);
  }, [serviceToEdit, isOpen]);

  const handleImageUrlChange = (value: string) => {
    setError(null);
    if (!value.trim()) {
      setImageUrl('');
      setConversionInfo(null);
      return;
    }

    const normalized = normalizeImageUrl(value);
    setImageUrl(normalized.url);
    if (normalized.isConverted || normalized.isGoogleLink) {
      setConversionInfo(normalized);
    } else {
      setConversionInfo(null);
    }
  };

  const handleDirectFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        setError('File exceeds 10MB limit. Please choose a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
          setConversionInfo(null);
          setError(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddFeature = () => {
    if (!featureInput.trim()) return;
    setFeatures((prev) => [...prev, featureInput.trim()]);
    setFeatureInput('');
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Service name is required.');
      return;
    }
    if (!price || price <= 0) {
      setError('Please provide a valid price in INR.');
      return;
    }
    if (!duration.trim()) {
      setError('Duration is required (e.g. 2 Days, 5-6 Hours).');
      return;
    }
    if (!shortDescription.trim()) {
      setError('Please enter a brief summary description for cards.');
      return;
    }
    if (!imageUrl.trim()) {
      setError('Service image is required.');
      return;
    }

    try {
      setSaving(true);
      const normalized = normalizeImageUrl(imageUrl);
      const payload = {
        name: name.trim(),
        category: category.trim(),
        price: Number(price),
        duration: duration.trim(),
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim() || shortDescription.trim(),
        imageUrl: normalized.url || imageUrl.trim(),
        features,
        active,
        featured,
      };

      await onSave(payload);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={isEditing ? `Edit Service: ${serviceToEdit?.name}` : 'Add New Detailing Service'}
        subtitle="Manage public pricing, duration, features, and imagery"
        maxWidth="2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Service Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Service Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ceramic Coating"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
              />
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
              >
                <option value="Paint Protection">Paint Protection</option>
                <option value="Paint Restoration">Paint Restoration</option>
                <option value="Paint Enhancement">Paint Enhancement</option>
                <option value="Interior Care">Interior Care</option>
                <option value="Exterior Care">Exterior Care</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Price */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Price (INR ₹) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="100"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
              />
            </div>

            {/* Duration */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Estimated Duration *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 2 Days, 5–6 Hours"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Short Description */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Short Description (Card Summary) *
            </label>
            <input
              type="text"
              required
              placeholder="A one-line punchy description of this detailing package..."
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
            />
          </div>

          {/* Full Description */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Full Description (Dedicated Service Details Page)
            </label>
            <textarea
              rows={3}
              placeholder="Elaborate on the scientific process, products used, and paint safety precautions..."
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Service Image preview & replace */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Service Cover Image *
              </label>
              <button
                type="button"
                onClick={() => setShowPresetPicker(!showPresetPicker)}
                className="text-[11px] font-semibold text-amber-700 hover:text-amber-800 flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{showPresetPicker ? 'Hide Presets' : 'Pick from Studio Presets'}</span>
              </button>
            </div>

            {/* Presets Tray if toggled */}
            {showPresetPicker && (
              <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-2xl space-y-2">
                <span className="text-[11px] font-bold text-neutral-600 block">
                  Click any studio photo to use for this service:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PRESET_STUDIO_IMAGES.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        handleImageUrlChange(preset.url);
                        setShowPresetPicker(false);
                      }}
                      className="group relative rounded-lg overflow-hidden aspect-[4/3] border border-neutral-200 hover:border-neutral-900 transition-all text-left"
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-1.5 flex items-end">
                        <span className="text-[9px] font-bold text-white leading-tight line-clamp-1">
                          {preset.name}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 bg-neutral-50 border border-neutral-200 rounded-2xl">
              {/* Image thumbnail with hover overlay */}
              <div
                onClick={() => setShowImageUploader(true)}
                className="group/thumb relative w-24 h-16 rounded-xl overflow-hidden bg-neutral-900 shrink-0 border border-neutral-300 cursor-pointer shadow-sm"
                title="Click to open image uploader"
              >
                <img
                  src={imageUrl || FALLBACK_SERVICE_IMAGE}
                  alt="Service preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_SERVICE_IMAGE;
                  }}
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/thumb:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition-opacity">
                  Change
                </div>
              </div>

              {/* URL & Link Input */}
              <div className="flex-1 min-w-0 space-y-1">
                <input
                  type="text"
                  placeholder="Paste direct URL or Google Drive link..."
                  value={imageUrl}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <div className="flex items-center justify-between text-[10px] text-neutral-500">
                  <span>Supports direct URLs, Google Drive links & Google images</span>
                  {imageUrl.startsWith('data:') && (
                    <span className="text-emerald-700 font-semibold">Local uploaded image</span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowImageUploader(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-neutral-800 bg-white border border-neutral-300 hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload / Replace</span>
                </button>
              </div>
            </div>

            {/* Google Drive conversion confirmation */}
            {conversionInfo?.isConverted && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold text-[11px]">
                  {conversionInfo.type === 'google-drive'
                    ? 'Google Drive link automatically converted into direct high-speed image stream!'
                    : conversionInfo.type === 'google-search'
                    ? 'Extracted direct image source from Google search!'
                    : 'Link converted for direct web display!'}
                </span>
              </div>
            )}
          </div>

          {/* Features Builder */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Included Features & Procedures
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. 9H certified nano-ceramic application"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
                className="flex-1 px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-3 py-2 bg-neutral-900 text-white rounded-xl text-xs font-bold hover:bg-neutral-800 transition-colors"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 max-h-36 overflow-y-auto">
              {features.map((f, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-neutral-100 text-neutral-800 border border-neutral-200"
                >
                  <span>{f}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(index)}
                    className="text-neutral-400 hover:text-neutral-700"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Active & Featured Toggles */}
          <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-neutral-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-4 h-4 rounded text-neutral-950 focus:ring-neutral-950"
              />
              <span className="text-xs font-bold text-neutral-800">
                Active on Public Website
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
              />
              <span className="text-xs font-bold text-neutral-800 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Featured Service
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2.5 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 rounded-xl shadow-sm transition-all disabled:opacity-50"
            >
              <Check className="w-3.5 h-3.5 text-amber-400" />
              <span>{saving ? 'Saving...' : isEditing ? 'Update Service' : 'Create Service'}</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* Image Uploader Submodal */}
      <ImageUploaderModal
        isOpen={showImageUploader}
        onClose={() => setShowImageUploader(false)}
        title="Change Service Cover Photo"
        sectionName="services"
        currentImageUrl={imageUrl}
        onSave={(newUrl) => handleImageUrlChange(newUrl)}
      />
    </>
  );
};
