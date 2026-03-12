import React, { createContext, useState, useEffect, useContext } from "react";
import api from "../api/axios";
import { toast } from "react-hot-toast";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
    
      
      setUser({ username: localStorage.getItem("username") });
    }
    setLoading(false);
  }, [token]);

  const login = async (username, password) => {
    try {
      const response = await api.post("/auth/login", { username, password });
      const { token, username: userMsg, role } = response.data;
      setToken(token);
      setUser({ username: userMsg, role });
      localStorage.setItem("token", token);
      localStorage.setItem("username", userMsg);
      toast.success("Login successful!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      return false;
    }
  };

  const register = async (username, email, password) => {
    try {
      await api.post("/auth/register", { username, email, password });
      toast.success("Registration successful! Please login.");
      return true;
    } catch (error) {
      console.error("Registration failed:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Registration failed";
      toast.error(
        typeof message === "object" ? JSON.stringify(message) : message,
      );
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    toast.success("Logged out");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, register, logout, loading }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
