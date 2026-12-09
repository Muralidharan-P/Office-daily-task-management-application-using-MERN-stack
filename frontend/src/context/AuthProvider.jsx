import { useEffect, useState } from "react";

import AuthContext from "./AuthContext";

import {
  loginUser,
  getCurrentUser,
} from "../services/auth.service";

const TOKEN_KEY = "office_auth_token";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [token, setToken] = useState(() =>
    sessionStorage.getItem(TOKEN_KEY)
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      const savedToken =
        sessionStorage.getItem(TOKEN_KEY);

      try {
        if (savedToken) {
          const response =
            await getCurrentUser(savedToken);

          if (active) {
            setUser(response.user);
            setToken(savedToken);
          }
        }
      } catch {
        if (active) {
          sessionStorage.removeItem(TOKEN_KEY);
          setUser(null);
          setToken(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const response = await loginUser(credentials);

    sessionStorage.setItem(
      TOKEN_KEY,
      response.token
    );

    setToken(response.token);
    setUser(response.user);

    return response.user;
  };

  const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY);

    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(user && token),
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;