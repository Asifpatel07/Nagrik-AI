import { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  MoreVertical,
  Pencil,
  Trash2,
  Check,
  X,
} from "lucide-react";

const ChatHistoryItem = ({
  chat,
  active,
  onOpen,
  onRename,
  onDelete,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(chat.title);

  const menuRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    setTitle(chat.title);
  }, [chat.title]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  const saveRename = () => {
    const value = title.trim();

    if (!value) {
      setTitle(chat.title);
      setEditing(false);
      return;
    }

    onRename(chat._id, value);

    setEditing(false);
  };

  const cancelRename = () => {
    setTitle(chat.title);
    setEditing(false);
  };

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
      className={`relative rounded-2xl transition-all group w-72 ${
        active
          ? "bg-blue-50 border border-blue-200"
          : "hover:bg-slate-100"
      }`}
    >
      <div className="flex items-start">

        {/* Main Content */}

        <div
          className="flex-1 cursor-pointer p-4"
          onClick={() => !editing && onOpen(chat._id)}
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

              {editing ? (
                <>
                  <input
                    ref={inputRef}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveRename();
                      if (e.key === "Escape") cancelRename();
                    }}
                    className="w-full rounded-lg border px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-blue-300"
                  />

                  <div className="flex gap-2 mt-2">

                    <button
                      onClick={saveRename}
                      className="p-1 rounded hover:bg-green-100"
                    >
                      <Check
                        size={16}
                        className="text-green-600"
                      />
                    </button>

                    <button
                      onClick={cancelRename}
                      className="p-1 rounded hover:bg-red-100"
                    >
                      <X
                        size={16}
                        className="text-red-600"
                      />
                    </button>

                  </div>
                </>
              ) : (
                <>
                  <h3
                    className={`truncate font-medium text-wrap ${
                      active
                        ? "text-[#1E3A8A]"
                        : "text-slate-800"
                    }`}
                  >
                    {chat.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {formatDate(chat.updatedAt)}
                  </p>
                </>
              )}

            </div>

          </div>
        </div>

        {/* Menu */}

        {!editing && (
          <div className="relative p-3" ref={menuRef}>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-lg p-2 opacity-0 group-hover:opacity-100 hover:bg-white transition"
            >
              <MoreVertical size={18} />
            </button>

            {menuOpen && (
              <div className="absolute right-2 top-12 w-44 rounded-xl border bg-white shadow-lg z-50 overflow-hidden">

                <button
                  onClick={() => {
                    setEditing(true);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 hover:bg-slate-100"
                >
                  <Pencil size={16} />
                  Rename
                </button>

                <button
                  onClick={() => {
                    setMenuOpen(false);

                    const confirmed = window.confirm(
                      "Delete this conversation?"
                    );

                    if (confirmed) {
                      onDelete(chat._id);
                    }
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default ChatHistoryItem;