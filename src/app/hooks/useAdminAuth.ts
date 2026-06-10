import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "streetfood-admin-session";
const env = import.meta.env as Record<string, string | undefined>;

export function getAdminCredentials() {
  return {
    username: env.VITE_ADMIN_USERNAME || "admin",
    password: env.VITE_ADMIN_PASSWORD || "admin123",
  };
}

export function isAdminLoggedIn() {
  return localStorage.getItem(STORAGE_KEY) === "active";
}

export function useAdminAuth() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(isAdminLoggedIn());
  }, []);

  const login = useCallback((username: string, password: string) => {
    const credentials = getAdminCredentials();
    const ok = username === credentials.username && password === credentials.password;
    if (ok) {
      localStorage.setItem(STORAGE_KEY, "active");
      setLoggedIn(true);
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setLoggedIn(false);
  }, []);

  return useMemo(() => ({ loggedIn, login, logout }), [loggedIn, login, logout]);
}
