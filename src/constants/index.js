export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  TIMEOUT: 10000,
  ENDPOINTS: {
    HOTELS: "/hotels",
    HOTEL_BY_ID: (id) => `/hotels/${id}`,
    FEATURED_HOTELS: "/hotels/featured",
    SEARCH_HOTELS: (term) => `/hotels/search/${term}`,
    RECOMMENDATIONS: (id) => `/hotels/recommendations/${id}`,
    CITIES: "/hotels/meta/cities",
    COUNTRIES: "/hotels/meta/countries",
    AMENITIES: "/hotels/meta/amenities",
    STATS: "/hotels/meta/stats",
  },
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 50,
  LIMITS_OPTIONS: [6, 12, 24, 48],
};

export const PRICE_RANGES = [
  { value: "", label: "Todos los precios" },
  { value: "0-100000", label: "Hasta $100,000" },
  { value: "100000-200000", label: "$100,000 - $200,000" },
  { value: "200000-300000", label: "$200,000 - $300,000" },
  { value: "300000-500000", label: "$300,000 - $500,000" },
  { value: "500000-1000000", label: "Más de $500,000" },
];

export const MESSAGES = {
  LOADING: "Cargando...",
  NO_RESULTS: "No se encontraron hoteles",
  ERROR_LOADING: "Error al cargar los hoteles",
  ERROR_NETWORK: "Error de conexión. Verifica tu internet.",
  ERROR_SERVER: "Error del servidor. Intenta más tarde.",
  CLEAR_FILTERS: "Limpiar filtros",
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};
