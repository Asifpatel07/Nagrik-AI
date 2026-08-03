import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import clsx from "clsx";

const PasswordInput = ({
  label,
  name = "password",
  value,
  onChange,
  placeholder = "Enter password",
  disabled = false,
  error = "",
  autoComplete = "current-password",
  className = "",
  leftIcon,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={clsx("space-y-2", className)}>
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <div
        className={clsx(
          "relative flex items-center rounded-xl border bg-white transition",
          error
            ? "border-red-500"
            : "border-slate-300 focus-within:border-[#1E3A8A] focus-within:ring-2 focus-within:ring-blue-200"
        )}
      >
        <div className="absolute left-4 text-slate-400">
          {leftIcon || <Lock size={18} />}
        </div>

        <input
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          className="w-full bg-transparent py-3 pl-11 pr-12 outline-none disabled:cursor-not-allowed disabled:bg-slate-100 rounded-xl"
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-4 text-slate-500 hover:text-[#1E3A8A] transition"
        >
          {showPassword ? (
            <EyeOff size={20} />
          ) : (
            <Eye size={20} />
          )}
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;