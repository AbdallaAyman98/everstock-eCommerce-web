import { apiFetch, parseApiResponse } from './apiClient';
import { AUTH_ENDPOINTS } from '../config/apiConfig';
import type { CurrentUser } from '../types/CurrentUser';

export async function getCurrentUser(): Promise<CurrentUser> {
  const response = await apiFetch(AUTH_ENDPOINTS.me);

  const result = await parseApiResponse<CurrentUser>(
    response,
    'Failed to fetch current user',
  );

  return result.data;
}