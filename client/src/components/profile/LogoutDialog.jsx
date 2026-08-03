import { LogOut, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../common/Button";

import { showSuccess } from "../../utils/toast";
import { useAuth } from "../../hooks/useAuth";
import { useState } from "react";
const LogoutDialog = ({
  open,
  onClose,
}) => {
  const navigate = useNavigate();
  const {logout} = useAuth();
  const [loading, setLoading] =
  useState(false);
  if (!open) return null;

  const handleLogout = () => {
    // Clear logged-in user
    logout();

    // Close dialog
    onClose();

    // Success message
    showSuccess("Logged out successfully.");

    // Redirect to Home
    navigate("/", {
      replace: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">

      <div className="w-full max-w-md rounded-3xl bg-white shadow-xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <h2 className="text-xl font-bold">
            Logout
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        {/* Body */}

        <div className="p-6 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">

            <LogOut
              size={30}
              className="text-red-600"
            />

          </div>

          <h3 className="text-lg font-semibold">

            Sign out?

          </h3>

          <p className="mt-2 text-slate-500">

            You'll need to sign in again to
            access your profile and chats.

          </p>

        </div>

        {/* Footer */}

        <div className="flex justify-end gap-3 border-t p-6">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            loading={loading}
            onClick={handleLogout}
            variant="danger"
          >
            Logout
          </Button>

        </div>

      </div>

    </div>
  );
};

export default LogoutDialog;