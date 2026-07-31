import {
  Bot,
  User,
  Copy,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Check,
} from "lucide-react";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import clsx from "clsx";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const formattedTime = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <div
      className={clsx(
        "flex w-full gap-3",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <Bot size={20} className="text-[#1E3A8A]" />
          </div>
        </div>
      )}

      {/* Bubble */}
      <div
        className={clsx(
          "max-w-[92%] sm:max-w-[85%] lg:max-w-[75%]",
          "flex flex-col"
        )}
      >
        {/* Header */}
        <div
          className={clsx(
            "flex items-center gap-2 mb-2",
            isUser ? "justify-end" : "justify-start"
          )}
        >
          <span className="font-semibold text-sm text-slate-700">
            {isUser ? "You" : "Nagrik AI"}
          </span>

          <span className="text-xs text-slate-400">
            {formattedTime}
          </span>
        </div>

        {/* Message */}
        <div
          className={clsx(
            "rounded-3xl px-5 py-4 shadow-sm border transition-all duration-200",
            isUser
              ? "bg-[#1E3A8A] text-white border-[#1E3A8A]"
              : "bg-white border-slate-200 hover:shadow-md"
          )}
        >
          <div
            className={clsx(
              "prose prose-sm max-w-none",
              "prose-headings:mb-3",
              "prose-p:leading-7",
              "prose-li:my-1",
              "prose-a:text-blue-700",
              isUser && "prose-invert"
            )}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>

          {/* AI Actions */}
          {!isUser && (
            <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-100">
              <button
                onClick={handleCopy}
                aria-label="Copy response"
                title="Copy"
                className="p-2 rounded-lg hover:bg-slate-100 transition"
              >
                {copied ? (
                  <Check size={18} className="text-green-600" />
                ) : (
                  <Copy size={18} />
                )}
              </button>

              <button
                aria-label="Regenerate"
                title="Regenerate"
                className="p-2 rounded-lg hover:bg-slate-100 transition"
              >
                <RotateCcw size={18} />
              </button>

              <button
                aria-label="Helpful"
                title="Helpful"
                className="p-2 rounded-lg hover:bg-slate-100 transition"
              >
                <ThumbsUp size={18} />
              </button>

              <button
                aria-label="Not Helpful"
                title="Not Helpful"
                className="p-2 rounded-lg hover:bg-slate-100 transition"
              >
                <ThumbsDown size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
            <User size={20} className="text-orange-600" />
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageBubble;