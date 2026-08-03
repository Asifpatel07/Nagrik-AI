import { useState } from "react";
import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

import { showSuccess } from "../utils/toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!email.trim()) {
      setError("Email is required");
      return false;
    }

    const emailRegex =
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    // Mock API call
    setTimeout(() => {
      setLoading(false);

      showSuccess(
        "Password reset link sent to your email."
      );

      setEmail("");
    }, 1200);
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email address and we'll send you a password reset link."
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);

            if (error) setError("");
          }}
          leftIcon={<Mail size={18} />}
        />

        {error && (
          <p className="text-sm text-red-600 -mt-4">
            {error}
          </p>
        )}

        <Button
          type="submit"
          fullWidth
          loading={loading}
        >
          Send Reset Link
        </Button>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-sm font-medium text-[#1E3A8A] hover:underline"
        >
          <ArrowLeft size={16} />

          Back to Login
        </Link>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;