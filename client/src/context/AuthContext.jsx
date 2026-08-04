import {
  createContext,
  useEffect,
  useState,
} from "react";

import authService from "../services/authService";

import {
  getToken,
  getUser,
  setUser,
  clearAuth,
} from "../utils/storage";

export const AuthContext =
  createContext(null);

const AuthProvider = ({
  children,
}) => {
  const [user, setCurrentUser] =
    useState(getUser());

  const [loading, setLoading] =
    useState(true);

  const isAuthenticated = !!user;

  const updateUser = (user) => {
    setCurrentUser(user);
  };

  useEffect(() => {
    const initialize =
      async () => {
        if (!getToken()) {
          setLoading(false);
          return;
        }

        try {
          const response =
            await authService.getCurrentUser();

          setCurrentUser(
            response.data
          );

          setUser(response.data);
        } catch {
          clearAuth();

          setCurrentUser(null);
        } finally {
          setLoading(false);
        }
      };

    initialize();
  }, []);

  const signup = async (userData) => {
    const response = await authService.signup(userData);

    return response;
  };

  const login = async (
    credentials
  ) => {
    const response =
      await authService.login(
        credentials
      );

    setCurrentUser(
      response.data.user
    );

    return response;
  };

  const logout = async () => {
    await authService.logout();

    updateUser(null);
  };

  const refreshUser =
    async () => {
      const response =
        await authService.getCurrentUser();

      setCurrentUser(
        response.data
      );

      return response.data;
    };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        signup,
        login,
        logout,
        refreshUser,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;