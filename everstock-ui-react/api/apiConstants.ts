// ApiConstants.ts

export const API_BASE_URL =
  'http://localhost:8081/api/v1';

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH: `${API_BASE_URL}/auth/refresh`,
    ME: `${API_BASE_URL}/auth/me`,
  },

  PRODUCTS: {
    BASE: `${API_BASE_URL}/products`,
    BY_ID: (id: number) =>
      `${API_BASE_URL}/products/${id}`,
    BY_SLUG: (slug: string) =>
      `${API_BASE_URL}/products/slug/${slug}`,
    BY_CATEGORY: (categoryId: number) =>
      `${API_BASE_URL}/products/category/${categoryId}`,
    BY_PRICE_RANGE: (
      minPrice: number,
      maxPrice: number
    ) =>
      `${API_BASE_URL}/products/price?minPrice=${minPrice}&maxPrice=${maxPrice}`,
  },
} as const;