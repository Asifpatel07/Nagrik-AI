import { useState } from "react";
import {
  Globe,
  ExternalLink,
  Copy,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const OfficialWebsiteCard = ({ website }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();

    try {
      await navigator.clipboard.writeText(website);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy website", error);
    }
  };

  let hostname = website;

  try {
    hostname = new URL(website).hostname.replace("www.", "");
  } catch {
    hostname = website;
  }

  return (
    <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-[#1E3A8A] to-[#2952b8] text-white shadow-sm overflow-hidden">

      {/* Header */}

      <div className="flex items-center justify-between px-5 pt-5">

        <div className="flex items-center gap-2">

          <ShieldCheck
            size={18}
            className="text-green-300"
          />

          <span className="text-sm font-semibold">
            Official Government Website
          </span>

        </div>

        <button
          onClick={handleCopy}
          className="rounded-lg p-2 hover:bg-white/10 transition"
          aria-label="Copy website URL"
          title="Copy URL"
        >
          {copied ? (
            <CheckCircle2
              size={18}
              className="text-green-300"
            />
          ) : (
            <Copy size={18} />
          )}
        </button>

      </div>

      {/* Website */}

      <div className="px-5 py-4">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">

            <Globe size={22} />

          </div>

          <div>

            <p className="text-sm text-blue-100">
              Official Portal
            </p>

            <p className="font-semibold break-all">
              {hostname}
            </p>

          </div>

        </div>

      </div>

      {/* Footer */}

      <a
        href={website}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between border-t border-white/10 px-5 py-4 hover:bg-white/10 transition"
      >
        <span className="font-medium">
          Visit Official Website
        </span>

        <ExternalLink size={18} />

      </a>

    </div>
  );
};

export default OfficialWebsiteCard;