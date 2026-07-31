import { Bot } from "lucide-react";
import { motion } from "framer-motion";

const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-3 items-start"
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
          <Bot size={20} className="text-[#1E3A8A]" />
        </div>
      </div>

      {/* Bubble */}
      <div className="bg-white border border-slate-200 rounded-3xl px-5 py-4 shadow-sm max-w-sm">

        {/* Header */}
        <div className="flex items-center gap-2 mb-3">

          <span className="font-semibold text-slate-800">
            Nagrik AI
          </span>

          <span className="text-xs text-slate-400">
            Preparing response...
          </span>

        </div>

        {/* Dots */}
        <div className="flex items-center gap-2">

          <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"></span>

          <span
            className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
            style={{ animationDelay: "0.15s" }}
          ></span>

          <span
            className="w-2 h-2 rounded-full bg-blue-600 animate-bounce"
            style={{ animationDelay: "0.30s" }}
          ></span>

        </div>

        {/* Footer */}
        <p className="text-xs text-slate-500 mt-4 leading-5">
          Looking up verified government information...
        </p>

      </div>
    </motion.div>
  );
};

export default TypingIndicator;