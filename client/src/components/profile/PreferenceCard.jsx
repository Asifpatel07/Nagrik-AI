import { useState } from "react";
import {
  Globe,
  Moon,
  Bell,
  Mail,
  Smartphone,
} from "lucide-react";

import Button from "../common/Button";
import { showSuccess } from "../../utils/toast";
import { refreshCurrentUser, updatePreferences } from "../../utils/auth";
const PreferenceCard = () => {
  const [preferences, setPreferences] = useState({
    language: "English",
    theme: "Light",
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
  });
    const user = refreshCurrentUser();
    const [language, setLanguage] = useState(user.language);

    const [theme, setTheme] = useState(user.theme);

    const [notifications, setNotifications] = useState(user.notifications);
  const handleChange = (key, value) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    updatePreferences({
    language,
    theme,
    notifications,
    });
    showSuccess("Preferences updated successfully.");
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">

      <h2 className="text-xl font-bold mb-6">
        Preferences
      </h2>

      <div className="space-y-6">

        {/* Language */}

        <div>

          <label className="flex items-center gap-2 mb-2 font-medium">

            <Globe size={18} />

            Language

          </label>

          <select
            value={preferences.language}
            onChange={(e) =>
              handleChange("language", e.target.value)
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Marathi</option>
            <option>Kannada</option>
            <option>Tamil</option>
          </select>

        </div>

        {/* Theme */}

        <div>

          <label className="flex items-center gap-2 mb-2 font-medium">

            <Moon size={18} />

            Theme

          </label>

          <select
            value={preferences.theme}
            onChange={(e) =>
              handleChange("theme", e.target.value)
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
          >
            <option>Light</option>
            <option>Dark</option>
            <option>System</option>
          </select>

        </div>

        {/* Notifications */}

        <div>

          <h3 className="flex items-center gap-2 font-medium mb-4">

            <Bell size={18} />

            Notifications

          </h3>

          <div className="space-y-4">

            <label className="flex justify-between items-center">

              <span className="flex items-center gap-2">

                <Mail size={18} />

                Email Notifications

              </span>

              <input
                type="checkbox"
                checked={preferences.emailNotifications}
                onChange={(e) =>
                  handleChange(
                    "emailNotifications",
                    e.target.checked
                  )
                }
              />

            </label>

            <label className="flex justify-between items-center">

              <span className="flex items-center gap-2">

                <Bell size={18} />

                Push Notifications

              </span>

              <input
                type="checkbox"
                checked={preferences.pushNotifications}
                onChange={(e) =>
                  handleChange(
                    "pushNotifications",
                    e.target.checked
                  )
                }
              />

            </label>

            <label className="flex justify-between items-center">

              <span className="flex items-center gap-2">

                <Smartphone size={18} />

                SMS Notifications

              </span>

              <input
                type="checkbox"
                checked={preferences.smsNotifications}
                onChange={(e) =>
                  handleChange(
                    "smsNotifications",
                    e.target.checked
                  )
                }
              />

            </label>

          </div>

        </div>

        <Button
          onClick={handleSave}
          fullWidth
        >
          Save Preferences
        </Button>

      </div>

    </div>
  );
};

export default PreferenceCard;