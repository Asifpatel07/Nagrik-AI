import { createContext, useEffect, useState } from "react";

import {
  getCurrentUser,
  login as authLogin,
  logout as authLogout,
  signup as authSignup,
  refreshCurrentUser,
} from "../utils/auth";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(refreshCurrentUser());
  }, []);

  const login = (email, password) => {
    const result = authLogin(email, password);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  };

  const signup = (formData) => {
    return authSignup(formData);
  };

  const logout = () => {
    authLogout();
    setUser(null);
  };

  const refreshUser = () => {
    const latest = refreshCurrentUser();

    setUser(latest);

    return latest;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        signup,
        refreshUser,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;