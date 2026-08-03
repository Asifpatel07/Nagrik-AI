import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, User, CheckCircle, XCircle } from "lucide-react";

import Input from "../common/Input";
import Button from "../common/Button";
import PasswordInput from "./PasswordInput";

const SignupForm = ({ onSubmit, loading = false }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});

  const passwordChecks = {
    length: form.password.length >= 8,
    uppercase: /[A-Z]/.test(form.password),
    lowercase: /[a-z]/.test(form.password),
    number: /\d/.test(form.password),
  };

  const strength =
    Object.values(passwordChecks).filter(Boolean).length;

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!passwordChecks.length) {
      newErrors.password =
        "Password must be at least 8 characters";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (!form.agree) {
      newErrors.agree =
        "Please accept Terms & Conditions";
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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit(form);
  };

  const Rule = ({ ok, text }) => (
    <div
      className={`flex items-center gap-2 text-sm ${
        ok ? "text-green-600" : "text-slate-500"
      }`}
    >
      {ok ? (
        <CheckCircle size={16} />
      ) : (
        <XCircle size={16} />
      )}

      {text}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <Input
        label="Full Name"
        placeholder="Enter your full name"
        value={form.name}
        onChange={(e) =>
          handleChange("name", e.target.value)
        }
        leftIcon={<User size={18} />}
      />

      {errors.name && (
        <p className="text-sm text-red-600 -mt-4">
          {errors.name}
        </p>
      )}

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
        <p className="text-sm text-red-600 -mt-4">
          {errors.email}
        </p>
      )}

      <PasswordInput
        label="Password"
        value={form.password}
        onChange={(e) =>
          handleChange("password", e.target.value)
        }
        autoComplete="new-password"
        error={errors.password}
      />

      <PasswordInput
        label="Confirm Password"
        value={form.confirmPassword}
        onChange={(e) =>
          handleChange(
            "confirmPassword",
            e.target.value
          )
        }
        autoComplete="new-password"
        error={errors.confirmPassword}
      />

      <div className="rounded-xl bg-slate-50 border p-4 space-y-2">
        <Rule
          ok={passwordChecks.length}
          text="Minimum 8 characters"
        />

        <Rule
          ok={passwordChecks.uppercase}
          text="One uppercase letter"
        />

        <Rule
          ok={passwordChecks.lowercase}
          text="One lowercase letter"
        />

        <Rule
          ok={passwordChecks.number}
          text="One number"
        />

        <div className="pt-2">
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className={`h-full transition-all ${
                strength <= 1
                  ? "bg-red-500 w-1/4"
                  : strength === 2
                  ? "bg-orange-500 w-2/4"
                  : strength === 3
                  ? "bg-yellow-500 w-3/4"
                  : "bg-green-600 w-full"
              }`}
            />
          </div>
        </div>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) =>
              handleChange(
                "agree",
                e.target.checked
              )
            }
            className="mt-1"
          />

          <span>
            I agree to the Terms &
            Conditions and Privacy Policy.
          </span>
        </label>

        {errors.agree && (
          <p className="text-sm text-red-600 mt-2">
            {errors.agree}
          </p>
        )}
      </div>

      <Button
        type="submit"
        fullWidth
        loading={loading}
      >
        Create Account
      </Button>

      <div className="text-center text-sm">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-[#1E3A8A] hover:underline"
        >
          Login
        </Link>
      </div>
    </form>
  );
};

export default SignupForm;