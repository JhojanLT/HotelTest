import { useState, useEffect, useCallback } from "react";
import apiService from "../services/api";

export const useFilters = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMetadata = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [citiesRes] = await Promise.all([apiService.getCities()]);

      setCities(citiesRes.data || []);
    } catch (err) {
      setError(err.message || "Error al cargar filtros");
      console.error("Error loading filter metadata:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cargar al montar el componente
  useEffect(() => {
    fetchMetadata();
  }, [fetchMetadata]);

  const cityOptions = cities.map((city) => ({
    value: city,
    label: city,
  }));

  return {
    cities,
    cityOptions,
    loading,
    error,
    refresh: fetchMetadata,
  };
};
