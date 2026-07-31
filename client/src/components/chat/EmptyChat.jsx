import {
  Bot,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import SuggestedQuestions from "./SuggestedQuestions";
import { useChat } from "../../hooks/useChat";

const EmptyChat = () => {
  const { sendMessage } = useChat();

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="flex-1 flex items-center justify-center px-5 py-10">

      <div className="w-full max-w-5xl text-center">

        {/* Logo */}
        <div className="w-24 h-24 rounded-full bg-blue-100 mx-auto flex items-center justify-center shadow-sm">

          <Bot
            size={46}
            className="text-[#1E3A8A]"
          />

        </div>

        {/* Badge */}

        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2">

          <ShieldCheck
            size={16}
            className="text-green-700"
          />

          <span className="text-sm font-semibold text-green-700">
            Verified Government Information
          </span>

        </div>

        {/* Heading */}

        <h1 className="mt-8 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">

          {greeting},

          <br />

          I'm <span className="text-[#1E3A8A]">Nagrik AI</span>

        </h1>

        {/* Description */}

        <p className="mt-6 text-lg leading-8 text-slate-600 max-w-3xl mx-auto">

          Get verified guidance for government services including
          certificates, documents, application process, fees,
          timelines, offices, and official portals —
          all in one place.

        </p>

        {/* Trust Box */}

        <div className="mt-8 mx-auto max-w-2xl rounded-2xl border border-blue-100 bg-blue-50 px-6 py-5">

          <div className="flex items-center justify-center gap-2">

            <Sparkles
              size={18}
              className="text-[#1E3A8A]"
            />

            <p className="font-semibold text-[#1E3A8A]">

              Ask anything about Government Services

            </p>

          </div>

          <p className="mt-2 text-sm text-slate-600 leading-6">

            I provide step-by-step guidance based on verified
            government information. For important decisions,
            always cross-check with the official government website.

          </p>

        </div>

        {/* Suggested Questions */}

        <div className="mt-12">

          <SuggestedQuestions
            onSelect={sendMessage}
          />

        </div>

      </div>

    </div>
  );
};

export default EmptyChat;