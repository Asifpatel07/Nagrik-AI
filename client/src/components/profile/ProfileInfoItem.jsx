import clsx from "clsx";

const ProfileInfoItem = ({
  label,
  value,
  className = "",
}) => {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-slate-200 bg-white p-4",
        className
      )}
    >
      <p className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-2 font-semibold text-slate-800 break-words">
        {value || "-"}
      </p>
    </div>
  );
};

export default ProfileInfoItem;