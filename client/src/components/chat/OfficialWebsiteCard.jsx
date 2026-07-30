import { Globe } from "lucide-react";

const OfficialWebsiteCard = ({ website }) => {
  return (
    <a
      href={website}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="rounded-2xl bg-[#1E3A8A] text-white p-5 hover:scale-[1.02] transition">

        <div className="flex items-center gap-3">

          <Globe />

          <div>

            <p className="text-sm opacity-80">

              Official Website

            </p>

            <p className="font-semibold">

              Visit Portal →

            </p>

          </div>

        </div>

      </div>
    </a>
  );
};

export default OfficialWebsiteCard;