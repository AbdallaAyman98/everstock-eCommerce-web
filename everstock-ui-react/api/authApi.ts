import {
  API_BASE_URL,
  AUTH_ENDPOINTS,
} from '../config/apiConfig';

import {
  apiFetch,
  parseApiResponse,
  type ApiResponse,
} from './ApiClient';

export type CurrentUser = {
  id: string;
  username: string;
};

export type LoginRequest = {
  identifier: string;
  password: string;
};

export type LoginData = {
  accessToken: string;
  user: CurrentUser;
};

export async function loginApi(
  request: LoginRequest,
): Promise<ApiResponse<LoginData>> {
  const response = await apiFetch(AUTH_ENDPOINTS.login, {
    method: 'POST',
    body: JSON.stringify(request),
    skipAuth: true,
    skipRefresh: true,
  });

  return parseApiResponse<LoginData>(
    response,
    'Invalid username/email or password',
  );
}

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  birthDate: string;
  termsAccepted: boolean;
  privacyPolicyAccepted: boolean;
};

export async function registerApi(
  request: RegisterRequest,
): Promise<ApiResponse<void>> {
  const response = await apiFetch(AUTH_ENDPOINTS.register, {
    method: 'POST',
    body: JSON.stringify(request),
    skipAuth: true,
    skipRefresh: true,
  });

  return parseApiResponse<void>(
    response,
    'Registration failed',
  );
}

export async function logoutApi(): Promise<void> {
  const response = await apiFetch(AUTH_ENDPOINTS.logout, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error('Logout failed');
  }
}

export async function refreshApi(): Promise<ApiResponse<string>> {
  const response = await fetch(
    `${API_BASE_URL}${AUTH_ENDPOINTS.refresh}`,
    {
      method: 'POST',
      credentials: 'include',
    },
  );

  return parseApiResponse<string>(
    response,
    'Session expired',
  );
}

export async function getCurrentUserApi(): Promise<ApiResponse<CurrentUser>> {
  const response = await apiFetch(AUTH_ENDPOINTS.me, {
    method: 'GET',
  });

  return parseApiResponse<CurrentUser>(
    response,
    'Failed to fetch current user',
  );
}