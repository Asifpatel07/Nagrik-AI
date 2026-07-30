import { Bot } from "lucide-react";

const TypingIndicator = () => {
  return (
    <div className="flex gap-3 items-end">

      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
        <Bot size={20} className="text-[#1E3A8A]" />
      </div>

      <div className="bg-white border rounded-3xl px-5 py-4 shadow-sm">

        <div className="flex gap-2">

          <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"></span>

          <span
            className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"
            style={{ animationDelay: ".15s" }}
          ></span>

          <span
            className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"
            style={{ animationDelay: ".30s" }}
          ></span>

        </div>

      </div>

    </div>
  );
};

export default TypingIndicator;