export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  'http://localhost:8081/api/v1';

export const STORAGE_KEYS = {
  accessToken: 'accessToken',
} as const;

export const AUTH_ENDPOINTS = {
  login: '/auth/login',
  register: '/auth/register',
  logout: '/auth/logout',
  refresh: '/auth/refresh',
  me: '/auth/me',
} as const;

export const APP_ROUTES = {
  login: '/login',
  register: '/register',
  home: '/',
  cart: '/cart',
  checkout: '/checkout',
  orders: '/orders',
  profile: '/profile',
} as const;

export const CART_ENDPOINTS = {
  base: '/cart',
  items: '/cart/items',
  item: (productId: number) =>
    `/cart/items/${productId}`,
} as const;

export const CHECKOUT_ENDPOINTS = {
  checkout: '/checkout',
  details: '/checkout/details',
  promo: (code: string) =>
    `/checkout/promo/${code}`,
} as const;


export const ORDER_ENDPOINTS = {
  myOrders: '/orders/my-orders',
  order: (orderId: number) => `/orders/${orderId}`,
} as const;

export const PAYMENT_ENDPOINTS = {
  pay: (paymentId: string) =>
    `/payments/${paymentId}/pay`,
} as const;

export const PRODUCT_ENDPOINTS = {
  base: '/products',
} as const;


export const PROFILE_ENDPOINTS = {
  usernameExists: (username: string) =>
    `/profiles/exists/username/${encodeURIComponent(username)}`,

  emailExists: (email: string) =>
    `/profiles/exists/email/${encodeURIComponent(email)}`,
} as const;
