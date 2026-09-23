import { Testimonial } from '../types';
import { getStoredTestimonials, saveStoredTestimonials } from './storage';

export async function getTestimonials(): Promise<Testimonial[]> {
  return getStoredTestimonials();
}

export async function getActiveTestimonials(): Promise<Testimonial[]> {
  const list = await getTestimonials();
  return list.filter((t) => t.active);
}

export async function createTestimonial(
  data: Omit<Testimonial, 'id' | 'createdAt'>
): Promise<Testimonial> {
  const list = await getTestimonials();
  const newTestimonial: Testimonial = {
    ...data,
    id: `test_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  saveStoredTestimonials([newTestimonial, ...list]);
  return newTestimonial;
}

export async function updateTestimonial(
  id: string,
  updates: Partial<Testimonial>
): Promise<Testimonial> {
  const list = await getTestimonials();
  const index = list.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error(`Testimonial with ID ${id} not found`);
  }

  const updated = {
    ...list[index],
    ...updates,
  };

  list[index] = updated;
  saveStoredTestimonials([...list]);
  return updated;
}

export async function deleteTestimonial(id: string): Promise<void> {
  const list = await getTestimonials();
  saveStoredTestimonials(list.filter((t) => t.id !== id));
}
