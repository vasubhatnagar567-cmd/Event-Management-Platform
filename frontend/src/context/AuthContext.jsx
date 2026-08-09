import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eventflow_user")) || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("eventflow_token");
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get("/auth/me")
      .then(({ data }) => setUser(data.data.user))
      .catch(() => {
        localStorage.removeItem("eventflow_token");
        localStorage.removeItem("eventflow_user");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const saveAuth = (payload) => {
    localStorage.setItem("eventflow_token", payload.token);
    localStorage.setItem("eventflow_user", JSON.stringify(payload.user));
    setUser(payload.user);
  };

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    saveAuth(data.data);
    return data;
  };

  const register = async (body) => {
    const { data } = await api.post("/auth/register", body);
    saveAuth(data.data);
    return data;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}
    localStorage.removeItem("eventflow_token");
    localStorage.removeItem("eventflow_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
