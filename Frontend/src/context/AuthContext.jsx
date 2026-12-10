import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authService } from "../services/authService.js";
import { settingsService } from "../services/settingsService.js";
import { getToken, setToken } from "../services/api.js";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadSession = useCallback(async () => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    try {
      const [{ data: admin }, { data: gym }] = await Promise.all([
        authService.me(),
        settingsService.get(),
      ]);
      setUser(admin);
      setSettings(gym);
    } catch {
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const login = useCallback(async (email, password) => {
    const { data } = await authService.login(email, password);
    setToken(data.token);
    setUser(data.admin);
    const gym = await settingsService.get();
    setSettings(gym.data);
    return data.admin;
  }, []);

  const forgotPassword = useCallback(async (email, password) => {
    const { data } = await authService.forgotPassword(email, password);
    setToken(data.token);
    setUser(data.admin);
    const gym = await settingsService.get();
    setSettings(gym.data);
    return data.admin;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const refreshSettings = useCallback(async () => {
    const { data } = await settingsService.get();
    setSettings(data);
    return data;
  }, []);

  const value = useMemo(
    () => ({
      user,
      settings,
      loading,
      login,
      logout,
      refreshSettings,
      setUser,
      forgotPassword,
    }),
    [user, settings, loading, login, logout, refreshSettings],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
