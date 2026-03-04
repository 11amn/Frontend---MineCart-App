import { createContext, useState, useEffect } from "react";
import axiosInstance from "../api/axiosConfig";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  // Restore token on refresh
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const login = async (username, password) => {
    const res = await axiosInstance.post("/api/auth/login", {
      username,
      password,
    });

    const receivedToken =
      res.data?.token ||
      res.data?.jwt ||
      res.data?.accessToken;

    if (!receivedToken) {
      throw new Error("Token not received from backend");
    }

    localStorage.setItem("token", receivedToken);
    setToken(receivedToken);

    return res;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};