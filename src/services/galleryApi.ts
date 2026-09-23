import { GalleryItem } from '../types';
import { getStoredGallery, saveStoredGallery } from './storage';

export async function getGallery(): Promise<GalleryItem[]> {
  const items = getStoredGallery();
  return items.sort((a, b) => a.order - b.order);
}

export async function getActiveGallery(): Promise<GalleryItem[]> {
  const items = await getGallery();
  return items.filter((item) => item.active);
}

export async function createGalleryImage(
  data: Omit<GalleryItem, 'id' | 'createdAt' | 'order'> & { order?: number }
): Promise<GalleryItem> {
  const items = await getGallery();
  const newOrder = data.order ?? (items.length ? Math.max(...items.map((i) => i.order)) + 1 : 1);

  const newItem: GalleryItem = {
    ...data,
    id: `gal_${Date.now()}`,
    order: newOrder,
    createdAt: new Date().toISOString(),
  };

  saveStoredGallery([...items, newItem]);
  return newItem;
}

export async function updateGalleryImage(
  id: string,
  updates: Partial<GalleryItem>
): Promise<GalleryItem> {
  const items = await getGallery();
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) {
    throw new Error(`Gallery item ${id} not found`);
  }

  const updated = {
    ...items[index],
    ...updates,
  };

  items[index] = updated;
  saveStoredGallery([...items]);
  return updated;
}

export async function deleteGalleryImage(id: string): Promise<void> {
  const items = await getGallery();
  saveStoredGallery(items.filter((i) => i.id !== id));
}

export async function updateGalleryOrder(orderedIds: string[]): Promise<GalleryItem[]> {
  const items = await getGallery();
  const reordered = items.map((item) => {
    const newIdx = orderedIds.indexOf(item.id);
    if (newIdx !== -1) {
      return { ...item, order: newIdx + 1 };
    }
    return item;
  });

  reordered.sort((a, b) => a.order - b.order);
  saveStoredGallery(reordered);
  return reordered;
}
