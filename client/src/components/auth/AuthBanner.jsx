import { Bot, ShieldCheck, FileCheck, Landmark } from "lucide-react";

const features = [
  "AI-powered government assistance",
  "Verified government information",
  "Secure and private conversations",
];

const AuthBanner = () => {
  return (
    <div className="h-full bg-gradient-to-br from-[#1E3A8A] via-blue-800 to-slate-900 text-white flex flex-col justify-center px-16">

      {/* Logo */}

      <div className="flex items-center gap-4">

        <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">

          <Bot size={34} />

        </div>

        <div>

          <h1 className="text-4xl font-bold">

            Nagrik AI

          </h1>

          <p className="text-blue-100">

            Government AI Assistant

          </p>

        </div>

      </div>

      {/* Heading */}

      <div className="mt-16">

        <h2 className="text-5xl font-bold leading-tight">

          Simplifying Government Services for Everyone.
        </h2>

        <p className="mt-6 text-blue-100 text-lg leading-8">

          Ask questions about certificates, licenses,
          government schemes and public services —
          all in one place.
        </p>

      </div>

      {/* Features */}

      <div className="mt-16 space-y-6">

        <div className="flex items-center gap-4">

          <ShieldCheck className="text-green-300" />

          <span>{features[0]}</span>

        </div>

        <div className="flex items-center gap-4">

          <FileCheck className="text-green-300" />

          <span>{features[1]}</span>

        </div>

        <div className="flex items-center gap-4">

          <Landmark className="text-green-300" />

          <span>{features[2]}</span>

        </div>

      </div>

    </div>
  );
};

export default AuthBanner;