import { useEffect, useState } from "react";
import { X, User, Mail, Phone, MapPin } from "lucide-react";

import Input from "../common/Input";
import Button from "../common/Button";
import { showSuccess, showError } from "../../utils/toast";
import authService from "../../services/authService";

const EditProfileModal = ({
  open,
  onClose,
  user,
  onSave,
}) => {
  const [form, setForm] = useState(user);

  useEffect(() => {
    setForm(user);
  }, [user]);

  if (!open) return null;

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await authService.updateProfile(form);

      onSave(response.data);

      showSuccess(
        response.message
      );

      onClose();
    } catch (error) {
      showError(
        error.response?.data?.message ||
        "Unable to update profile."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

        {/* Header */}

        <div className="flex items-center justify-between p-6 border-b">

          <h2 className="text-2xl font-bold">

            Edit Profile

          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 transition"
          >
            <X size={20} />
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5"
        >
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) =>
              handleChange("name", e.target.value)
            }
            leftIcon={<User size={18} />}
          />

          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
            leftIcon={<Mail size={18} />}
          />

          <Input
            label="Phone Number"
            value={form.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value)
            }
            leftIcon={<Phone size={18} />}
          />

          <Input
            label="State"
            value={form.state}
            onChange={(e) =>
              handleChange("state", e.target.value)
            }
            leftIcon={<MapPin size={18} />}
          />

          <Input
            label="District"
            value={form.district}
            onChange={(e) =>
              handleChange("district", e.target.value)
            }
            leftIcon={<MapPin size={18} />}
          />

          <div className="flex justify-end gap-3 pt-4">

            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button type="submit">
              Save Changes
            </Button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EditProfileModal;