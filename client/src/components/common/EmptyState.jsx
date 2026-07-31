import Button from "./Button";
import { Inbox } from "lucide-react";
// import { cn } from "../../utils/cn";
import clsx from "clsx";

const EmptyState = ({
  icon = <Inbox size={56} />,
  title = "Nothing Found",
  description = "There is no data available.",
  actionLabel,
  onAction,
  className,
}) => {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-8 py-16 text-center",
        className
      )}
    >
      <div className="mb-6 rounded-full bg-slate-100 p-5 text-slate-500">
        {icon}
      </div>

      <h2 className="text-2xl font-bold text-slate-800">
        {title}
      </h2>

      <p className="mt-3 max-w-md leading-7 text-slate-500">
        {description}
      </p>

      {actionLabel && (
        <div className="mt-8">
          <Button onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;