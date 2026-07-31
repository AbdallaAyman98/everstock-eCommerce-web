import {
  apiFetch,
  parseApiResponse,
  type ApiResponse,
} from './ApiClient';

import { CHECKOUT_ENDPOINTS } from '../config/apiConfig';

export type OrderItemResponse = {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
};

export type OrderResponse = {
  orderId: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItemResponse[];
};

export type PromoCheckResponse = {
  eligible: boolean;
  message: string;
  discountPercentage: number;
  rawDiscount: number;
};

export type DeliveryMethod = 'STANDARD' | 'EXPRESS';

export type PaymentMethod =
  | 'CARD'
  | 'CASH_ON_DELIVERY';

export type CheckoutRequest = {
  promoCode?: string;
};

export type CheckoutDetailsRequest = {
  deliveryAddress: {
    street: string;
    building: string;
    apartment?: string;
    city: string;
    notes?: string;
  };
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
};

export type CheckoutDetailsResponse = {
  orderId: number;
  paymentId: string;
  paymentMethod: PaymentMethod;
  totalAmount: number;
};

export async function checkoutApi(
  request?: CheckoutRequest,
): Promise<ApiResponse<OrderResponse>> {
  const response = await apiFetch(
    CHECKOUT_ENDPOINTS.checkout,
    {
      method: 'POST',
      body: JSON.stringify(request ?? {}),
    },
  );

  return parseApiResponse<OrderResponse>(
    response,
    'Checkout failed',
  );
}

export async function checkoutDetailsApi(
  request: CheckoutDetailsRequest,
): Promise<ApiResponse<CheckoutDetailsResponse>> {
  const response = await apiFetch(
    CHECKOUT_ENDPOINTS.details,
    {
      method: 'POST',
      body: JSON.stringify(request),
    },
  );

  return parseApiResponse<CheckoutDetailsResponse>(
    response,
    'Failed to save checkout details',
  );
}

export async function checkPromoCodeApi(
  promoCode: string,
): Promise<PromoCheckResponse> {
  const response = await apiFetch(
    CHECKOUT_ENDPOINTS.promo(promoCode),
  );

  const result =
    await parseApiResponse<PromoCheckResponse>(
      response,
      'Failed to validate promo code',
    );

  return result.data;
}