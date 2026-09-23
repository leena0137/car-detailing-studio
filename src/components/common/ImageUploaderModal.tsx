import React, { useState, useRef, useEffect } from 'react';
import { Modal } from './Modal';
import {
  Upload,
  Link as LinkIcon,
  Image as ImageIcon,
  AlertCircle,
  Check,
  Loader2,
  Sparkles,
  Info,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { uploadWebsiteImage } from '../../services/imageApi';
import {
  normalizeImageUrl,
  PRESET_STUDIO_IMAGES,
  FALLBACK_SERVICE_IMAGE,
  NormalizedImageResult,
} from '../../utils/imageUrl';

interface ImageUploaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  sectionName?: string;
  currentImageUrl?: string;
  onSave: (url: string) => Promise<void> | void;
}

export const ImageUploaderModal: React.FC<ImageUploaderModalProps> = ({
  isOpen,
  onClose,
  title = 'Replace Image',
  sectionName,
  currentImageUrl = '',
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'presets'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [urlInput, setUrlInput] = useState<string>('');
  const [conversionInfo, setConversionInfo] = useState<NormalizedImageResult | null>(null);
  const [fileDetails, setFileDetails] = useState<{ name: string; size: string; type: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize or reset when modal opens or currentImageUrl changes
  useEffect(() => {
    if (isOpen) {
      const normalized = normalizeImageUrl(currentImageUrl);
      setPreviewUrl(normalized.url);
      setUrlInput(currentImageUrl || '');
      setConversionInfo(normalized.isConverted ? normalized : null);
      setSelectedFile(null);
      setFileDetails(null);
      setError(null);
      setUploading(false);
      setUploadProgress(0);
      // Default to URL tab if there's an existing URL, or upload tab
      if (currentImageUrl && !currentImageUrl.startsWith('data:')) {
        setActiveTab('url');
      } else {
        setActiveTab('upload');
      }
    }
  }, [isOpen, currentImageUrl]);

  const handleClose = () => {
    setError(null);
    onClose();
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(2) + ' MB';
  };

  const processFile = (file: File) => {
    setError(null);
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setError('Invalid format. Please upload JPG, PNG, or WebP images only.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File exceeds 10MB limit. Please compress or choose another image.');
      return;
    }

    setSelectedFile(file);
    setFileDetails({
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type.split('/')[1]?.toUpperCase() || 'IMAGE',
    });

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
        setConversionInfo(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleUrlChange = (value: string) => {
    setUrlInput(value);
    setError(null);

    if (!value.trim()) {
      setPreviewUrl('');
      setConversionInfo(null);
      return;
    }

    const normalized = normalizeImageUrl(value);
    setPreviewUrl(normalized.url);
    if (normalized.isConverted || normalized.isGoogleLink) {
      setConversionInfo(normalized);
    } else {
      setConversionInfo(null);
    }
  };

  const handleSelectPreset = (presetUrl: string) => {
    setError(null);
    setUrlInput(presetUrl);
    setPreviewUrl(presetUrl);
    setSelectedFile(null);
    setFileDetails(null);
    setConversionInfo(null);
    setActiveTab('url');
  };

  const handleSave = async () => {
    try {
      setUploading(true);
      setError(null);

      let finalUrl = previewUrl;

      if (activeTab === 'upload' && selectedFile) {
        setUploadProgress(30);
        await new Promise((r) => setTimeout(r, 120));
        setUploadProgress(70);

        const result = await uploadWebsiteImage(selectedFile, sectionName || 'uploads');
        finalUrl = result.url;
        setUploadProgress(100);
      } else {
        if (!finalUrl || !finalUrl.trim()) {
          setError('Please provide an image URL or upload a file.');
          setUploading(false);
          return;
        }
        // Normalize one more time to ensure clean URL
        const normalized = normalizeImageUrl(finalUrl);
        finalUrl = normalized.url;
      }

      await onSave(finalUrl);
      handleClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to save image.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={title}
      subtitle={sectionName ? `Section: ${sectionName}` : 'Select or upload high-resolution automotive imagery'}
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Tab switch */}
        <div className="flex border-b border-neutral-200">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-2 pb-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'upload'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            Upload File
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`flex items-center gap-2 pb-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'url'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            Image URL / Google Link
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`flex items-center gap-2 pb-3 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === 'presets'
                ? 'border-amber-600 text-amber-600'
                : 'border-transparent text-neutral-400 hover:text-neutral-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Studio Presets
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
            <div className="space-y-1">
              <span className="font-semibold">{error}</span>
              {conversionInfo?.type === 'google-drive' && (
                <p className="text-neutral-600 font-normal">
                  Tip: In Google Drive, click "Share" on the file, change General access to <strong>"Anyone with the link"</strong> (Viewer), or use the "Upload File" tab above to upload the photo directly from your device.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Tab 1: Upload */}
        {activeTab === 'upload' && (
          <div className="space-y-4">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-amber-500 bg-amber-50/50'
                  : 'border-neutral-200 bg-neutral-50/70 hover:bg-neutral-100/60 hover:border-neutral-300'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileSelect}
              />
              <div className="w-12 h-12 mx-auto rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-700 mb-3 shadow-inner">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-neutral-900">
                Drag and drop your photo here, or <span className="text-amber-600 underline">browse files</span>
              </p>
              <p className="text-xs text-neutral-500 mt-1.5">
                Supports high-res JPG, PNG, and WebP up to 10MB
              </p>
            </div>

            {/* File info pill */}
            {fileDetails && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-xs">
                <div className="flex items-center gap-2 overflow-hidden">
                  <ImageIcon className="w-4 h-4 text-neutral-500 shrink-0" />
                  <span className="font-medium text-neutral-800 truncate">{fileDetails.name}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-neutral-500">
                  <span className="px-2 py-0.5 bg-neutral-200/80 rounded-md text-[10px] font-bold text-neutral-700">
                    {fileDetails.type}
                  </span>
                  <span>{fileDetails.size}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: URL & Google Link Converter */}
        {activeTab === 'url' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Direct Image URL or Google Drive Link
              </label>
              <input
                type="text"
                placeholder="Paste URL, Google Drive link, or image address..."
                value={urlInput}
                onChange={(e) => handleUrlChange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:border-transparent transition-all"
              />
            </div>

            {/* Google link conversion badge */}
            {conversionInfo?.isConverted && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold">
                    {conversionInfo.type === 'google-drive'
                      ? '✓ Google Drive link converted to direct image stream!'
                      : conversionInfo.type === 'google-search'
                      ? '✓ Extracted high-res image from Google search link!'
                      : '✓ Link formatted for direct image embed!'}
                  </span>
                  <p className="text-emerald-700 text-[11px] leading-relaxed">
                    {conversionInfo.hint}
                  </p>
                </div>
              </div>
            )}

            {/* Google Drive Instruction Guide */}
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-600 text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-neutral-900 text-[11px] uppercase tracking-wider">
                <Info className="w-3.5 h-3.5 text-neutral-500" />
                <span>Supported Links & Formats:</span>
              </div>
              <ul className="list-disc list-inside text-[11px] space-y-0.5 text-neutral-600">
                <li><strong>Google Drive:</strong> Paste standard sharing links (<code className="bg-neutral-200/60 px-1 py-0.5 rounded text-[10px]">drive.google.com/file/d/...</code>)</li>
                <li><strong>Google Search:</strong> Paste copied image addresses directly</li>
                <li><strong>Cloud CDNs:</strong> Unsplash, Imgur, Cloudinary, AWS S3, or private domains</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Presets Gallery */}
        {activeTab === 'presets' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-700 uppercase tracking-wider">
                Select from Studio Detailing Presets
              </span>
              <span className="text-[11px] text-neutral-500">
                Click any photo to select
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-64 overflow-y-auto pr-1">
              {PRESET_STUDIO_IMAGES.map((preset) => {
                const isSelected = previewUrl === preset.url;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.url)}
                    className={`group relative rounded-xl overflow-hidden aspect-[4/3] text-left border-2 transition-all ${
                      isSelected
                        ? 'border-amber-500 ring-2 ring-amber-500/30'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2 flex flex-col justify-end">
                      <span className="text-[10px] font-bold text-white line-clamp-1 leading-tight">
                        {preset.name}
                      </span>
                      <span className="text-[9px] text-amber-300 font-medium">
                        {preset.category}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 bg-amber-500 text-white rounded-full p-0.5 shadow">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Preview Box */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
            Image Preview
          </label>
          <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-200 flex items-center justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Upload preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={() => {
                  setError(
                    conversionInfo?.type === 'google-drive'
                      ? 'Failed to load preview from Google Drive. Please ensure the file is set to "Anyone with the link can view".'
                      : 'Failed to load image preview. Please verify URL or file.'
                  );
                }}
              />
            ) : (
              <div className="text-center p-6 text-neutral-400">
                <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-40 text-neutral-300" />
                <span className="text-xs font-medium">No image selected</span>
              </div>
            )}
          </div>
        </div>

        {/* Upload progress bar */}
        {uploading && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-neutral-600">
              <span>Applying image changes...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-neutral-900 transition-all duration-300 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-100">
          <button
            type="button"
            disabled={uploading}
            onClick={handleClose}
            className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={uploading || !previewUrl}
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-neutral-950 rounded-xl hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm transition-all"
          >
            {uploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Check className="w-3.5 h-3.5 text-amber-400" />
                <span>Apply Photo</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
};
