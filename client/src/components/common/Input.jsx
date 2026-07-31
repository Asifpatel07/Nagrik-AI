import { forwardRef } from "react";
import { AlertCircle } from "lucide-react";
// import { cn } from "../../utils/cn";
import clsx from "clsx";
const Input = forwardRef(
  (
    {
      label,
      helperText,
      error,

      leftIcon,
      rightIcon,

      className,
      inputClassName,

      fullWidth = true,

      ...props
    },
    ref
  ) => {
    return (
      <div
        className={clsx(
          fullWidth && "w-full",
          "space-y-2",
          className
        )}
      >
        {/* Label */}

        {label && (
          <label className="block text-sm font-semibold text-slate-700">
            {label}
          </label>
        )}

        {/* Input */}

        <div
          className={clsx(
            "group flex h-12 items-center rounded-2xl border bg-white px-4 transition-all duration-200",

            error
              ? "border-red-300 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100"
              : "border-slate-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100"
          )}
        >
          {/* Left Icon */}

          {leftIcon && (
            <div className="mr-3 flex items-center text-slate-400 group-focus-within:text-[#1E3A8A]">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            className={clsx(
              "flex-1 bg-transparent text-sm text-slate-800 outline-none",

              "placeholder:text-slate-400",

              inputClassName
            )}
            {...props}
          />

          {/* Right Icon */}

          {rightIcon && (
            <div className="ml-3 flex items-center">
                {rightIcon}
            </div>
            )}
        </div>

        {/* Error */}

        {error ? (
          <div className="flex items-center gap-2 text-sm text-red-600">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        ) : (
          helperText && (
            <p className="text-sm text-slate-500">
              {helperText}
            </p>
          )
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;