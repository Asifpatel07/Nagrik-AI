import { FileText } from "lucide-react";

const OverviewCard = ({ service }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

      <div className="flex items-center gap-3 mb-6">

        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
          <FileText className="text-[#1E3A8A]" />
        </div>

        <h2 className="text-2xl font-bold">
          Overview
        </h2>

      </div>

      <p className="text-slate-600 leading-8">
        {service.description}
      </p>

      <div className="mt-8">

        <h3 className="font-semibold text-lg mb-4">
          Common Uses
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "Scholarship",
            "Government Schemes",
            "Education",
            "Bank Loan",
            "Reservation",
          ].map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm"
            >
              {item}
            </span>
          ))}

        </div>

      </div>

    </div>
  );
};

export default OverviewCard;