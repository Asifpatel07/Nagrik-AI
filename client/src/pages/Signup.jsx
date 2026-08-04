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
    try {
      setLoading(true);

      await signup(formData);

      showSuccess(
        "Account created successfully! Please login."
      );

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.log(error);
      showError(
        error.response?.data?.message ||
        "Unable to create account."
      );
    } finally {
      setLoading(false);
    }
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