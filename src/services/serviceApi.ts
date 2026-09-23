import { Service } from '../types';
import { getStoredServices, saveStoredServices } from './storage';
import { normalizeImageUrl } from '../utils/imageUrl';

export async function getServices(): Promise<Service[]> {
  const services = getStoredServices();
  return services.sort((a, b) => a.order - b.order);
}

export async function getActiveServices(): Promise<Service[]> {
  const services = await getServices();
  return services.filter((s) => s.active);
}

export async function getServiceById(id: string): Promise<Service | null> {
  const services = await getServices();
  return services.find((s) => s.id === id) || null;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getServices();
  return services.find((s) => s.slug === slug || s.id === slug) || null;
}

export async function createService(data: Omit<Service, 'id' | 'createdAt' | 'updatedAt' | 'slug' | 'order'> & { slug?: string; order?: number }): Promise<Service> {
  const services = await getServices();
  const slug = data.slug || data.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
  const newOrder = data.order ?? (services.length ? Math.max(...services.map((s) => s.order)) + 1 : 1);

  const cleanImageUrl = data.imageUrl ? normalizeImageUrl(data.imageUrl).url : data.imageUrl;

  const newService: Service = {
    ...data,
    imageUrl: cleanImageUrl,
    id: `srv_${Date.now()}`,
    slug,
    order: newOrder,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const updated = [...services, newService];
  saveStoredServices(updated);
  return newService;
}

export async function updateService(id: string, updates: Partial<Service>): Promise<Service> {
  const services = await getServices();
  const index = services.findIndex((s) => s.id === id);
  if (index === -1) {
    throw new Error(`Service with ID ${id} not found`);
  }

  const cleanUpdates = { ...updates };
  if (cleanUpdates.imageUrl) {
    cleanUpdates.imageUrl = normalizeImageUrl(cleanUpdates.imageUrl).url;
  }

  const updatedService: Service = {
    ...services[index],
    ...cleanUpdates,
    updatedAt: new Date().toISOString(),
  };

  services[index] = updatedService;
  saveStoredServices([...services]);
  return updatedService;
}

export async function deleteService(id: string): Promise<void> {
  const services = await getServices();
  const filtered = services.filter((s) => s.id !== id);
  saveStoredServices(filtered);
}

export async function updateServiceStatus(id: string, active: boolean): Promise<Service> {
  return updateService(id, { active });
}

export async function updateServiceOrder(orderedIds: string[]): Promise<Service[]> {
  const services = await getServices();
  const reordered = services.map((service) => {
    const newIdx = orderedIds.indexOf(service.id);
    if (newIdx !== -1) {
      return { ...service, order: newIdx + 1, updatedAt: new Date().toISOString() };
    }
    return service;
  });

  reordered.sort((a, b) => a.order - b.order);
  saveStoredServices(reordered);
  return reordered;
}
