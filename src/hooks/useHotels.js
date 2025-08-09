"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import apiService from "../services/api";
import { PAGINATION, MESSAGES } from "../constants";
import { useDebounce } from "./useDebounce";

export const useHotels = (initialFilters = {}) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: PAGINATION.DEFAULT_PAGE,
    limit: PAGINATION.DEFAULT_LIMIT,
    pages: 0,
  });

  const [filters, setFilters] = useState({
    page: PAGINATION.DEFAULT_PAGE,
    limit: PAGINATION.DEFAULT_LIMIT,
    city: "",
    minPrice: "",
    maxPrice: "",
    ...initialFilters,
  });

  // Debounce para búsqueda
  const debouncedSearchTerm = useDebounce(filters.name, 500);

  // Función para cargar hoteles
  const fetchHotels = useCallback(async (filterParams) => {
    try {
      setLoading(true);
      setError(null);

      const cleanParams = Object.entries(filterParams).reduce((acc, [key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          acc[key] = value;
        }
        return acc;
      }, {});

      const response = await apiService.getHotels(cleanParams);

      console.log(response);
      setHotels(response.data || []);
      setPagination(
        response.pagination || {
          total: 0,
          page: 1,
          limit: PAGINATION.DEFAULT_LIMIT,
          pages: 0,
        }
      );
    } catch (err) {
      setError(err.message || MESSAGES.ERROR_LOADING);
      setHotels([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const searchParams = { ...filters };

    fetchHotels(searchParams);
  }, [filters.page, filters.limit, filters.city, filters.minPrice, filters.maxPrice, debouncedSearchTerm, fetchHotels]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      page: newFilters.page !== undefined ? newFilters.page : PAGINATION.DEFAULT_PAGE,
    }));
  }, []);

  const changePage = useCallback(
    (page) => {
      updateFilters({ page });
    },
    [updateFilters]
  );

  const changeLimit = useCallback(
    (limit) => {
      updateFilters({ limit, page: PAGINATION.DEFAULT_PAGE });
    },
    [updateFilters]
  );

  const clearFilters = useCallback(() => {
    setFilters({
      page: PAGINATION.DEFAULT_PAGE,
      limit: PAGINATION.DEFAULT_LIMIT,
      city: "",
      minPrice: "",
      maxPrice: "",
    });
  }, []);

  // Función para refrescar
  const refresh = useCallback(() => {
    fetchHotels(filters);
  }, [fetchHotels, filters]);

  // Valores calculados
  const hasFilters = useMemo(() => {
    return Object.entries(filters).some(([key, value]) => {
      if (key === "page" || key === "limit" || key === "sortBy" || key === "sortOrder") {
        return false;
      }
      return value !== "" && value !== null && value !== undefined;
    });
  }, [filters]);

  const hasResults = useMemo(() => {
    return hotels.length > 0;
  }, [hotels]);

  const isEmpty = useMemo(() => {
    return !loading && !hasResults && !error;
  }, [loading, hasResults, error]);

  return {
    // Data
    hotels,
    pagination,
    filters,

    // States
    loading,
    error,
    hasFilters,
    hasResults,
    isEmpty,

    // Actions
    updateFilters,
    changePage,
    changeLimit,
    clearFilters,
    refresh,

    // Utils
    isFirstPage: pagination.page === 1,
    isLastPage: pagination.page === pagination.pages,
    totalResults: pagination.total,
  };
};
