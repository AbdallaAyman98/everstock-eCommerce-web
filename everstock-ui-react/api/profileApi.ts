import {
  apiFetch,
  parseApiResponse,
} from './ApiClient';

import { PROFILE_ENDPOINTS } from '../config/apiConfig';

export type AvailabilityResponse = {
  available: boolean;
};

async function getAvailability(
  endpoint: string,
): Promise<AvailabilityResponse> {
  const response = await apiFetch(endpoint, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  const result =
    await parseApiResponse<AvailabilityResponse>(
      response,
      'Failed to check availability',
    );

  return result.data;
}

export function checkUsernameAvailabilityApi(
  username: string,
): Promise<AvailabilityResponse> {
  return getAvailability(
    PROFILE_ENDPOINTS.usernameExists(username),
  );
}

export function checkEmailAvailabilityApi(
  email: string,
): Promise<AvailabilityResponse> {
  return getAvailability(
    PROFILE_ENDPOINTS.emailExists(email),
  );
}