import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import SignupForm from "../components/auth/SignupForm";

import { showSuccess, showError } from "../utils/toast";
import { useAuth } from "../hooks/useAuth";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignup = async (formData) => {
    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      const result = signup(formData);

      setLoading(false);

      if (!result.success) {
        showError(result.message);
        return;
      }

      showSuccess(
        "Account created successfully! Please login."
      );

      navigate("/login", {
        replace: true,
      });
    }, 800);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join Nagrik AI to access personalized government assistance."
    >
      <SignupForm
        onSubmit={handleSignup}
        loading={loading}
      />
    </AuthLayout>
  );
};

export default Signup;