// import { cn } from "../../utils/cn";
import clsx from "clsx";

/* ----------------------------- Main Card ----------------------------- */

const Card = ({
  children,
  className,
  hover = false,
  padding = "md",
  bordered = true,
  shadow = "sm",
  ...props
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  };

  return (
    <div
      className={clsx(
        "rounded-3xl bg-white transition-all duration-200",

        bordered && "border border-slate-200",

        hover &&
          "hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg",

        paddingClasses[padding],

        shadowClasses[shadow],

        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/* ----------------------------- Header ----------------------------- */

const Header = ({ children, className }) => (
  <div
    className={clsx(
      "border-b border-slate-200 pb-4 mb-6",
      className
    )}
  >
    {children}
  </div>
);

/* ------------------------------ Body ------------------------------ */

const Body = ({ children, className }) => (
  <div
    className={clsx(className)}
  >
    {children}
  </div>
);

/* ----------------------------- Footer ----------------------------- */

const Footer = ({ children, className }) => (
  <div
    className={clsx(
      "border-t border-slate-200 pt-5 mt-6",
      className
    )}
  >
    {children}
  </div>
);

Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export default Card;