import {
  Bot,
  User,
  Copy,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Check,
} from "lucide-react";
import { useEffect, useState } from "react";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
import AIResponseMarkdown from "./AIResponseMarkdown";
import clsx from "clsx";
import { useChat } from "../../hooks/useChat";
import { formatRelativeTime } from "../../utils/formatRelativeTime";
import { showSuccess } from "../../utils/toast";

const MessageBubble = ({ message, isLatestAssistant = false }) => {
  const isUser = message.role === "user";
  const { retryLastResponse, setFeedback } = useChat();
  const [copied, setCopied] = useState(false);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate((value) => value + 1);
    }, 60000);

    return () => clearInterval(interval);
  }, []);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);

      setCopied(true);
      showSuccess("Copied to clipboard");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  // const formattedTime = message.createdAt
  //   ? new Date(message.createdAt).toLocaleTimeString([], {
  //       hour: "2-digit",
  //       minute: "2-digit",
  //     })
  //   : "";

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
            {formatRelativeTime(message.createdAt)}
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
            <AIResponseMarkdown>
                {message.content}
            </AIResponseMarkdown>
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

              {isLatestAssistant && (
                <button
                  onClick={retryLastResponse}
                  aria-label="Regenerate"
                  title="Regenerate"
                  className="p-2 rounded-lg hover:bg-slate-100 transition"
                >
                  <RotateCcw size={18} />
                </button>
              )}

              <button
                onClick={() =>
                  setFeedback(message._id, "like")
                }
                className={`transition

                ${
                  message.feedback === "like"
                    ? "text-blue-600"
                    : "text-slate-500 hover:text-[#1E3A8A]"
                }`}
              >
                <ThumbsUp
                  size={16}
                  fill={
                    message.feedback === "like"
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>

              <button
                onClick={() =>
                  setFeedback(message._id, "dislike")
                }
                className={`transition

                ${
                  message.feedback === "dislike"
                    ? "text-red-600"
                    : "text-slate-500 hover:text-[#1E3A8A]"
                }`}
              >
                <ThumbsDown
                  size={16}
                  fill={
                    message.feedback === "dislike"
                      ? "currentColor"
                      : "none"
                  }
                />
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