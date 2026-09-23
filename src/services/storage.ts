import { Service, WebsiteImage, GalleryItem, Testimonial, StudioSettings, BookingInquiry, User } from '../types';
import {
  INITIAL_SERVICES,
  INITIAL_WEBSITE_IMAGES,
  INITIAL_GALLERY,
  INITIAL_TESTIMONIALS,
  INITIAL_SETTINGS,
} from './initialData';
import { normalizeImageUrl } from '../utils/imageUrl';

const KEYS = {
  SERVICES: 'detail_studio_services',
  WEBSITE_IMAGES: 'detail_studio_website_images',
  GALLERY: 'detail_studio_gallery',
  TESTIMONIALS: 'detail_studio_testimonials',
  SETTINGS: 'detail_studio_settings',
  BOOKINGS: 'detail_studio_bookings',
  AUTH_USER: 'detail_studio_auth_user',
};

type Listener = () => void;
const listeners = new Set<Listener>();

function notifyChange() {
  listeners.forEach((fn) => fn());
}

export function subscribeToStore(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Initialize store with fallback
function getStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Error reading from localStorage for ${key}`, err);
    return fallback;
  }
}

function setStored<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    notifyChange();
  } catch (err) {
    console.error(`Error writing to localStorage for ${key}`, err);
  }
}

/* ================= SERVICES ================= */

export function getStoredServices(): Service[] {
  const rawServices = getStored<Service[]>(KEYS.SERVICES, INITIAL_SERVICES);
  return rawServices.map((service) => {
    if (service.imageUrl) {
      const normalized = normalizeImageUrl(service.imageUrl);
      if (normalized.isConverted) {
        return { ...service, imageUrl: normalized.url };
      }
    }
    return service;
  });
}

export function saveStoredServices(services: Service[]): void {
  setStored(KEYS.SERVICES, services);
}

/* ================= WEBSITE IMAGES ================= */

export function getStoredWebsiteImages(): WebsiteImage[] {
  return getStored<WebsiteImage[]>(KEYS.WEBSITE_IMAGES, INITIAL_WEBSITE_IMAGES);
}

export function saveStoredWebsiteImages(images: WebsiteImage[]): void {
  setStored(KEYS.WEBSITE_IMAGES, images);
}

/* ================= GALLERY ================= */

export function getStoredGallery(): GalleryItem[] {
  return getStored<GalleryItem[]>(KEYS.GALLERY, INITIAL_GALLERY);
}

export function saveStoredGallery(items: GalleryItem[]): void {
  setStored(KEYS.GALLERY, items);
}

/* ================= TESTIMONIALS ================= */

export function getStoredTestimonials(): Testimonial[] {
  return getStored<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
}

export function saveStoredTestimonials(items: Testimonial[]): void {
  setStored(KEYS.TESTIMONIALS, items);
}

/* ================= SETTINGS ================= */

export function getStoredSettings(): StudioSettings {
  return getStored<StudioSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
}

export function saveStoredSettings(settings: StudioSettings): void {
  setStored(KEYS.SETTINGS, settings);
}

/* ================= BOOKINGS ================= */

export function getStoredBookings(): BookingInquiry[] {
  return getStored<BookingInquiry[]>(KEYS.BOOKINGS, []);
}

export function saveStoredBookings(bookings: BookingInquiry[]): void {
  setStored(KEYS.BOOKINGS, bookings);
}

/* ================= AUTH ================= */

export function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(KEYS.AUTH_USER);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredUser(user: User | null): void {
  if (!user) {
    localStorage.removeItem(KEYS.AUTH_USER);
  } else {
    localStorage.setItem(KEYS.AUTH_USER, JSON.stringify(user));
  }
  notifyChange();
}

/* ================= RESET / RESTORE ================= */

export function resetToDemoData(): void {
  localStorage.setItem(KEYS.SERVICES, JSON.stringify(INITIAL_SERVICES));
  localStorage.setItem(KEYS.WEBSITE_IMAGES, JSON.stringify(INITIAL_WEBSITE_IMAGES));
  localStorage.setItem(KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY));
  localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify(INITIAL_TESTIMONIALS));
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(INITIAL_SETTINGS));
  notifyChange();
}

export const getSettings = getStoredSettings;
export const updateSettings = async (settings: StudioSettings): Promise<void> => {
  saveStoredSettings(settings);
};
export const resetAllData = resetToDemoData;

