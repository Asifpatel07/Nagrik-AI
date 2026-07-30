import { Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import clsx from "clsx";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div
      className={clsx(
        "flex w-full gap-3",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
          <Bot size={20} className="text-[#1E3A8A]" />
        </div>
      )}

      <div
        className={clsx(
          "rounded-3xl px-5 py-4 shadow-sm leading-7 break-words",
          "max-w-[92%] sm:max-w-[85%] lg:max-w-[75%]",
          isUser
            ? "bg-[#1E3A8A] text-white"
            : "bg-white border border-slate-200"
        )}
      >
        <div
          className={clsx(
            "prose prose-sm max-w-none",
            isUser && "prose-invert"
          )}
        >
          <p className="text-xs opacity-60 mb-1">
              {new Date(message.createdAt).toLocaleTimeString([],{
                  hour:"2-digit",
                  minute:"2-digit"
              })}
          </p>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content}
          </ReactMarkdown>

          {!isUser && (
              <div className="flex items-center gap-3 mt-4 text-slate-500">

                  <button className="hover:text-blue-700 transition">
                      📋 Copy
                  </button>

                  <button className="hover:text-blue-700 transition">
                      🔄 Retry
                  </button>
                  <button className="hover:text-blue-700 transition">
                    👍
                  </button>
                  <button className="hover:text-blue-700 transition">
                    👎
                  </button>
              </div>
          )}

          
        </div>
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
          <User size={20} className="text-orange-600" />
        </div>
        
      )}
    </div>
  );
};

export default MessageBubble;