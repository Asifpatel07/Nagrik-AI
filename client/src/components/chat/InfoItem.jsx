import clsx from "clsx";

const InfoItem = ({ icon: Icon, label, value }) => {
  return (
    <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50">

      <div className="w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center hover:shadow-md hover:-translate-y-1 transition-all">

        <Icon size={18} className="text-[#1E3A8A]" />

      </div>

      <div>

        <p className="text-xs uppercase tracking-wide text-slate-500">

          {label}

        </p>

        <p className="font-semibold text-slate-800 mt-1">

          {value}

        </p>

      </div>

    </div>
  );
};

export default InfoItem;