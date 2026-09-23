import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Clock,
  Tag,
  AlertTriangle,
  Camera,
  Image as ImageIcon,
} from 'lucide-react';
import { useServices } from '../../hooks/useServices';
import { Service } from '../../types';
import { ServiceFormModal } from './ServiceFormModal';
import { Modal } from '../common/Modal';
import { ImageUploaderModal } from '../common/ImageUploaderModal';
import { useToast } from '../common/Toast';
import { normalizeImageUrl, FALLBACK_SERVICE_IMAGE } from '../../utils/imageUrl';

export const AdminServices: React.FC = () => {
  const {
    services,
    loading,
    addService,
    updateService,
    deleteService,
    toggleServiceStatus,
    toggleServiceFeatured,
    reorderServices,
  } = useServices();

  const { showToast } = useToast();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'active' | 'inactive'>('All');
  const [sortBy, setSortBy] = useState<'order' | 'name' | 'price-asc' | 'price-desc' | 'newest'>('order');

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [serviceToEdit, setServiceToEdit] = useState<Service | null>(null);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);
  const [serviceToChangePhoto, setServiceToChangePhoto] = useState<Service | null>(null);

  // Available categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    services.forEach((s) => set.add(s.category));
    return ['All', ...Array.from(set)];
  }, [services]);

  // Filtered and sorted services
  const processedServices = useMemo(() => {
    let list = [...services];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (categoryFilter !== 'All') {
      list = list.filter((s) => s.category === categoryFilter);
    }

    // Status filter
    if (statusFilter === 'active') {
      list = list.filter((s) => s.active);
    } else if (statusFilter === 'inactive') {
      list = list.filter((s) => !s.active);
    }

    // Sort
    if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      // Natural order
      list.sort((a, b) => a.order - b.order);
    }

    return list;
  }, [services, searchQuery, categoryFilter, statusFilter, sortBy]);

  // Handle reordering up/down
  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= services.length) return;

    const orderedIds = services.map((s) => s.id);
    const temp = orderedIds[index];
    orderedIds[index] = orderedIds[targetIndex];
    orderedIds[targetIndex] = temp;

    await reorderServices(orderedIds);
    showToast('Service order updated', 'info');
  };

  const handleOpenAdd = () => {
    setServiceToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (service: Service) => {
    setServiceToEdit(service);
    setIsFormOpen(true);
  };

  const handleSaveService = async (formData: any) => {
    if (serviceToEdit) {
      await updateService(serviceToEdit.id, formData);
      showToast(`Updated "${formData.name}" successfully`, 'success');
    } else {
      await addService(formData);
      showToast(`Created "${formData.name}" successfully`, 'success');
    }
  };

  const handleConfirmDelete = async () => {
    if (!serviceToDelete) return;
    await deleteService(serviceToDelete.id);
    showToast(`Deleted "${serviceToDelete.name}"`, 'info');
    setServiceToDelete(null);
  };

  const handleSaveServicePhoto = async (newUrl: string) => {
    if (!serviceToChangePhoto) return;
    try {
      const normalized = normalizeImageUrl(newUrl);
      await updateService(serviceToChangePhoto.id, { imageUrl: normalized.url });
      showToast(`Updated photo for "${serviceToChangePhoto.name}"`, 'success');
      setServiceToChangePhoto(null);
    } catch (err: any) {
      showToast(err?.message || 'Failed to update service photo', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
            Services Management
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Configure detailing packages, live pricing, durations, order, and public visibility.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 shadow-sm transition-all shrink-0"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-neutral-200/90 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-950 transition-all"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-800 focus:bg-white focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  Category: {c}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-800 focus:bg-white focus:outline-none"
            >
              <option value="All">Status: All Statuses</option>
              <option value="active">Status: Active Only</option>
              <option value="inactive">Status: Inactive Only</option>
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs text-neutral-800 focus:bg-white focus:outline-none"
            >
              <option value="order">Sort: Custom Display Order</option>
              <option value="name">Sort: Service Name (A-Z)</option>
              <option value="price-asc">Sort: Price (Low to High)</option>
              <option value="price-desc">Sort: Price (High to Low)</option>
              <option value="newest">Sort: Newest First</option>
            </select>
          </div>
        </div>

        {/* Counter readout */}
        <div className="flex items-center justify-between text-xs text-neutral-500 pt-1 border-t border-neutral-100">
          <span>
            Showing <strong className="text-neutral-900">{processedServices.length}</strong> of{' '}
            {services.length} services
          </span>
          {sortBy === 'order' && (
            <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-medium">
              ↕ Reorder using the Up/Down buttons below
            </span>
          )}
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4 w-16 text-center">Order</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4 text-center">Featured</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {processedServices.length > 0 ? (
                processedServices.map((service, index) => (
                  <tr
                    key={service.id}
                    className="hover:bg-neutral-50/80 transition-colors group"
                  >
                    {/* Order buttons */}
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => handleMove(index, 'up')}
                          disabled={index === 0 || sortBy !== 'order'}
                          title="Move up"
                          className="p-1 text-neutral-400 hover:text-neutral-900 disabled:opacity-25"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMove(index, 'down')}
                          disabled={index === processedServices.length - 1 || sortBy !== 'order'}
                          title="Move down"
                          className="p-1 text-neutral-400 hover:text-neutral-900 disabled:opacity-25"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* Service Info (Thumbnail + Name) */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          onClick={() => setServiceToChangePhoto(service)}
                          className="relative group/thumb cursor-pointer w-12 h-12 rounded-lg overflow-hidden bg-neutral-900 shrink-0 border border-neutral-200 shadow-sm"
                          title="Click to change service photo"
                        >
                          <img
                            src={normalizeImageUrl(service.imageUrl).url || FALLBACK_SERVICE_IMAGE}
                            alt={service.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform"
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_SERVICE_IMAGE;
                            }}
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/thumb:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
                            <Camera className="w-4 h-4 text-amber-400" />
                            <span className="text-[8px] font-bold mt-0.5 uppercase tracking-tighter">Edit</span>
                          </div>
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-neutral-900 text-sm truncate max-w-xs">
                            {service.name}
                          </h4>
                          <p className="text-[11px] text-neutral-500 truncate max-w-xs">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-neutral-100 text-neutral-700">
                        <Tag className="w-2.5 h-2.5 text-neutral-400" />
                        {service.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-3 px-4 font-bold text-neutral-900">
                      ₹{service.price.toLocaleString('en-IN')}
                    </td>

                    {/* Duration */}
                    <td className="py-3 px-4 text-neutral-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-neutral-400" />
                        {service.duration}
                      </span>
                    </td>

                    {/* Featured toggle */}
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleServiceFeatured(service.id)}
                        className={`p-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          service.featured
                            ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                            : 'text-neutral-300 hover:text-neutral-600'
                        }`}
                        title={service.featured ? 'Featured on home' : 'Click to feature'}
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>
                    </td>

                    {/* Status switch */}
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => toggleServiceStatus(service.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                          service.active
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                            : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200 border border-neutral-200'
                        }`}
                      >
                        {service.active ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3 text-neutral-400" />
                            <span>Disabled</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Action buttons: Change Photo, Edit, Delete */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setServiceToChangePhoto(service)}
                          title="Change Service Photo"
                          className="p-1.5 text-neutral-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          <Camera className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(service)}
                          title="Edit Service"
                          className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setServiceToDelete(service)}
                          title="Delete Service"
                          className="p-1.5 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-neutral-500">
                    No services found matching the criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Service Modal */}
      <ServiceFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        serviceToEdit={serviceToEdit}
        onSave={handleSaveService}
      />

      {/* Quick Change Service Photo Modal */}
      <ImageUploaderModal
        isOpen={!!serviceToChangePhoto}
        onClose={() => setServiceToChangePhoto(null)}
        title={`Change Photo: ${serviceToChangePhoto?.name}`}
        sectionName="services"
        currentImageUrl={serviceToChangePhoto?.imageUrl || ''}
        onSave={handleSaveServicePhoto}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!serviceToDelete}
        onClose={() => setServiceToDelete(null)}
        title="Delete Detailing Service?"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <p className="leading-relaxed">
              Are you sure you want to permanently remove <strong>{serviceToDelete?.name}</strong>? This action cannot be undone. Customers will no longer see or book this service.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setServiceToDelete(null)}
              className="px-4 py-2 text-xs font-bold text-neutral-700 bg-white border border-neutral-300 rounded-xl hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm"
            >
              Confirm Deletion
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
