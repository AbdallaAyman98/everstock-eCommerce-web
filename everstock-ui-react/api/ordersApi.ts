import {
  apiFetch,
  parseApiResponse,
} from './apiClient';

import { ORDER_ENDPOINTS } from '../config/apiConfig';

export type MyOrderItem = {
  productName: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
};

export type MyOrder = {
  orderId: number;
  orderStatus: string;
  totalItems: number;
  totalAmount: number;
  discountAmount: number;
  promoCode?: string | null;
  deliveryMethod?: 'STANDARD' | 'EXPRESS' | null;
  street?: string | null;
  building?: string | null;
  apartment?: string | null;
  city?: string | null;
  createdAt: string;
  estimatedDeliveryAt?: string | null;
  deliveredAt?: string | null;
  paymentId?: string | null;
  paymentMethod?: 'CARD' | 'CASH_ON_DELIVERY' | null;
  paymentStatus?: string | null;
  paymentAmount?: number | null;
  transactionReference?: string | null;
  paidAt?: string | null;
  items: MyOrderItem[];
};

export async function getMyOrdersApi(): Promise<MyOrder[]> {
  const response = await apiFetch(
    ORDER_ENDPOINTS.myOrders,
    {
      method: 'GET',
    },
  );

  const result = await parseApiResponse<MyOrder[]>(
    response,
    'Failed to load orders',
  );

  return result.data;
}