import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi, ShopApiError } from '../services/shopApi';

const AuthContext = createContext();

const AUTH_USER_KEY = 'rajubhai_auth_user';
const AUTH_TOKENS_KEY = 'rajubhai_auth_tokens';

const readJson = (key) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const writeJson = (key, value) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private window); the session just won't survive a reload.
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => (readJson(AUTH_TOKENS_KEY) ? readJson(AUTH_USER_KEY) : null));
  const [loading, setLoading] = useState(false);

  const saveUser = (next) => {
    setUser(next);
    writeJson(AUTH_USER_KEY, next);
  };

  const clearSession = () => {
    setUser(null);
    writeJson(AUTH_USER_KEY, null);
    writeJson(AUTH_TOKENS_KEY, null);
  };

  // Saved addresses live in this browser only; keep them when the same customer signs in again.
  const startSession = (data) => {
    writeJson(AUTH_TOKENS_KEY, { access: data.access, refresh: data.refresh });
    const previous = readJson(AUTH_USER_KEY);
    const addresses = previous && previous.id === data.customer.id ? previous.addresses || [] : [];
    saveUser({ ...data.customer, addresses });
  };

  const run = async (call) => {
    setLoading(true);
    try {
      const data = await call();
      startSession(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  // Registering only creates the account; the customer must log in afterwards.
  const register = async (name, phone, password) => {
    setLoading(true);
    try {
      return await authApi.register(name, phone, password);
    } finally {
      setLoading(false);
    }
  };
  const login = (phone, password) => run(() => authApi.login(phone, password));

  // A fresh access token: the stored one while it works, else one made from the refresh token.
  const getAccessToken = async () => {
    const tokens = readJson(AUTH_TOKENS_KEY);
    if (!tokens) return null;
    try {
      await authApi.me(tokens.access);
      return tokens.access;
    } catch (err) {
      if (!(err instanceof ShopApiError) || err.status !== 401) throw err;
    }
    try {
      const { access } = await authApi.refresh(tokens.refresh);
      writeJson(AUTH_TOKENS_KEY, { ...tokens, access });
      return access;
    } catch (err) {
      if (err instanceof ShopApiError && err.status === 401) clearSession();
      throw err;
    }
  };

  // On load, drop a session the server no longer accepts (logged out elsewhere, password changed).
  useEffect(() => {
    if (!readJson(AUTH_TOKENS_KEY)) return;
    getAccessToken().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = () => {
    const tokens = readJson(AUTH_TOKENS_KEY);
    clearSession();
    if (tokens) authApi.logout(tokens.access).catch(() => {});
  };

  const updateProfile = (updatedData) => {
    saveUser({ ...user, ...updatedData });
  };

  const addSavedAddress = (newAddress) => {
    if (!user) return;
    const currentAddresses = user.addresses || [];
    saveUser({
      ...user,
      addresses: [...currentAddresses, { id: 'addr-' + Date.now(), ...newAddress }],
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        register,
        login,
        logout,
        getAccessToken,
        updateProfile,
        addSavedAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
