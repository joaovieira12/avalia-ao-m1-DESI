import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
 
  const [token, setToken] = useState(() => localStorage.getItem("token"));

 
  async function login(username, password) {
    const { data } = await api.post("/auth/login", { username, password });
    localStorage.setItem("token", data.token);
    setToken(data.token);
  }

 
  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  const isAuthenticated = !!token; 

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
