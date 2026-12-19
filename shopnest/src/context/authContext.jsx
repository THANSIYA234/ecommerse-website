import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchCurrentUser, loginUser, registerUser } from "../api/AuthApi";
import { clearToken, getToken, setToken } from "../api/ApiClient";
import { AuthContext } from "../hooks/useAuth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(getToken()));

  // A stored token is only trusted after the API confirms it.
  useEffect(() => {
    const token = getToken();
    if (!token) return undefined;

    let active = true;

    fetchCurrentUser()
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        clearToken();
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // The login response carries only a summary, so the profile is re-read from
  // the API once the token is in place.
  const loadProfile = useCallback(async () => {
    const profile = await fetchCurrentUser();
    setUser(profile);
    return profile;
  }, []);

  const login = useCallback(
    async (credentials) => {
      const data = await loginUser(credentials);
      setToken(data.token);
      await loadProfile();
      return data;
    },
    [loadProfile],
  );

  const register = useCallback(
    async (payload) => {
      const data = await registerUser(payload);
      setToken(data.token);
      await loadProfile();
      return data;
    },
    [loadProfile],
  );

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout }),
    [user, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
