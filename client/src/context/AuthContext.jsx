import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginApi, registerApi, fetchMeApi, googleAuthApi } from '../api/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('tripwise_token') || null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Check user session on mount if token exists
  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        const result = await fetchMeApi(token);
        if (result.success) {
          setUser(result.data.user);
        } else {
          // Token invalid or expired
          localStorage.removeItem('tripwise_token');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (email, password) => {
    setAuthError(null);
    const result = await loginApi({ email, password });
    if (result.success) {
      localStorage.setItem('tripwise_token', result.data.token);
      setToken(result.data.token);
      setUser(result.data.user);
      return { success: true };
    } else {
      setAuthError(result.error);
      return { success: false, error: result.error };
    }
  };

  const register = async (name, email, password, confirmPassword) => {
    setAuthError(null);
    const result = await registerApi({ name, email, password, confirmPassword });
    if (result.success) {
      localStorage.setItem('tripwise_token', result.data.token);
      setToken(result.data.token);
      setUser(result.data.user);
      return { success: true };
    } else {
      setAuthError(result.error);
      return { success: false, error: result.error };
    }
  };

  const loginWithGoogle = async (googleData) => {
    setAuthError(null);
    const result = await googleAuthApi(googleData);
    if (result.success) {
      localStorage.setItem('tripwise_token', result.data.token);
      setToken(result.data.token);
      setUser(result.data.user);
      return { success: true };
    } else {
      setAuthError(result.error);
      return { success: false, error: result.error };
    }
  };

  const logout = () => {
    localStorage.removeItem('tripwise_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, authError, setAuthError, login, register, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

