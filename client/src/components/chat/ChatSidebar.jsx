import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  MessageSquare,
  Clock,
} from "lucide-react";
import ChatHistoryItem from "./ChatHistoryItem";
import { useChat } from "../../hooks/useChat";
import SearchInput from "../common/SearchInput";
import EmptyState from "../common/EmptyState";

const ChatSidebar = () => {
  const {
    chats,
    activeChatId,
    openChat,
    newChat,
  } = useChat();

  const [search, setSearch] = useState("");

  const filteredChats = useMemo(() => {
    return chats.filter((chat) =>
      chat.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, chats]);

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
    <div className="h-full flex flex-col">

      {/* Header */}

      <div className="p-5 border-b">

        <button
          onClick={newChat}
          className="w-full bg-[#1E3A8A] text-white rounded-xl py-3 font-semibold hover:bg-blue-800 transition-all"
        >
          <span className="flex justify-center items-center gap-2">
            <Plus size={18} />
            New Chat
          </span>
        </button>

      </div>

      {/* Search */}

      <div className="p-5">

        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conversations..."
        />

      </div>

      {/* Chats */}

      <div className="flex-1 overflow-y-auto px-4 pb-4">

        <div className="flex items-center gap-2 mb-4 text-slate-700">

          <Clock size={16} />

          <span className="font-semibold">

            Recent Conversations

          </span>

        </div>

        {filteredChats.length === 0 ? (
          <EmptyState
            title="No Conversations"
            description="Start a new conversation with Nagrik AI."
            className="border-none shadow-none py-10"
          />
        ) : (
          <div className="space-y-2">

            {filteredChats.map((chat) => (
              <ChatHistoryItem
                key={chat.id}
                chat={chat}
                active={chat.id === activeChatId}
                onOpen={openChat}
                onRename={(chat) => console.log("Rename", chat)}
                onDelete={(id) => console.log("Delete", id)}
              />
            ))}

          </div>
        )}

      </div>

    </div>
  );
};

export default ChatSidebar;