import { useState, useEffect, useCallback } from 'react';
import { WebsiteImage } from '../types';
import {
  getWebsiteImages,
  getWebsiteImage,
  updateWebsiteImage,
  deleteWebsiteImage,
  uploadWebsiteImage,
  FALLBACK_IMAGE_URL,
} from '../services/imageApi';
import { subscribeToStore } from '../services/storage';
import { INITIAL_WEBSITE_IMAGES } from '../services/initialData';

export function useWebsiteImages() {
  const [images, setImages] = useState<WebsiteImage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadImages = useCallback(async () => {
    try {
      const data = await getWebsiteImages();
      setImages(data);
    } catch (err) {
      console.error('Failed to load website images:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadImages();
    const unsubscribe = subscribeToStore(() => {
      loadImages();
    });
    return unsubscribe;
  }, [loadImages]);

  const getImage = useCallback(
    (key: string): WebsiteImage | undefined => {
      return images.find((img) => img.key === key);
    },
    [images]
  );

  const getImageUrl = useCallback(
    (key: string, customFallback: string = FALLBACK_IMAGE_URL): string => {
      const found = images.find((img) => img.key === key);
      if (!found || !found.imageUrl || found.imageUrl.trim() === '') {
        return customFallback;
      }
      return found.imageUrl;
    },
    [images]
  );

  const resetImageToDefault = async (key: string): Promise<void> => {
    const defaultImg = INITIAL_WEBSITE_IMAGES.find((img) => img.key === key);
    if (defaultImg) {
      await updateWebsiteImage(key, {
        imageUrl: defaultImg.imageUrl,
        storagePath: defaultImg.storagePath,
      });
    }
  };

  return {
    images,
    loading,
    getImage,
    getImageUrl,
    updateImage: updateWebsiteImage,
    deleteImage: deleteWebsiteImage,
    resetImageToDefault,
    uploadImage: uploadWebsiteImage,
    refresh: loadImages,
  };
}
