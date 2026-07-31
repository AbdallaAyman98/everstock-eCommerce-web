import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  logoutApi,
  refreshApi,
} from '../api/authApi';

export interface CurrentUser {
  id: string;
  username: string;
}

type AuthContextType = {
  accessToken: string | null;
  user: CurrentUser | null;
  login: (
    token: string,
    user: CurrentUser
  ) => void;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
};

const AUTH_ME_URL =
  'http://localhost:8081/api/v1/auth/me';

const ACCESS_TOKEN_KEYS = [
  'accessToken',
  'token',
  'authToken',
];

const REFRESH_TOKEN_KEYS = [
  'refreshToken',
];

const AuthContext =
  createContext<AuthContextType | null>(null);

function clearStoredAuthTokens() {
  [...ACCESS_TOKEN_KEYS, ...REFRESH_TOKEN_KEYS].forEach(
    (key) => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
  );
}

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [accessToken, setAccessToken] =
    useState<string | null>(null);

  const [user, setUser] =
    useState<CurrentUser | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const clearAuthSession = () => {
    setAccessToken(null);
    setUser(null);
    clearStoredAuthTokens();
  };

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const refreshResponse = await refreshApi();
        const newAccessToken = refreshResponse.data;

        const meResponse = await fetch(AUTH_ME_URL, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${newAccessToken}`,
          },
        });

        if (!meResponse.ok) {
          throw new Error('Current user fetch failed');
        }

        const meBody = await meResponse.json();

        if (!isMounted) return;

        setAccessToken(newAccessToken);
        setUser(meBody.data);
      } catch {
        if (isMounted) {
          clearAuthSession();
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = (
    token: string,
    currentUser: CurrentUser
  ) => {
    setAccessToken(token);
    setUser(currentUser);
  };

  const logout = async () => {
    clearAuthSession();

    try {
      await logoutApi();
    } catch (error) {
      console.error('Logout request error:', error);
    }
  };

  const value = useMemo<AuthContextType>(
    () => ({
      accessToken,
      user,
      login,
      logout,
      isAuthenticated:
        accessToken !== null && user !== null,
    }),
    [accessToken, user]
  );

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    );
  }

  return context;
}