import {
  apiFetch,
  parseApiResponse,
  type ApiResponse,
} from './ApiClient';

import { CART_ENDPOINTS } from '../config/apiConfig';
import type { Product } from './productApi';

export type AddCartItemRequest = {
  productId: number;
  quantity: number;
};

export type UpdateCartItemRequest = {
  quantity: number;
};

export type CartItem = {
  product: Product;
  quantity: number;
  subTotal: number;
};

export type Cart = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
};

export async function addCartItemApi(
  request: AddCartItemRequest,
): Promise<ApiResponse<void>> {
  const response = await apiFetch(CART_ENDPOINTS.items, {
    method: 'POST',
    body: JSON.stringify(request),
  });

  return parseApiResponse<void>(
    response,
    'Failed to add item to cart',
  );
}

export async function updateCartItemApi(
  productId: number,
  request: UpdateCartItemRequest,
): Promise<ApiResponse<void>> {
  const response = await apiFetch(CART_ENDPOINTS.item(productId), {
    method: 'PATCH',
    body: JSON.stringify(request),
  });

  return parseApiResponse<void>(
    response,
    'Failed to update cart item',
  );
}

export async function removeCartItemApi(
  productId: number,
): Promise<ApiResponse<void>> {
  const response = await apiFetch(CART_ENDPOINTS.item(productId), {
    method: 'DELETE',
  });

  return parseApiResponse<void>(
    response,
    'Failed to remove cart item',
  );
}

export async function clearCartApi(): Promise<ApiResponse<void>> {
  const response = await apiFetch(CART_ENDPOINTS.base, {
    method: 'DELETE',
  });

  return parseApiResponse<void>(
    response,
    'Failed to clear cart',
  );
}

export async function getCartApi(): Promise<Cart> {
  const response = await apiFetch(CART_ENDPOINTS.base);

  const result = await parseApiResponse<Cart>(
    response,
    'Failed to load cart',
  );

  return result.data;
}