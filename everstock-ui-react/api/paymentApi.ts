import {
  apiFetch,
  parseApiResponse,
  type ApiResponse,
} from './ApiClient';

import { PAYMENT_ENDPOINTS } from '../config/apiConfig';

export type CardPaymentRequest = {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cvv: string;
};

export type PaymentResponse = {
  paymentId: string;
  orderId: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  amount: number;
  transactionReference: string;
  paidAt: string;
};

export async function payApi(
  paymentId: string,
  request: CardPaymentRequest,
): Promise<PaymentResponse> {
  const response = await apiFetch(
    PAYMENT_ENDPOINTS.pay(paymentId),
    {
      method: 'POST',
      body: JSON.stringify(request),
    },
  );

  const result = await parseApiResponse<PaymentResponse>(
    response,
    'Payment failed',
  );

  return result.data;
}