import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  Star,
  Sparkles,
  Upload,
  Quote,
} from 'lucide-react';
import { useTestimonials } from '../../hooks/useTestimonials';
import { Testimonial } from '../../types';
import { Modal } from '../common/Modal';
import { ImageUploaderModal } from '../common/ImageUploaderModal';
import { useToast } from '../common/Toast';

export const AdminTestimonials: React.FC = () => {
  const {
    testimonials,
    loading,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    toggleTestimonialStatus,
  } = useTestimonials();

  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Testimonial | null>(null);
  const [itemToDelete, setItemToDelete] = useState<Testimonial | null>(null);
  const [showImageUploader, setShowImageUploader] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [service, setService] = useState('Ceramic Coating');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [active, setActive] = useState(true);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setName('');
    setVehicleModel('');
    setService('Ceramic Coating');
    setRating(5);
    setReview('');
    setPhotoUrl('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80');
    setActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (t: Testimonial) => {
    setEditingItem(t);
    setName(t.name);
    setVehicleModel(t.vehicleModel || '');
    setService(t.service);
    setRating(t.rating);
    setReview(t.review);
    setPhotoUrl(t.photoUrl);
    setActive(t.active);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) {
      showToast('Name and review content are required', 'error');
      return;
    }

    if (editingItem) {
      await updateTestimonial(editingItem.id, {
        name: name.trim(),
        vehicleModel: vehicleModel.trim() || undefined,
        service: service.trim(),
        rating,
        review: review.trim(),
        photoUrl: photoUrl.trim(),
        active,
      });
      showToast('Testimonial updated', 'success');
    } else {
      await addTestimonial({
        name: name.trim(),
        vehicleModel: vehicleModel.trim() || undefined,
        service: service.trim(),
        rating,
        review: review.trim(),
        photoUrl: photoUrl.trim(),
        active,
      });
      showToast('Testimonial created', 'success');
    }
    setIsModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    await deleteTestimonial(itemToDelete.id);
    showToast('Testimonial removed', 'info');
    setItemToDelete(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
            Customer Testimonials
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Manage verified client reviews, vehicle badges, star ratings, and owner avatars.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 shadow-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.id}
            id={`admin_testimonial_${t.id}`}
            className="bg-white rounded-2xl border border-neutral-200/90 shadow-sm p-5 flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
          >
            <div className="space-y-3">
              {/* Rating & Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating ? 'text-amber-500 fill-amber-500' : 'text-neutral-200'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => toggleTestimonialStatus(t.id)}
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    t.active
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-neutral-100 text-neutral-500 border border-neutral-200'
                  }`}
                >
                  {t.active ? 'Active' : 'Disabled'}
                </button>
              </div>

              {/* Review Text */}
              <p className="text-xs text-neutral-700 leading-relaxed italic line-clamp-3">
                "{t.review}"
              </p>
            </div>

            {/* Author info & Actions */}
            <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <img
                  src={t.photoUrl}
                  alt={t.name}
                  className="w-9 h-9 rounded-full object-cover border border-neutral-200 shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-neutral-900 truncate">{t.name}</h4>
                  <p className="text-[10px] text-amber-700 font-semibold truncate">
                    {t.service} {t.vehicleModel ? `• ${t.vehicleModel}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(t)}
                  className="p-1.5 text-neutral-500 hover:text-neutral-950 rounded-lg hover:bg-neutral-100"
                  title="Edit testimonial"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setItemToDelete(t)}
                  className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                  title="Delete testimonial"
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
        title={editingItem ? 'Edit Testimonial' : 'Add Client Testimonial'}
        maxWidth="md"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Customer Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Vehicle Model
              </label>
              <input
                type="text"
                placeholder="e.g. BMW M3 G80"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
                Service Received
              </label>
              <input
                type="text"
                placeholder="e.g. Ceramic Coating"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Rating (1 to 5 Stars)
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating ? 'text-amber-500 fill-amber-500' : 'text-neutral-200'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-neutral-700 ml-2">{rating} Stars</span>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Review Content *
            </label>
            <textarea
              rows={3}
              required
              placeholder="What did the client say about our workmanship, shine, and care?"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Customer Photo URL
            </label>
            <div className="flex items-center gap-3">
              <img
                src={photoUrl}
                alt="preview"
                className="w-10 h-10 rounded-full object-cover border border-neutral-300 shrink-0"
              />
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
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
                Display on Public Testimonials Section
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
              Save Testimonial
            </button>
          </div>
        </form>
      </Modal>

      {/* Image Uploader */}
      <ImageUploaderModal
        isOpen={showImageUploader}
        onClose={() => setShowImageUploader(false)}
        title="Upload Customer Photo"
        sectionName="testimonials"
        currentImageUrl={photoUrl}
        onSave={(url) => setPhotoUrl(url)}
      />

      {/* Delete Confirmation */}
      <Modal
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        title="Delete Testimonial?"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-neutral-600">
            Are you sure you want to remove the review from <strong>"{itemToDelete?.name}"</strong>?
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
