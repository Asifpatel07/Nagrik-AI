import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";
import {useAuth} from "../hooks/useAuth";
import {
  showSuccess,
  showError,
} from "../utils/toast";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const location = useLocation();

  const redirectTo =
    location.state?.from?.pathname || "/";

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (
    formData
  ) => {
    try {
      setLoading(true);

      await login(formData);

      showSuccess(
        "Login successful."
      );

      navigate(redirectTo, {
        replace: true,
      });
    } catch (error) {
      showError(
        error.response?.data?.message ||
          "Unable to login."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue using Nagrik AI"
    >
      <LoginForm
        onSubmit={handleLogin}
        loading={loading}
      />
    </AuthLayout>
  );
};

export default Login;