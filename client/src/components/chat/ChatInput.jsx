import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Paperclip } from "lucide-react";
import { useChat } from "../../hooks/useChat";
import clsx from "clsx";

const ChatInput = () => {
  const { sendMessage, loading } = useChat();

  const [message, setMessage] = useState("");

  const textareaRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    sendMessage(message.trim());

    setMessage("");

    textareaRef.current.style.height = "min 56 max 180 overflow auto";
  };

  const handleChange = (e) => {
    setMessage(e.target.value);

    e.target.style.height = "min 56 max 180 overflow auto";
    e.target.style.height = `${Math.min(
      e.target.scrollHeight,
      180
    )}px`;
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="sticky bottom-0 bg-white border-t shadow-lg focus-within:shadow-xl transition px-4 md:px-6 py-4">

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto"
      >

        <div className="flex items-end gap-3 border rounded-3xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-blue-200">

          <button
            type="button"
            className="text-slate-500 hover:text-[#1E3A8A]"
          >
            <Paperclip size={20} />
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about government services..."
            className="flex-1 resize-none outline-none bg-transparent max-h-[180px]"
          />

          <button
            type="submit"
            disabled={!message.trim() || loading}
            className={clsx(
              "w-11 h-11 rounded-full flex items-center justify-center transition",
              message.trim()
                ? "bg-[#1E3A8A] text-white hover:bg-blue-800"
                : "bg-slate-200 text-slate-500 cursor-not-allowed"
            )}
          >
            <SendHorizontal size={20} />
          </button>

        </div>

        <p className="text-xs text-center text-slate-400 mt-3">
          Nagrik AI can make mistakes. Always verify important information from official government websites.
        </p>

      </form>

    </div>
  );
};

export default ChatInput;