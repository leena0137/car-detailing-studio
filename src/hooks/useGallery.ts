import { useState, useEffect, useCallback } from 'react';
import { GalleryItem } from '../types';
import {
  getGallery,
  createGalleryImage as createGalleryApi,
  updateGalleryImage as updateGalleryApi,
  deleteGalleryImage as deleteGalleryApi,
  updateGalleryOrder as updateGalleryOrderApi,
} from '../services/galleryApi';
import { subscribeToStore } from '../services/storage';

export function useGallery() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadGallery = useCallback(async () => {
    try {
      const data = await getGallery();
      setGallery(data);
    } catch (err) {
      console.error('Failed to load gallery:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
    const unsubscribe = subscribeToStore(() => {
      loadGallery();
    });
    return unsubscribe;
  }, [loadGallery]);

  const activeGallery = gallery.filter((item) => item.active);

  const toggleGalleryItemStatus = async (id: string) => {
    const item = gallery.find((g) => g.id === id);
    if (!item) return;
    await updateGalleryApi(id, { active: !item.active });
  };

  return {
    gallery,
    activeGallery,
    loading,
    createItem: createGalleryApi,
    addGalleryItem: createGalleryApi,
    updateItem: updateGalleryApi,
    updateGalleryItem: updateGalleryApi,
    deleteItem: deleteGalleryApi,
    deleteGalleryItem: deleteGalleryApi,
    toggleGalleryItemStatus,
    reorderGallery: updateGalleryOrderApi,
    refresh: loadGallery,
  };
}
