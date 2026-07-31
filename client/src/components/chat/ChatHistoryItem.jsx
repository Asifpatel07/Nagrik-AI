import { useState } from "react";
import {
  MessageSquare,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";

const ChatHistoryItem = ({
  chat,
  active,
  onOpen,
  onRename,
  onDelete,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);

    const today = new Date();

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    }

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    }

    return date.toLocaleDateString();
  };

  return (
    <div
      className={`group relative rounded-2xl transition-all ${
        active
          ? "bg-blue-50 border border-blue-200"
          : "hover:bg-slate-100"
      }`}
    >
      {/* Chat Button */}

      <button
        onClick={() => onOpen(chat.id)}
        className="w-full text-left p-4"
      >
        <div className="flex gap-3">

          <div
            className={`mt-1 ${
              active
                ? "text-[#1E3A8A]"
                : "text-slate-500"
            }`}
          >
            <MessageSquare size={18} />
          </div>

          <div className="flex-1 min-w-0">

            <h3
              className={`font-medium truncate ${
                active
                  ? "text-[#1E3A8A]"
                  : "text-slate-800"
              }`}
            >
              {chat.title}
            </h3>

            <p className="text-xs text-slate-500 mt-1">
              {formatDate(chat.updatedAt)}
            </p>

          </div>

        </div>
      </button>

      {/* Three Dot Menu */}

      <button
        onClick={() => setShowMenu((prev) => !prev)}
        className="absolute right-3 top-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white transition"
      >
        <MoreVertical size={18} />
      </button>

      {/* Dropdown */}

      {showMenu && (
        <div className="absolute right-3 top-12 z-20 w-44 rounded-xl border bg-white shadow-lg overflow-hidden">

          <button
            onClick={() => {
              setShowMenu(false);
              onRename(chat);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-100"
          >
            <Pencil size={16} />
            Rename
          </button>

          <button
            onClick={() => {
              setShowMenu(false);
              onDelete(chat.id);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
          >
            <Trash2 size={16} />
            Delete
          </button>

        </div>
      )}

    </div>
  );
};

export default ChatHistoryItem;