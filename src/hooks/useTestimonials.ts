import { useState, useEffect, useCallback } from 'react';
import { Testimonial } from '../types';
import {
  getTestimonials,
  createTestimonial as createTestimonialApi,
  updateTestimonial as updateTestimonialApi,
  deleteTestimonial as deleteTestimonialApi,
} from '../services/testimonialApi';
import { subscribeToStore } from '../services/storage';

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadTestimonials = useCallback(async () => {
    try {
      const data = await getTestimonials();
      setTestimonials(data);
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
    const unsubscribe = subscribeToStore(() => {
      loadTestimonials();
    });
    return unsubscribe;
  }, [loadTestimonials]);

  const activeTestimonials = testimonials.filter((t) => t.active);

  const toggleTestimonialStatus = async (id: string) => {
    const t = testimonials.find((item) => item.id === id);
    if (!t) return;
    await updateTestimonialApi(id, { active: !t.active });
  };

  return {
    testimonials,
    activeTestimonials,
    loading,
    createTestimonial: createTestimonialApi,
    addTestimonial: createTestimonialApi,
    updateTestimonial: updateTestimonialApi,
    deleteTestimonial: deleteTestimonialApi,
    toggleTestimonialStatus,
    refresh: loadTestimonials,
  };
}
