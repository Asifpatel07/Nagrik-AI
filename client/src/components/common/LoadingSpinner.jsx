import { Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

const sizes = {
  sm: "w-5 h-5",
  md: "w-8 h-8",
  lg: "w-12 h-12",
};

const LoadingSpinner = ({
  size = "md",
  text,
  fullScreen = false,
  className,
}) => {
  const spinner = (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4",
        className
      )}
    >
      <Loader2
        className={cn(
          "animate-spin text-[#1E3A8A]",
          sizes[size]
        )}
      />

      {text && (
        <p className="text-sm text-slate-500">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default LoadingSpinner;