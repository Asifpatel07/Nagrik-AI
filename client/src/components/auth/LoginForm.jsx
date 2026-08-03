import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

import Input from "../common/Input";
import Button from "../common/Button";
import PasswordInput from "./PasswordInput";

const LoginForm = ({ onSubmit, loading = false }) => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={(e) =>
            handleChange("email", e.target.value)
          }
          leftIcon={<Mail size={18} />}
        />

        {errors.email && (
          <p className="text-red-600 text-sm mt-2">
            {errors.email}
          </p>
        )}
      </div>

        <PasswordInput
            label="Password"
            name="password"
            value={form.password}
            onChange={(e) =>
                handleChange("password", e.target.value)
            }
            placeholder="Enter your password"
            autoComplete="current-password"
            error={errors.password}
        />

      <div className="flex items-center justify-between">

        <label className="flex items-center gap-2 text-sm">

          <input
            type="checkbox"
            checked={form.remember}
            onChange={(e) =>
              handleChange(
                "remember",
                e.target.checked
              )
            }
          />

          Remember me

        </label>

        <Link
          to="/forgot-password"
          className="text-sm text-[#1E3A8A] hover:underline"
        >
          Forgot Password?
        </Link>

      </div>

      <Button
        type="submit"
        fullWidth
        loading={loading}
      >
        Login
      </Button>

      <div className="text-center text-sm">

        Don't have an account?{" "}

        <Link
          to="/signup"
          className="text-[#1E3A8A] font-semibold hover:underline"
        >
          Create Account
        </Link>

      </div>

    </form>
  );
};

export default LoginForm;