import {
  CalendarDays,
  Building2,
  IndianRupee,
  ArrowRight,
  Sparkles,
  FileText,
} from "lucide-react";

import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => {
  const Icon = service?.icon || FileText;
  const iconContainerClass = service?.color || "bg-slate-100";
  const iconClassName = service?.iconColor || "text-slate-700";

  return (
    <div className="group bg-white rounded-3xl border border-slate-200 p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Top */}

      <div className="flex justify-between items-start">

        <div
          className={`w-16 h-16 rounded-2xl ${iconContainerClass} flex items-center justify-center`}
        >
          <Icon
            className={iconClassName}
            size={30}
          />
        </div>

        <span className="bg-blue-50 text-[#1E3A8A] text-xs px-3 py-1 rounded-full font-semibold">
          {service.category}
        </span>

      </div>

      {/* Content */}

      <h3 className="text-2xl font-bold mt-6">
        {service.title}
      </h3>

      <p className="text-slate-500 mt-2 leading-7">
        {service.description}
      </p>

      <div className="mt-6 space-y-4">

        <div className="flex justify-between items-center">

          <span className="flex items-center gap-2 text-slate-500">
            <Building2 size={18} />
            Office
          </span>

          <span className="font-semibold">
            {service.office}
          </span>

        </div>

        <div className="flex justify-between items-center">

          <span className="flex items-center gap-2 text-slate-500">
            <IndianRupee size={18} />
            Fee
          </span>

          <span className="font-semibold">
            {service.fee}
          </span>

        </div>

        <div className="flex justify-between items-center">

          <span className="flex items-center gap-2 text-slate-500">
            <CalendarDays size={18} />
            Timeline
          </span>

          <span className="font-semibold">
            {service.timeline}
          </span>

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-8 flex gap-3">

        <Link
          to={`/chat?service=${service.slug}`}
          className="flex-1 flex items-center justify-center gap-2 bg-[#FF9933] text-white rounded-xl py-3 hover:bg-orange-500 transition"
        >
          <Sparkles size={18} />

          Ask AI
        </Link>

        <Link
          to={`/services/${service.slug}`}
          className="flex-1 flex items-center justify-center gap-2 border rounded-xl py-3 hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition"
        >
          Details

          <ArrowRight size={18} />
        </Link>

      </div>

    </div>
  );
};

export default ServiceCard;