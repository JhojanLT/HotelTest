import axios from "axios";
import { API_CONFIG, HTTP_STATUS } from "../constants";

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para responses
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const errorMessage = error.response?.data?.message || error.message || "Error desconocido";
    const statusCode = error.response?.status;

    // objeto de error
    const normalizedError = {
      message: errorMessage,
      status: statusCode,
      data: error.response?.data,
    };

    return Promise.reject(normalizedError);
  }
);

class ApiService {
  // Obtener hoteles con filtros y paginación
  async getHotels(params = {}) {
    try {
      const response = await apiClient.get(API_CONFIG.ENDPOINTS.HOTELS, {
        params,
      });
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Obtener ciudades disponibles
  async getCities() {
    try {
      const response = await apiClient.get(API_CONFIG.ENDPOINTS.CITIES);
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Manejo centralizado de errores
  handleError(error) {
    if (error.status) {
      switch (error.status) {
        case HTTP_STATUS.BAD_REQUEST:
          return new Error(error.message || "Solicitud inválida");
        case HTTP_STATUS.UNAUTHORIZED:
          return new Error("No autorizado");
        case HTTP_STATUS.FORBIDDEN:
          return new Error("Acceso denegado");
        case HTTP_STATUS.NOT_FOUND:
          return new Error("Recurso no encontrado");
        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
          return new Error("Error interno del servidor");
        default:
          return new Error(error.message || "Error desconocido");
      }
    }

    // Error de red o timeout
    if (error.code === "ECONNABORTED" || error.message.includes("timeout")) {
      return new Error("Tiempo de espera agotado. Verifica tu conexión.");
    }

    if (error.code === "ERR_NETWORK") {
      return new Error("Error de conexión. Verifica tu internet.");
    }

    return new Error(error.message || "Error desconocido");
  }
}

export default new ApiService();
