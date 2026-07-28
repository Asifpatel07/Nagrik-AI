import {
  IndianRupee,
  CalendarDays,
  Building2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

const StickySidebar = ({ service }) => {
  return (
    <div className="sticky top-28 space-y-6">

      {/* Quick Info */}

      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">

        <h3 className="font-bold text-xl mb-6">
          Quick Information
        </h3>

        <div className="space-y-5">

          <div className="flex justify-between">

            <span className="flex gap-2">
              <IndianRupee size={18} />
              Fee
            </span>

            <span className="font-semibold">
              {service.fee}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="flex gap-2">
              <CalendarDays size={18} />
              Timeline
            </span>

            <span className="font-semibold">
              {service.timeline}
            </span>

          </div>

          <div className="flex justify-between">

            <span className="flex gap-2">
              <Building2 size={18} />
              Office
            </span>

            <span className="font-semibold text-right">
              {service.office}
            </span>

          </div>

        </div>

      </div>

      {/* AI Card */}

      <div className="bg-gradient-to-br from-[#1E3A8A] to-blue-700 rounded-3xl p-6 text-white">

        <Sparkles
          size={40}
          className="mb-4"
        />

        <h3 className="text-xl font-bold">
          Need Personal Guidance?
        </h3>

        <p className="mt-4 text-blue-100 leading-7">
          Ask Nagrik AI your questions and get step-by-step guidance instantly.
        </p>

        <button className="mt-6 w-full bg-[#FF9933] py-3 rounded-xl font-semibold hover:bg-orange-500 transition">
          Ask AI Assistant
        </button>

      </div>

      {/* Official Link */}

      <a
        href={service.officialWebsite}
        target="_blank"
        rel="noreferrer"
        className="flex justify-center items-center gap-2 border rounded-2xl p-4 hover:bg-slate-100 transition"
      >
        Official Website

        <ExternalLink size={18} />
      </a>

    </div>
  );
};

export default StickySidebar;