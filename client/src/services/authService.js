import api from "../api/axios";

import endpoints from "../api/endpoints";

import {
  setToken,
  setUser,
  clearAuth,
} from "../utils/storage";

const signup = async (data) => {
  const response = await api.post(
    endpoints.auth.register,
    data
  );

  return response.data;
};

const login = async (data) => {
  const response = await api.post(
    endpoints.auth.login,
    data
  );

  const {
    token,
    user,
  } = response.data.data;

  setToken(token);

  setUser(user);

  return response.data;
};

const logout = async () => {
  try {
    await api.post(
      endpoints.auth.logout
    );
  } catch (error) {
    console.error(error);
  }

  clearAuth();
};

const getCurrentUser =
  async () => {
    const response =
      await api.get(
        endpoints.auth.me
      );

    return response.data;
  };

const updateProfile =
  async (payload) => {
    const response =
      await api.put(
        endpoints.auth.profile,
        payload
      );

    const { data } =
        response.data;

        setUser(data);

        return response.data;

    setUser(user);

    return response.data;
  };

const changePassword =
  async (payload) => {
    const response =
      await api.put(
        endpoints.auth.changePassword,
        payload
      );

    const { data } =
        response.data;

        setUser(data);

        return response.data;
  };

export default {
  signup,
  login,
  logout,
  getCurrentUser,
  updateProfile,
  changePassword,
};