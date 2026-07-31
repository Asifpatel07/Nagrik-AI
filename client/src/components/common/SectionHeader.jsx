// import { cn } from "../../utils/cn";
import clsx from "clsx";
const alignments = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const SectionHeader = ({
  badge,
  title,
  subtitle,
  align = "left",
  className,
  titleClassName,
  subtitleClassName,
  children,
}) => {
  return (
    <div
      className={clsx(
        "mb-10",
        alignments[align],
        className
      )}
    >
      {/* Badge */}

      {badge && (
        <div className="mb-4 inline-flex">
          {badge}
        </div>
      )}

      {/* Title */}

      <h2
        className={clsx(
          "text-3xl md:text-4xl font-bold tracking-tight text-slate-900",
          titleClassName
        )}
      >
        {title}
      </h2>

      {/* Subtitle */}

      {subtitle && (
        <p
          className={clsx(
            "mt-4 text-slate-600 leading-8 max-w-3xl",
            align === "center" && "mx-auto",
            align === "right" && "ml-auto",
            subtitleClassName
          )}
        >
          {subtitle}
        </p>
      )}

      {/* Extra Content */}

      {children && (
        <div className="mt-6">
          {children}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;