import clsx from "clsx";

const InfoItem = ({
  icon: Icon,
  label,
  value,
  className = "",
}) => {
  return (
    <div
      className={clsx(
        "group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-md",
        className
      )}
    >
      {/* Icon */}
      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
        <Icon
          size={20}
          className="text-[#1E3A8A]"
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {label}
        </p>

        <p className="mt-1 break-words text-base font-semibold leading-6 text-slate-900">
          {value}
        </p>
      </div>
    </div>
  );
};

export default InfoItem;