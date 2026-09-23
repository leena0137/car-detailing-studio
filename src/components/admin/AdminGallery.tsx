import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  Upload,
  CheckCircle2,
  XCircle,
  Sparkles,
  Tag,
  AlertTriangle,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useGallery } from '../../hooks/useGallery';
import { GalleryItem } from '../../types';
import { Modal } from '../common/Modal';
import { ImageUploaderModal } from '../common/ImageUploaderModal';
import { useToast } from '../common/Toast';

export const AdminGallery: React.FC = () => {
  const {
    gallery,
    loading,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    toggleGalleryItemStatus,
    reorderGallery,
  } = useGallery();

  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<GalleryItem | null>(null);
  const [showImageUploader, setShowImageUploader] = useState(false);

  // Form fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Sports Cars');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [active, setActive] = useState(true);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setTitle('');
    setCategory('Sports Cars');
    setDescription('');
    setImageUrl('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=85');
    setActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setDescription(item.description || '');
    setImageUrl(item.imageUrl);
    setActive(item.active);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      showToast('Title and image URL are required', 'error');
      return;
    }

    if (editingItem) {
      await updateGalleryItem(editingItem.id, {
        title: title.trim(),
        category,
        description: description.trim() || undefined,
        imageUrl,
        active,
      });
      showToast('Gallery image updated', 'success');
    } else {
      await addGalleryItem({
        title: title.trim(),
        category,
        description: description.trim() || undefined,
        imageUrl,
        active,
      });
      showToast('Gallery image added', 'success');
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    await deleteGalleryItem(itemToDelete.id);
    showToast('Photo removed from gallery', 'info');
    setItemToDelete(null);
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;

    const orderedIds = gallery.map((g) => g.id);
    const temp = orderedIds[index];
    orderedIds[index] = orderedIds[targetIndex];
    orderedIds[targetIndex] = temp;

    await reorderGallery(orderedIds);
    showToast('Gallery order updated', 'info');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
            Portfolio Gallery Management
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Add automotive photography, configure categories, reorder showcase items, or toggle visibility.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 shadow-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Upload New Photo</span>
        </button>
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {gallery.map((item, index) => (
          <div
            key={item.id}
            id={`admin_gallery_${item.id}`}
            className="bg-white rounded-2xl border border-neutral-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group"
          >
            <div>
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden border-b border-neutral-100">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                />

                <div className="absolute top-3 left-3">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/95 text-neutral-900 shadow-sm">
                    {item.category}
                  </span>
                </div>

                {/* Reorder Buttons inside thumbnail */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-md rounded-lg p-0.5 text-white">
                  <button
                    onClick={() => handleMove(index, 'up')}
                    disabled={index === 0}
                    title="Move earlier"
                    className="p-1 hover:text-amber-400 disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleMove(index, 'down')}
                    disabled={index === gallery.length - 1}
                    title="Move later"
                    className="p-1 hover:text-amber-400 disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 space-y-1">
                <h3 className="text-sm font-bold text-neutral-950 truncate">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-xs text-neutral-500 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-3 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between">
              <button
                onClick={() => toggleGalleryItemStatus(item.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                  item.active
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-neutral-200/60 text-neutral-600 border border-neutral-300'
                }`}
              >
                {item.active ? 'Active' : 'Hidden'}
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(item)}
                  title="Edit details"
                  className="p-1.5 text-neutral-500 hover:text-neutral-950 rounded-lg hover:bg-neutral-200/70"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete(item)}
                  title="Delete image"
                  className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Gallery Item' : 'Upload New Gallery Photo'}
        maxWidth="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Title / Vehicle Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Porsche 911 GT3 RS Ceramic Finish"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
            >
              <option value="Luxury Cars">Luxury Cars</option>
              <option value="Sports Cars">Sports Cars</option>
              <option value="SUVs">SUVs</option>
              <option value="Ceramic Coating">Ceramic Coating</option>
              <option value="Paint Correction">Paint Correction</option>
              <option value="Interior Detailing">Interior Detailing</option>
              <option value="Detailing Process">Detailing Process</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Description (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Multi-stage paint correction followed by 2 coats of 9H matrix"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Photo & Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Photo URL *
            </label>
            <div className="flex items-center gap-3">
              <div className="w-16 h-12 rounded-lg bg-neutral-200 overflow-hidden shrink-0 border border-neutral-300">
                <img src={imageUrl} alt="preview" className="w-full h-full object-cover" />
              </div>
              <input
                type="url"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
              />
              <button
                type="button"
                onClick={() => setShowImageUploader(true)}
                className="px-3 py-2 text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 rounded-xl shrink-0"
              >
                Upload
              </button>
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-4 h-4 rounded text-neutral-950 focus:ring-neutral-950"
              />
              <span className="text-xs font-bold text-neutral-800">
                Visible in Public Automotive Gallery
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 rounded-xl shadow-sm"
            >
              {editingItem ? 'Save Changes' : 'Add to Gallery'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Image Uploader */}
      <ImageUploaderModal
        isOpen={showImageUploader}
        onClose={() => setShowImageUploader(false)}
        title="Upload Gallery Image"
        sectionName="gallery"
        currentImageUrl={imageUrl}
        onSave={(url) => setImageUrl(url)}
      />

      {/* Delete Confirmation */}
      <Modal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        title="Remove Photo from Gallery?"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-neutral-600">
            Are you sure you want to remove <strong>"{itemToDelete?.title}"</strong> from the public gallery?
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setItemToDelete(null)}
              className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm"
            >
              Confirm Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
