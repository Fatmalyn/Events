import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { safeAsyncStorage } from '../utils/storage';
import { setToken, Client } from '../services/api';

interface AuthState {
  token: string | null;
  client: Client | null;
  isLoading: boolean;
  login: (token: string, client: Client) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthState>({
  token: null,
  client: null,
  isLoading: true,
  login: async () => {},
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(null);
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const storedToken = await safeAsyncStorage.getItem('token');
        const storedClient = await safeAsyncStorage.getItem('client');
        if (storedToken && storedClient) {
          setTokenState(storedToken);
          setClient(JSON.parse(storedClient));
          setToken(storedToken);
        }
      } catch {
        // ignore
      } finally {
        setIsLoading(false);
      }
    };
    loadToken();
  }, []);

  const login = async (newToken: string, newClient: Client) => {
    await safeAsyncStorage.setItem('token', newToken);
    await safeAsyncStorage.setItem('client', JSON.stringify(newClient));
    setTokenState(newToken);
    setClient(newClient);
    setToken(newToken);
  };

  const logout = async () => {
    await safeAsyncStorage.removeItem('token');
    await safeAsyncStorage.removeItem('client');
    setTokenState(null);
    setClient(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, client, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
