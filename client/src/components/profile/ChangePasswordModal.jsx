import { useState } from "react";
import { X, ShieldCheck } from "lucide-react";

import PasswordInput from "../auth/PasswordInput";
import Button from "../common/Button";

import { showSuccess, showError } from "../../utils/toast";
import authService from "../../services/authService";

const ChangePasswordModal = ({
  open,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  if (!open) return null;

  const passwordChecks = {
    length: form.newPassword.length >= 8,
    uppercase: /[A-Z]/.test(form.newPassword),
    lowercase: /[a-z]/.test(form.newPassword),
    number: /\d/.test(form.newPassword),
  };

  const strength =
    Object.values(passwordChecks).filter(Boolean).length;

  const validate = () => {
    const newErrors = {};

    if (!form.currentPassword) {
      newErrors.currentPassword =
        "Current password is required";
    }

    if (!passwordChecks.length) {
      newErrors.newPassword =
        "Password must be at least 8 characters";
    }

    if (
      form.newPassword !== form.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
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

    setLoading(true);

    try {
      setLoading(true);

      const response =
        await authService.changePassword({
          currentPassword:
            form.currentPassword,

          newPassword:
            form.newPassword,
        });

          showSuccess(
            response.message
          );

          setForm({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          });

          onClose();
        } catch (error) {
          showError(
            error.response?.data?.message ||
              "Unable to change password."
          );
        } finally {
      setLoading(false);
    }
  };

  const Rule = ({ ok, text }) => (
    <div
      className={`flex items-center gap-2 text-sm ${
        ok
          ? "text-green-600"
          : "text-slate-500"
      }`}
    >
      <ShieldCheck size={16} />

      {text}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-xl">

        <div className="flex items-center justify-between border-b p-6">

          <h2 className="text-2xl font-bold">

            Change Password

          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-6"
        >
          <PasswordInput
            label="Current Password"
            value={form.currentPassword}
            onChange={(e) =>
              handleChange(
                "currentPassword",
                e.target.value
              )
            }
            error={errors.currentPassword}
          />

          <PasswordInput
            label="New Password"
            value={form.newPassword}
            onChange={(e) =>
              handleChange(
                "newPassword",
                e.target.value
              )
            }
            autoComplete="new-password"
            error={errors.newPassword}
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

          <div className="rounded-xl border bg-slate-50 p-4 space-y-2">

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

            <div className="pt-3">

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

          <div className="flex justify-end gap-3">

            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              loading={loading}
            >
              Update Password
            </Button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default ChangePasswordModal;