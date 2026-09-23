import React, { useState, useMemo } from 'react';
import {
  Upload,
  Image as ImageIcon,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Layers,
  AlertCircle,
  Check,
} from 'lucide-react';
import { useWebsiteImages } from '../../hooks/useWebsiteImages';
import { WebsiteImage, ImageSection } from '../../types';
import { ImageUploaderModal } from '../common/ImageUploaderModal';
import { Modal } from '../common/Modal';
import { useToast } from '../common/Toast';

export const AdminWebsiteImages: React.FC = () => {
  const { images, loading, updateImage, resetImageToDefault, getImageUrl } = useWebsiteImages();
  const { showToast } = useToast();

  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [activeImageToReplace, setActiveImageToReplace] = useState<WebsiteImage | null>(null);
  const [imageToReset, setImageToReset] = useState<WebsiteImage | null>(null);

  const sections: { id: ImageSection; label: string }[] = [
    { id: 'all', label: 'All Website Images' },
    { id: 'home', label: 'Home Page' },
    { id: 'services', label: 'Services' },
    { id: 'before_after', label: 'Before & After' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About Studio' },
    { id: 'process', label: 'Process' },
  ];

  const filteredImages = useMemo(() => {
    if (selectedSection === 'all') return images;
    return images.filter((img) => img.section === selectedSection);
  }, [images, selectedSection]);

  const handleSaveReplacedImage = async (newUrl: string) => {
    if (!activeImageToReplace) return;
    await updateImage(activeImageToReplace.key, { imageUrl: newUrl });
    showToast(`Updated image for "${activeImageToReplace.name}"`, 'success');
  };

  const handleConfirmReset = async () => {
    if (!imageToReset) return;
    await resetImageToDefault(imageToReset.key);
    showToast(`Reset "${imageToReset.name}" to studio default image`, 'info');
    setImageToReset(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
            Website Images
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Dynamically replace any hero banner, about visual, before/after slider photo, or CTA image across the public website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-neutral-500 bg-neutral-100 px-3 py-1.5 rounded-xl">
            {images.length} Configurable Slots
          </span>
        </div>
      </div>

      {/* Section Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {sections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setSelectedSection(sec.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedSection === sec.id
                ? 'bg-neutral-950 text-white shadow-sm'
                : 'bg-white text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 border border-neutral-200/80'
            }`}
          >
            {sec.label}
          </button>
        ))}
      </div>

      {/* Image Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((image) => (
          <div
            key={image.key}
            id={`image_slot_${image.key}`}
            className="bg-white rounded-2xl border border-neutral-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group"
          >
            <div>
              {/* Image Preview */}
              <div className="relative aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-100">
                <img
                  src={image.imageUrl}
                  alt={image.name}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/75 text-white backdrop-blur-md">
                    {image.section.replace('_', ' ')}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-neutral-600 bg-white/90 border border-neutral-200">
                    {image.key}
                  </span>
                </div>
              </div>

              {/* Meta information */}
              <div className="p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-950 font-display">
                  {image.name}
                </h3>
                {image.description && (
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {image.description}
                  </p>
                )}
                <div className="pt-2">
                  <span className="text-[10px] text-neutral-400 font-mono truncate block max-w-full">
                    {image.imageUrl}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions: Replace Image & Reset to Default */}
            <div className="p-4 bg-neutral-50/70 border-t border-neutral-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setImageToReset(image)}
                title="Reset to studio default image"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-neutral-600 hover:text-neutral-950 hover:bg-neutral-200/60 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                <span>Reset Default</span>
              </button>

              <button
                onClick={() => setActiveImageToReplace(image)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 transition-colors shadow-sm"
              >
                <Upload className="w-3.5 h-3.5 text-amber-400" />
                <span>Replace Image</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Replace Image Modal Component */}
      {activeImageToReplace && (
        <ImageUploaderModal
          isOpen={!!activeImageToReplace}
          onClose={() => setActiveImageToReplace(null)}
          title={`Replace Image: ${activeImageToReplace.name}`}
          sectionName={activeImageToReplace.section}
          currentImageUrl={activeImageToReplace.imageUrl}
          onSave={handleSaveReplacedImage}
        />
      )}

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={!!imageToReset}
        onClose={() => setImageToReset(null)}
        title="Reset Website Image?"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Are you sure you want to reset <strong>"{imageToReset?.name}"</strong> back to the original studio default photography?
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setImageToReset(null)}
              className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmReset}
              className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm"
            >
              Confirm Reset
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
