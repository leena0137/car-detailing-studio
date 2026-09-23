import { useState, useEffect, useCallback } from 'react';
import { Service } from '../types';
import {
  getServices,
  createService as createServiceApi,
  updateService as updateServiceApi,
  deleteService as deleteServiceApi,
  updateServiceStatus as updateServiceStatusApi,
  updateServiceOrder as updateServiceOrderApi,
} from '../services/serviceApi';
import { subscribeToStore } from '../services/storage';

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadServices = useCallback(async () => {
    try {
      const data = await getServices();
      setServices(data);
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServices();
    const unsubscribe = subscribeToStore(() => {
      loadServices();
    });
    return unsubscribe;
  }, [loadServices]);

  const activeServices = services.filter((s) => s.active);

  const toggleServiceStatus = async (id: string) => {
    const s = services.find((srv) => srv.id === id);
    if (!s) return;
    await updateServiceStatusApi(id, !s.active);
  };

  const toggleServiceFeatured = async (id: string) => {
    const s = services.find((srv) => srv.id === id);
    if (!s) return;
    await updateServiceApi(id, { featured: !s.featured });
  };

  return {
    services,
    activeServices,
    loading,
    createService: createServiceApi,
    addService: createServiceApi,
    updateService: updateServiceApi,
    deleteService: deleteServiceApi,
    updateServiceStatus: updateServiceStatusApi,
    toggleServiceStatus,
    toggleServiceFeatured,
    reorderServices: updateServiceOrderApi,
    refresh: loadServices,
  };
}
