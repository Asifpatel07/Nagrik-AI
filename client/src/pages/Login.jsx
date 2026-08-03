import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";

import { showSuccess, showError } from "../utils/toast";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);
  const redirectTo = location.state?.from?.pathname || "/";
  const handleLogin = async (formData) => {
    const { login } = useAuth();
    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const result = login(
        formData.email,
        formData.password
      );

      setLoading(false);

      if (!result.success) {
        showError(result.message);
        return;
      }

      showSuccess(`Welcome back, ${result.user.name}!`);

      navigate(redirectTo, {
        replace: true,
      });
    }, 800);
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