import { Globe, ExternalLink } from "lucide-react";

const OfficialWebsiteCard = ({ service }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">

      <div className="flex items-center gap-3 mb-6">

        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
          <Globe className="text-[#1E3A8A]" />
        </div>

        <h2 className="text-2xl font-bold">
          Official Government Website
        </h2>

      </div>

      <p className="text-slate-600 leading-8">
        Always verify the latest rules, fees and required documents on the
        official government website before submitting your application.
      </p>

      <a
        href={service.officialWebsite}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 bg-[#1E3A8A] text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
      >
        Visit Official Website
        <ExternalLink size={18} />
      </a>

    </div>
  );
};

export default OfficialWebsiteCard;