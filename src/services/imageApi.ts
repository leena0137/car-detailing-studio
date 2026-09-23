import { WebsiteImage } from '../types';
import { getStoredWebsiteImages, saveStoredWebsiteImages } from './storage';

// Default graceful fallback placeholders if an image is removed
export const FALLBACK_IMAGE_URL = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';

export async function getWebsiteImages(): Promise<WebsiteImage[]> {
  return getStoredWebsiteImages();
}

export async function getWebsiteImage(key: string): Promise<WebsiteImage | null> {
  const images = await getWebsiteImages();
  return images.find((img) => img.key === key) || null;
}

export async function getWebsiteImageUrl(key: string, defaultFallback: string = FALLBACK_IMAGE_URL): Promise<string> {
  const image = await getWebsiteImage(key);
  if (!image || !image.imageUrl || image.imageUrl.trim() === '') {
    return defaultFallback;
  }
  return image.imageUrl;
}

export async function updateWebsiteImage(
  key: string,
  updates: Partial<Omit<WebsiteImage, 'id' | 'key' | 'createdAt'>>
): Promise<WebsiteImage> {
  const images = await getWebsiteImages();
  const index = images.findIndex((img) => img.key === key);

  if (index === -1) {
    // If not found, create new entry
    const newImage: WebsiteImage = {
      id: `img_${Date.now()}`,
      key,
      name: updates.name || key,
      section: updates.section || 'General',
      imageUrl: updates.imageUrl || '',
      altText: updates.altText || 'Automotive detailing showcase',
      storagePath: updates.storagePath || `/website-images/${key}`,
      description: updates.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveStoredWebsiteImages([...images, newImage]);
    return newImage;
  }

  const updatedImage: WebsiteImage = {
    ...images[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  images[index] = updatedImage;
  saveStoredWebsiteImages([...images]);
  return updatedImage;
}

export async function deleteWebsiteImage(key: string): Promise<WebsiteImage> {
  // Rather than destroying the slot and breaking layout, we clear imageUrl so it uses graceful fallback,
  // keeping the slot ready for a new upload.
  return updateWebsiteImage(key, {
    imageUrl: '',
    storagePath: '',
    updatedAt: new Date().toISOString(),
  });
}

export interface UploadResult {
  url: string;
  storagePath: string;
  fileName: string;
  fileSize: number;
}

export async function uploadWebsiteImage(
  file: File,
  targetSection: string = 'general'
): Promise<UploadResult> {
  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type.toLowerCase())) {
    throw new Error('Invalid file format. Please upload JPG, PNG, or WebP.');
  }

  // Validate file size: 10MB
  const maxBytes = 10 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('Image exceeds 10MB size limit. Please choose a smaller file.');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const storagePath = `/website-images/${targetSection}/${Date.now()}_${cleanName}`;
        resolve({
          url: reader.result,
          storagePath,
          fileName: file.name,
          fileSize: file.size,
        });
      } else {
        reject(new Error('Failed to read image file data'));
      }
    };
    reader.onerror = () => reject(new Error('Error processing image upload'));
    reader.readAsDataURL(file);
  });
}
