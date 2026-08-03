import { DEFAULT_USERS } from "../constants/mockUsers";

const USERS_KEY = "nagrik_users";
const CURRENT_USER_KEY = "nagrik_current_user";

/*
|--------------------------------------------------------------------------
| Initial Setup
|--------------------------------------------------------------------------
*/

const initializeUsers = () => {
  const users = localStorage.getItem(USERS_KEY);

  if (!users) {
    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(DEFAULT_USERS)
    );
  }
};

initializeUsers();

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

export const getUsers = () => {
  return JSON.parse(
    localStorage.getItem(USERS_KEY) || "[]"
  );
};

export const saveUsers = (users) => {
  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );
};

export const getCurrentUser = () => {
  return JSON.parse(
    localStorage.getItem(CURRENT_USER_KEY) || "null"
  );
};

export const isAuthenticated = () => {
  return !!getCurrentUser();
};

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

export const login = (
  email,
  password
) => {
  const users = getUsers();

  const user = users.find(
    (u) =>
      u.email.toLowerCase() ===
        email.toLowerCase() &&
      u.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );

  return {
    success: true,
    user,
  };
};

/*
|--------------------------------------------------------------------------
| Signup
|--------------------------------------------------------------------------
*/

export const signup = (userData) => {
  const users = getUsers();

  const exists = users.some(
    (u) =>
      u.email.toLowerCase() ===
      userData.email.toLowerCase()
  );

  if (exists) {
    return {
      success: false,
      message:
        "An account already exists with this email.",
    };
  }

    const newUser = {
        id: Date.now(),
        phone: "",
        state: "",
        district: "",
        language: "English",
        theme: "Light",
        notifications: true,
        ...userData,
    };

  users.push(newUser);

  saveUsers(users);

  return {
    success: true,
    user: newUser,
  };
};

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/

export const logout = () => {
  localStorage.removeItem(
    CURRENT_USER_KEY
  );
};

/*
|--------------------------------------------------------------------------
| Update Profile
|--------------------------------------------------------------------------
*/

export const updateProfile = (
  updatedUser
) => {
  const users = getUsers();

  const updatedUsers = users.map((user) =>
    user.id === updatedUser.id
      ? updatedUser
      : user
  );

  saveUsers(updatedUsers);

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(updatedUser)
  );

  return updatedUser;
};

/*
|--------------------------------------------------------------------------
| Update Preferences
|--------------------------------------------------------------------------
*/

export const updatePreferences = (
  preferences
) => {
  const currentUser =
    getCurrentUser();

  if (!currentUser) return null;

  return updateProfile({
    ...currentUser,
    ...preferences,
  });
};

/*
|--------------------------------------------------------------------------
| Change Password
|--------------------------------------------------------------------------
*/

export const changePassword = (
  currentPassword,
  newPassword
) => {
  const currentUser =
    getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "User not logged in.",
    };
  }

  if (
    currentUser.password !==
    currentPassword
  ) {
    return {
      success: false,
      message:
        "Current password is incorrect.",
    };
  }

  currentUser.password =
    newPassword;

  updateProfile(currentUser);

  return {
    success: true,
  };
};

export const refreshCurrentUser = () => {
  const currentUser = getCurrentUser();

  if (!currentUser) return null;

  const users = getUsers();

  const latestUser = users.find(
    (user) => user.id === currentUser.id
  );

  if (!latestUser) return null;

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(latestUser)
  );

  return latestUser;
};

export const getUserName = () =>
  refreshCurrentUser()?.name || "";

export const getUserEmail = () =>
  refreshCurrentUser()?.email || "";