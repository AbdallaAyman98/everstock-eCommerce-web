import {
  apiFetch,
  parseApiResponse,
  type ApiResponse,
} from './ApiClient';

import { AUTH_ENDPOINTS } from '../config/apiConfig';

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  birthDate: string;
  country: string;
  termsAccepted: boolean;
  privacyPolicyAccepted: boolean;
};

export async function registerApi(
  request: RegisterRequest,
): Promise<ApiResponse<null>> {
  const response = await apiFetch(
    AUTH_ENDPOINTS.register,
    {
      method: 'POST',
      body: JSON.stringify(request),
    },
  );

  return parseApiResponse<null>(
    response,
    'Registration failed',
  );
}