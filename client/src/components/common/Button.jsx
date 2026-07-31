import { Loader2 } from "lucide-react";
import { forwardRef } from "react";
// import { cn } from "../../utils/cn";
import clsx from "clsx";

const variants = {
  primary:
    "bg-[#1E3A8A] text-white hover:bg-blue-800 shadow-sm hover:shadow-md",

  secondary:
    "bg-slate-100 text-slate-800 hover:bg-slate-200",

  outline:
    "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",

  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100",

  danger:
    "bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow-md",

  success:
    "bg-green-600 text-white hover:bg-green-700 shadow-sm hover:shadow-md",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

const Button = forwardRef(
  (
    {
      children,

      variant = "primary",

      size = "md",

      loading = false,

      disabled = false,

      fullWidth = false,

      leftIcon,

      rightIcon,

      className,

      type = "button",

      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={clsx(
          "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-200",

          "focus:outline-none focus:ring-2 focus:ring-blue-200",

          "disabled:cursor-not-allowed disabled:opacity-60",

          variants[variant],

          sizes[size],

          fullWidth && "w-full",

          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2
            size={18}
            className="animate-spin"
          />
        ) : (
          leftIcon
        )}

        <span>{children}</span>

        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;