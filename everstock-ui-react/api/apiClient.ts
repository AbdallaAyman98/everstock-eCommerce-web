import {
  API_BASE_URL,
  APP_ROUTES,
  AUTH_ENDPOINTS,
  STORAGE_KEYS,
} from '../config/apiConfig';

export type ApiResponse<T> = {
  status: number;
  code: string;
  message: string;
  data: T;
  errors?: Record<string, string[]>;
};

export class ApiError extends Error {
  response: {
    data: ApiResponse<unknown>;
  };

  constructor(responseBody: ApiResponse<unknown>) {
    super(responseBody.message);

    this.name = 'ApiError';
    this.response = {
      data: responseBody,
    };
  }
}

export type ApiFetchOptions = RequestInit & {
  skipAuth?: boolean;
  skipRefresh?: boolean;
};

let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE_URL}${AUTH_ENDPOINTS.refresh}`, {
      method: 'POST',
      credentials: 'include',
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Session expired');
        }

        const result: ApiResponse<string> = await response.json();

        if (!result.data) {
          throw new Error('Session expired');
        }

        localStorage.setItem(STORAGE_KEYS.accessToken, result.data);

        return result.data;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

function redirectToLogin() {
  localStorage.removeItem(STORAGE_KEYS.accessToken);

  if (window.location.pathname !== APP_ROUTES.login) {
    window.location.href = APP_ROUTES.login;
  }
}

export async function apiFetch(
  endpoint: string,
  options: ApiFetchOptions = {},
): Promise<Response> {
  const {
    skipAuth = false,
    skipRefresh = false,
    ...fetchOptions
  } = options;

  const makeRequest = (
    accessToken: string | null,
  ): Promise<Response> => {
    const isFormData = fetchOptions.body instanceof FormData;

    return fetch(`${API_BASE_URL}${endpoint}`, {
      ...fetchOptions,
      credentials: 'include',
      headers: {
        ...(!isFormData && {
          'Content-Type': 'application/json',
        }),
        ...fetchOptions.headers,
        ...(!skipAuth &&
          accessToken && {
            Authorization: `Bearer ${accessToken}`,
          }),
      },
    });
  };

  const accessToken = skipAuth
    ? null
    : localStorage.getItem(STORAGE_KEYS.accessToken);

  const response = await makeRequest(accessToken);

  if (response.status !== 401 && response.status !== 403) {
    return response;
  }

  if (
    skipRefresh ||
    endpoint === AUTH_ENDPOINTS.login ||
    endpoint === AUTH_ENDPOINTS.register ||
    endpoint === AUTH_ENDPOINTS.refresh
  ) {
    return response;
  }

  try {
    const newAccessToken = await refreshAccessToken();
    const retryResponse = await makeRequest(newAccessToken);

    if (
      retryResponse.status === 401 ||
      retryResponse.status === 403
    ) {
      redirectToLogin();
      throw new Error('Session expired');
    }

    return retryResponse;
  } catch {
    redirectToLogin();
    throw new Error('Session expired');
  }
}

export async function parseApiResponse<T>(
  response: Response,
  fallbackMessage: string,
): Promise<ApiResponse<T>> {
  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError({
      status: response.status,
      code: result?.code ?? 'API_ERROR',
      message: result?.message ?? fallbackMessage,
      data: result?.data,
      errors: result?.errors,
    });
  }

  if (!result) {
    throw new Error(fallbackMessage);
  }

  return result;
}