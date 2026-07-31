import clsx from "clsx";

const variants = {
  primary:
    "bg-blue-100 text-[#1E3A8A] border border-blue-200",

  secondary:
    "bg-slate-100 text-slate-700 border border-slate-200",

  success:
    "bg-green-100 text-green-700 border border-green-200",

  warning:
    "bg-amber-100 text-amber-700 border border-amber-200",

  danger:
    "bg-red-100 text-red-700 border border-red-200",

  info:
    "bg-cyan-100 text-cyan-700 border border-cyan-200",

  purple:
    "bg-violet-100 text-violet-700 border border-violet-200",

  outline:
    "bg-white border border-slate-300 text-slate-700",
};

const sizes = {
  sm: "px-2 py-0.5 text-xs",

  md: "px-3 py-1 text-sm",

  lg: "px-4 py-1.5 text-base",
};

const Badge = ({
  children,
  variant = "primary",
  size = "md",
  rounded = "full",
  icon,
  className,
}) => {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 font-semibold transition-colors",

        rounded === "full"
          ? "rounded-full"
          : "rounded-xl",

        variants[variant],

        sizes[size],

        className
      )}
    >
      {icon && (
        <span className="flex items-center">
          {icon}
        </span>
      )}

      {children}
    </span>
  );
};

export default Badge;