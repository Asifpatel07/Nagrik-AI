import { useEffect, useRef, useState } from "react";
import {
  Paperclip,
  SendHorizontal,
  Loader2,
} from "lucide-react";
import clsx from "clsx";

import { useChat } from "../../hooks/useChat";

const MIN_HEIGHT = 56;
const MAX_HEIGHT = 180;

const ChatInput = () => {
  const { sendMessage, loading, typing } = useChat();

  const [message, setMessage] = useState("");

  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const resizeTextarea = () => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = `${MIN_HEIGHT}px`;
    textarea.style.height = `${Math.min(
      textarea.scrollHeight,
      MAX_HEIGHT
    )}px`;
  };

  useEffect(() => {
    resizeTextarea();
  }, [message]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const text = message.trim();

    if (!text || loading) {
      return;
    }

    try {
      await sendMessage(text);

      setMessage("");

      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.style.height = `${MIN_HEIGHT}px`;
        }
      });
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="sticky bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 md:px-6 py-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
      >
        <div
          className={clsx(
            "flex items-end gap-3",
            "rounded-3xl border bg-white",
            "px-4 py-3",
            "shadow-md",
            "transition-all duration-200",
            "focus-within:ring-2 focus-within:ring-blue-200",
            "focus-within:shadow-lg"
          )}
        >
          {/* Attachment */}
          <button
            type="button"
            disabled={loading}
            aria-label="Attach file"
            title="Coming Soon"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-[#1E3A8A] transition disabled:opacity-50"
          >
            <Paperclip size={20} />
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about certificates, documents, schemes, offices..."
            className="flex-1 resize-none bg-transparent outline-none text-slate-700 placeholder:text-slate-400 min-h-[56px] max-h-[180px] overflow-y-auto leading-7"
            aria-label="Message"
          />

          {/* Send */}
          <button
            type="submit"
            disabled={!message.trim() || typing}
            aria-label="Send message"
            className={clsx(
              "w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200",
              message.trim() && !loading
                ? "bg-[#1E3A8A] text-white hover:bg-blue-800 hover:scale-105"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            )}
          >
            {typing ? (
              <Loader2
                size={20}
                className="animate-spin"
              />
            ) : (
              <SendHorizontal size={20} />
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 mt-3 px-2">
          <p className="text-xs text-slate-400 text-center md:text-left">
            Nagrik AI can make mistakes. Always verify important information from official government websites.
          </p>

          <p className="text-xs text-slate-400">
            <span className="font-medium">Enter</span> to send •{" "}
            <span className="font-medium">Shift + Enter</span> for new line
          </p>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;